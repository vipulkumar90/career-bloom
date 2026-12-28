import { useEffect, useState } from 'react'
import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { getSupabase, supabaseConfigured } from '../supabase'
import { claimDevice } from '../store/account'
import { useProfile } from '../store/profile'
import { enqueue, flush, isRetryable, unsentProfile } from '../sync/outbox'
import { usePulled } from '../sync/pulled'
import { rowToCard } from '../sync/vocabRow'
import { rowToSession, sessionToRow, useVocab } from '../store/vocab'
import { logToRow, useProgress, type LoggedResult, type RoundBest } from '../store/progress'
import { storedSession } from './stored'

const signedInAs = (uid: string) => storedSession()?.user.id === uid
const PAGE = 1000

/**
 * Every row this account has in `table`, or null when a request failed or the account changed.
 * `settled` is false when trying again later can still bring rows. `order` must identify a row.
 */
async function allRows(
  supabase: SupabaseClient,
  uid: string,
  table: string,
  order: string[],
  match: Record<string, string> = {},
) {
  const rows = new Map<string, Record<string, unknown>>()
  for (let from = 0; ;) {
    let q = supabase
      .from(table)
      .select('*')
      .match({ ...match, user_id: uid })
    for (const c of order) q = q.order(c)
    const { data, error, status } = await q.range(from, from + PAGE - 1)
    if (!signedInAs(uid)) return { rows: null, settled: false }
    if (error) return { rows: null, settled: !isRetryable(status) }
    // The server may cap a page below PAGE, so only an empty page is the end.
    if (!data.length) return { rows: [...rows.values()], settled: true }
    for (const r of data) rows.set(order.map((c) => r[c]).join('|'), r)
    from += data.length
  }
}

/** Each pull resolves to true once there is nothing more to wait for. */
async function pullProfile(
  supabase: SupabaseClient,
  uid: string,
  checked: (r: ProfileCheck) => void,
) {
  const before = useProfile.getState().updatedAt
  const unsent = await unsentProfile(uid)
  const { data, error, status } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', uid)
    .maybeSingle()
  if (!signedInAs(uid)) return false
  const local = useProfile.getState()
  // A change made while this was loading is newer than the answer: the next pull brings the rest.
  if (data && (!local.onboarded || local.updatedAt === before)) {
    const r = { ...data, ...unsent }
    local.adopt({
      displayName: r.display_name || local.displayName, // older versions could save it empty
      companionName: r.companion_name,
      townName: r.town_name,
      officeName: r.office_name,
      weeklyGoal: r.weekly_goal,
      onboarded: true,
    })
  } else if (!data && !error && local.onboarded) local.pushAll()
  checked(error ? 'error' : 'ok')
  return !error || !isRetryable(status)
}

async function pullVocab(supabase: SupabaseClient, uid: string) {
  const { rows, settled } = await allRows(supabase, uid, 'vocab_mastery', ['item_id'])
  if (rows)
    useVocab
      .getState()
      .adoptRemote(Object.fromEntries(rows.map((r) => [r.item_id as string, rowToCard(r)])))
  return settled
}

async function pullSessions(supabase: SupabaseClient, uid: string) {
  const { rows, settled } = await allRows(supabase, uid, 'xp_events', ['created_at', 'id'], {
    source: 'watering',
  })
  if (rows) {
    const remote = rows.flatMap(rowToSession)
    useVocab.getState().adoptSessions(remote)
    const sent = new Set(remote.map((s) => s.at))
    for (const s of useVocab.getState().sessions)
      if (!sent.has(s.at)) void enqueue({ table: 'xp_events', row: sessionToRow(s) })
  }
  return settled
}

async function pullResults(supabase: SupabaseClient, uid: string) {
  const { rows, settled } = await allRows(supabase, uid, 'game_results', ['played_at', 'id'])
  if (!rows) return settled // table missing or offline: keep local log, no backfill
  const log = rows.map(
    (r) =>
      ({
        id: r.id,
        lessonId: r.lesson_id,
        roundIndex: r.round_index,
        gameId: r.game_id,
        score: r.score,
        leaves: r.leaves,
        durationMs: r.duration_ms,
        mistakes: r.mistakes ?? [],
        meta: r.meta ?? undefined,
        at: r.played_at,
      }) as LoggedResult,
  )
  useProgress.getState().adoptLog(log)
  // Results made before this table existed (or while offline) go up once.
  const remote = new Set(log.map((r) => r.id))
  for (const l of useProgress.getState().log)
    if (!remote.has(l.id)) void enqueue({ table: 'game_results', row: logToRow(l) })
  return settled
}

async function pullProgress(supabase: SupabaseClient, uid: string) {
  const order = ['lesson_id', 'round_index']
  const { rows, settled } = await allRows(supabase, uid, 'progress', order)
  if (rows)
    useProgress.getState().adoptRemote(
      rows.map(
        (r) =>
          ({
            lessonId: r.lesson_id,
            roundIndex: r.round_index,
            gameId: r.game_id,
            bestLeaves: r.best_leaves,
            bestScore: r.best_score,
            bestSpeechScore: r.best_speech_score,
            firstTryClean: r.first_try_clean,
            plays: r.plays,
            firstCompletedAt: r.first_completed_at,
            lastPlayedAt: r.last_played_at,
          }) as RoundBest,
      ),
    )
  return settled
}

const pullAll = async (sb: SupabaseClient, uid: string, checked: (r: ProfileCheck) => void) => {
  const settled = await Promise.all([
    pullProfile(sb, uid, checked),
    pullProgress(sb, uid),
    pullResults(sb, uid),
    pullVocab(sb, uid),
    pullSessions(sb, uid),
  ])
  if (settled.every(Boolean) && signedInAs(uid)) usePulled.setState({ uid })
  await flush()
}

/** `unknown` and `error` hold back onboarding, which would overwrite the names saved on the server. */
export type ProfileCheck = 'unknown' | 'error' | 'ok'

export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(!supabaseConfigured)
  const [profile, setProfile] = useState<ProfileCheck>('unknown')

  useEffect(() => {
    if (!supabaseConfigured) return
    let unsub: (() => void) | undefined
    let cancelled = false
    let pull: (() => void) | undefined
    const checked = (next: ProfileCheck) => setProfile((p) => (p === 'ok' ? p : next))
    const accept = async (s: Session, sb?: SupabaseClient) => {
      if (usePulled.getState().uid !== s.user.id) usePulled.setState({ uid: null })
      await claimDevice(s.user.id)
      if (cancelled) return
      setSession(s)
      setReady(true)
      if (!sb) return
      pull = () => void pullAll(sb, s.user.id, checked)
      pull()
    }
    // The first pull may have failed offline.
    const online = () => pull?.()
    window.addEventListener('online', online)
    // Open straight away with the saved login: refreshing an expired token offline can take 30 s.
    const saved = storedSession()
    if (saved) void accept(saved)
    void getSupabase()
      .then(async (sb) => {
        if (!sb || cancelled) return
        const { data: sub } = sb.auth.onAuthStateChange((event, s) => {
          if (s) void accept(s, sb)
          else if (event === 'SIGNED_OUT') {
            pull = undefined
            usePulled.setState({ uid: null })
            setSession(null)
            setProfile('unknown')
          }
        })
        unsub = () => sub.subscription.unsubscribe()
        const { data } = await sb.auth.getSession()
        if (cancelled) return
        if (data.session) return accept(data.session, sb)
        // No fresh token. The saved login is still there when only the network failed.
        if (!storedSession()) setSession(null)
        checked('error')
        setReady(true)
      })
      .catch(() => {
        // SDK failed to load: keep the saved login, or show the login form without one
        if (cancelled) return
        checked('error')
        setReady(true)
      })
    return () => {
      cancelled = true
      window.removeEventListener('online', online)
      unsub?.()
    }
  }, [])

  return { session, ready, profile }
}
