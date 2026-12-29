import { getSupabase } from '../supabase'
import { AUTH_KEY } from './stored'

/** Signs out this device. With the server unreachable the SDK retries for up to 30 s, so it gets 2 s. */
export async function signOut(leave = () => location.replace('/')) {
  await Promise.race([
    getSupabase()
      .then((s) => s?.auth.signOut({ scope: 'local' }))
      .catch(() => undefined),
    new Promise((r) => setTimeout(r, 2000)),
  ])
  localStorage.removeItem(AUTH_KEY)
  leave() // The reload also stops a token refresh that could save the login again.
}
