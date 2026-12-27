import type { Session } from '@supabase/supabase-js'

export const AUTH_KEY = 'cb-auth'

/** The login saved on this device. Reading it needs no network, unlike getSession() with an expired token. */
export function storedSession(): Session | null {
  try {
    const s = JSON.parse(localStorage.getItem(AUTH_KEY) ?? 'null') as Session | null
    return s?.user?.id ? s : null
  } catch {
    return null
  }
}
