import { idbGet, idbSet, key } from '../lib/idb'
import { getSupabase, supabaseConfigured } from '../supabase'

// Offline-first write queue. Profile rows are keyed by user_id, so a repeat upsert is safe
// (last write wins). Append-only tables (xp_events) carry a client-made uuid, so retries dedupe.
export type Op = {
  table:
    | 'profiles'
    | 'progress'
    | 'vocab_mastery'
    | 'achievements_unlocked'
    | 'xp_events'
    | 'game_results'
  row: Record<string, unknown>
  /** Account that made the write; a flush only sends ops of the signed-in account. */
  uid?: string
  opId?: string
}

const K = key('outbox')
const DEAD = key('outbox-dead')

/** 0 = no response (offline), 5xx = server, 401/408/429 = try again later. Other 4xx will never succeed. */
export const isRetryable = (status: number) =>
  status === 0 || status >= 500 || [401, 408, 429].includes(status)
let flushing = false
let replayed = false

// Every read-modify-write of the queue runs one at a time, so an enqueue during a flush is never lost.
let chain: Promise<unknown> = Promise.resolve()
const exclusive = <T>(fn: () => Promise<T>): Promise<T> => {
  const run = chain.then(fn, fn)
  chain = run.catch(() => undefined)
  return run
}

const read = async (): Promise<Op[]> => (await idbGet<Op[]>(K)) ?? []

export async function enqueue(op: Op) {
  const supabase = await getSupabase()
  const uid = (await supabase?.auth.getSession())?.data.session?.user.id
  const stamped: Op = { ...op, opId: crypto.randomUUID(), ...(uid && { uid }) }
  await exclusive(async () => {
    const q = await read()
    // profiles collapses to the latest write (of the same account)
    const next =
      op.table === 'profiles' ? q.filter((o) => o.table !== 'profiles' || o.uid !== uid) : q
    await idbSet(K, [...next, stamped])
  })
  void flush()
}

const remove = (opId: string | undefined, op: Op) =>
  exclusive(async () => {
    const q = await read()
    const i = q.findIndex((o) => (opId ? o.opId === opId : o === op))
    if (i >= 0)
      await idbSet(
        K,
        q.filter((_o, j) => j !== i),
      )
  })

export async function flush() {
  if (flushing || !navigator.onLine || !supabaseConfigured) return
  flushing = true
  try {
    const supabase = await getSupabase()
    if (!supabase) return
    const { data } = await supabase.auth.getSession()
    const uid = data.session?.user.id
    if (!uid) return
    if (!replayed) {
      // Rows parked as unsendable (e.g. before a migration existed) get one more try per app load.
      replayed = true
      const dead = (await idbGet<Op[]>(DEAD)) ?? []
      if (dead.length) {
        await idbSet(DEAD, [])
        await exclusive(async () => idbSet(K, [...(await read()), ...dead]))
      }
    }
    for (;;) {
      const op = (await read()).find((o) => !o.uid || o.uid === uid)
      if (!op) break
      const { error, status } = await supabase
        .from(op.table)
        .upsert(
          { ...op.row, user_id: uid },
          { ignoreDuplicates: op.table === 'xp_events' || op.table === 'game_results' },
        )
      if (error) {
        // A rejected row (constraint or policy, 4xx) can never succeed: park it so it cannot block
        // every later write. Network and server errors keep the op for the next flush.
        if (isRetryable(status)) break
        await idbSet(DEAD, [...((await idbGet<Op[]>(DEAD)) ?? []), op])
      }
      await remove(op.opId, op)
    }
  } finally {
    flushing = false
  }
}

window.addEventListener('online', () => void flush())
