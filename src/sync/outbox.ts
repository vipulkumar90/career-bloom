import { idbGet, idbSet, key } from '../lib/idb'
import { supabase } from '../supabase'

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
}

const K = key('outbox')
const DEAD = key('outbox-dead')

/** 0 = no response (offline), 5xx = server, 401/408/429 = try again later. Other 4xx will never succeed. */
export const isRetryable = (status: number) =>
  status === 0 || status >= 500 || [401, 408, 429].includes(status)
let flushing = false

async function read(): Promise<Op[]> {
  return (await idbGet<Op[]>(K)) ?? []
}

export async function enqueue(op: Op) {
  const q = await read()
  // profiles collapses to the latest write
  const next = op.table === 'profiles' ? q.filter((o) => o.table !== 'profiles') : q
  await idbSet(K, [...next, op])
  void flush()
}

export async function flush() {
  if (!supabase || flushing || !navigator.onLine) return
  const { data } = await supabase.auth.getSession()
  const uid = data.session?.user.id
  if (!uid) return
  flushing = true
  try {
    let q = await read()
    while (q.length) {
      const [op, ...rest] = q
      const { error, status } = await supabase
        .from(op.table)
        .upsert(
          { ...op.row, user_id: uid },
          { ignoreDuplicates: op.table === 'xp_events' || op.table === 'game_results' },
        )
      if (error) {
        // A rejected row (constraint or policy, 4xx) can never succeed: park it so it cannot block
        // every later write. Network and server errors keep the op for the next flush.
        if (!isRetryable(status)) {
          await idbSet(DEAD, [...((await idbGet<Op[]>(DEAD)) ?? []), op])
          q = rest
          await idbSet(K, q)
          continue
        }
        break
      }
      q = rest
      await idbSet(K, q)
    }
  } finally {
    flushing = false
  }
}

window.addEventListener('online', () => void flush())
