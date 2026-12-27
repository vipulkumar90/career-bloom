import { useEffect, useState } from 'react'
import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { getSupabase, supabaseConfigured } from '../supabase'
import { claimDevice } from '../store/account'
import { useProfile } from '../store/profile'
import { enqueue, flush } from '../sync/outbox'
import { useVocab } from '../store/vocab'
import { logToRow, useProgress, type LoggedResult, type RoundBest } from '../store/progress'
import { storedSession } from './stored'

async function pullProfile(
  supabase: SupabaseClient,
  uid: string,
  checked: (r: ProfileCheck) => void,
) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', uid)
    .maybeSingle()
  const local = useProfile.getState()
  if (data && data.display_name && !local.onboarded) {
    local.adopt({
      displayName: data.display_name,
      companionName: data.companion_name,
      townName: data.town_name,
      officeName: data.office_name,
      weeklyGoal: data.weekly_goal,
      onboarded: true,
    })
  }
  checked(error ? 'error' : 'ok')
}

async function pullVocab(supabase: SupabaseClient, uid: string) {
  const { data } = await supabase.from('vocab_mastery').select('*').eq('user_id', uid)
  if (!data) return
  useVocab.getState().adoptRemote(
    Object.fromEntries(
      data.map((r) => [
        r.item_id,
        {
          box: r.box,
          dueAt: r.due_at,
          everMasteredAt: r.ever_mastered_at ?? undefined,
          correct: r.correct_count,
          miss: r.miss_count,
          lastReviewedAt: r.last_reviewed_at,
        },
      ]),
    ),
  )
}

async function pullResults(supabase: SupabaseClient, uid: string) {
  const { data, error } = await supabase
    .from('game_results')
    .select('*')
    .eq('user_id', uid)
    .order('played_at')
    .limit(5000)
  if (error || !data) return // table missing or offline: keep local log, no backfill
  const rows: LoggedResult[] = data.map((r) => ({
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
  }))
  const store = useProgress.getState()
  store.adoptLog(rows)
  // Results made before this table existed (or while offline) go up once.
  const remote = new Set(rows.map((r) => r.id))
  for (const l of useProgress.getState().log)
    if (!remote.has(l.id)) void enqueue({ table: 'game_results', row: logToRow(l) })
}

async function pullProgress(supabase: SupabaseClient, uid: string) {
  const { data } = await supabase.from('progress').select('*').eq('user_id', uid)
  if (!data) return
  useProgress.getState().adoptRemote(
    data.map((r): RoundBest => ({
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
    })),
  )
}

const pullAll = (sb: SupabaseClient, uid: string, checked: (r: ProfileCheck) => void) =>
  Promise.all([
    pullProfile(sb, uid, checked),
    pullProgress(sb, uid),
    pullResults(sb, uid),
    pullVocab(sb, uid),
  ]).then(flush)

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
    const checked = (next: ProfileCheck) => setProfile((p) => (p === 'ok' ? p : next))
    const accept = async (s: Session, sb?: SupabaseClient) => {
      await claimDevice(s.user.id)
      if (cancelled) return
      setSession(s)
      setReady(true)
      if (sb) void pullAll(sb, s.user.id, checked)
    }
    // Open straight away with the saved login: refreshing an expired token offline can take 30 s.
    const saved = storedSession()
    if (saved) void accept(saved)
    void getSupabase()
      .then(async (sb) => {
        if (!sb || cancelled) return
        const { data: sub } = sb.auth.onAuthStateChange((event, s) => {
          if (s) void accept(s, sb)
          else if (event === 'SIGNED_OUT') {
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
      unsub?.()
    }
  }, [])

  return { session, ready, profile }
}
