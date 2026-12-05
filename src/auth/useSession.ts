import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../supabase'
import { useProfile } from '../store/profile'
import { flush } from '../sync/outbox'
import { useProgress, type RoundBest } from '../store/progress'

async function pullProfile(uid: string) {
  if (!supabase) return
  const { data } = await supabase.from('profiles').select('*').eq('user_id', uid).maybeSingle()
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
}

async function pullProgress(uid: string) {
  if (!supabase) return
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

export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(!supabase)

  useEffect(() => {
    if (!supabase) return
    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
      if (data.session)
        void Promise.all([
          pullProfile(data.session.user.id),
          pullProgress(data.session.user.id),
        ]).then(flush)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s)
      if (s) void Promise.all([pullProfile(s.user.id), pullProgress(s.user.id)]).then(flush)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  return { session, ready }
}
