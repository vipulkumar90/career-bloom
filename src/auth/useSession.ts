import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../supabase'
import { useProfile } from '../store/profile'
import { flush } from '../sync/outbox'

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

export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(!supabase)

  useEffect(() => {
    if (!supabase) return
    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
      if (data.session) void pullProfile(data.session.user.id).then(flush)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s)
      if (s) void pullProfile(s.user.id).then(flush)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  return { session, ready }
}
