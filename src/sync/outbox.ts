import type { SupabaseClient } from '@supabase/supabase-js'
import { setMany } from 'idb-keyval'
import { idbGet, idbSet, key } from '../lib/idb'
import { storedSession } from '../auth/stored'
import { getSupabase, supabaseConfigured } from '../supabase'
import { cardToRow, mergeCard, rowToCard } from './vocabRow'

// Offline-first write queue. A profile op holds only the changed columns, so it cannot undo another
// device's change to the rest. Append-only tables (xp_events) carry a client-made uuid, so retries dedupe.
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

const read = async (k = K): Promise<Op[]> => (await idbGet<Op[]>(k)) ?? []

const isProfileOf = (uid: string | undefined) => (o: Op) => o.table === 'profiles' && o.uid === uid

/** Profile columns this account changed that the server does not have yet. */
export const unsentProfile = (uid: string): Promise<Op['row']> =>
  exclusive(async () => {
    const ops = [...(await read(DEAD)), ...(await read())]
    return Object.assign({}, ...ops.filter(isProfileOf(uid)).map((o) => o.row))
  })

export async function enqueue(op: Op) {
  const uid = storedSession()?.user.id
  const stamped: Op = { ...op, opId: crypto.randomUUID(), ...(uid && { uid }) }
  await exclusive(async () => {
    const q = await read()
    if (op.table !== 'profiles') return idbSet(K, [...q, stamped])
    // Profile changes of one account collapse into one write.
    const mine = isProfileOf(uid)
    const row = Object.assign({}, ...q.filter(mine).map((o) => o.row), op.row)
    await idbSet(K, [...q.filter((o) => !mine(o)), { ...stamped, row }])
  })
  void flush()
}

const ID_COLUMNS: Record<Op['table'], string[]> = {
  profiles: [],
  progress: ['lesson_id', 'round_index'],
  vocab_mastery: ['item_id'],
  achievements_unlocked: ['achievement_id'],
  xp_events: ['id'],
  game_results: ['id'],
}

/** What is left of a parked write once `sent`, a newer one, is saved: a replay must not undo it. */
const leftover = (parked: Op, sent: Op, uid: string): Op[] => {
  if (
    parked.table !== sent.table ||
    (parked.uid ?? uid) !== uid ||
    ID_COLUMNS[sent.table].some((c) => parked.row[c] !== sent.row[c])
  )
    return [parked]
  const row = Object.fromEntries(Object.entries(parked.row).filter(([c]) => !(c in sent.row)))
  return Object.keys(row).length ? [{ ...parked, row }] : []
}

/** Takes a finished op off the queue, in one write with the change to the parked ones. */
const finish = (op: Op, parkedAfter: (dead: Op[]) => Op[]) =>
  exclusive(async () => {
    const q = await read()
    const id = JSON.stringify(op)
    const i = q.findIndex((o) => JSON.stringify(o) === id)
    await setMany([
      [K, q.filter((_o, j) => j !== i)],
      [DEAD, parkedAfter(await read(DEAD))],
    ])
  })

/** A word is merged with the server's copy first: another device may know it better. */
async function mergedRow(supabase: SupabaseClient, op: Op, uid: string) {
  if (op.table !== 'vocab_mastery') return { row: op.row, error: null, status: 200 }
  const id = op.row.item_id as string
  const { data, error, status } = await supabase
    .from(op.table)
    .select('*')
    .eq('user_id', uid)
    .eq('item_id', id)
    .maybeSingle()
  const row = data ? cardToRow(id, mergeCard(rowToCard(op.row), rowToCard(data))) : op.row
  return { row, error, status }
}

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
      // They are older than everything queued, so they go first.
      replayed = true
      await exclusive(async () => {
        const dead = await read(DEAD)
        if (dead.length)
          await setMany([
            [K, [...dead, ...(await read())]],
            [DEAD, []],
          ])
      })
    }
    for (;;) {
      const op = (await read()).find((o) => !o.uid || o.uid === uid)
      if (!op) break
      const { row, ...lookup } = await mergedRow(supabase, op, uid)
      const { error, status } = lookup.error
        ? lookup
        : await supabase
            .from(op.table)
            .upsert(
              { ...row, user_id: uid },
              { ignoreDuplicates: op.table === 'xp_events' || op.table === 'game_results' },
            )
      // A rejected row (constraint or policy, 4xx) can never succeed: park it so it cannot block
      // every later write. Network and server errors keep the op for the next flush.
      if (error && isRetryable(status)) break
      await finish(op, (dead) =>
        error ? [...dead, op] : dead.flatMap((d) => leftover(d, op, uid)),
      )
    }
  } finally {
    flushing = false
  }
}

window.addEventListener('online', () => void flush())
