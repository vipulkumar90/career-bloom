import type { SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** True when the build has Supabase credentials (cheap, no SDK load). */
export const supabaseConfigured = Boolean(url && key)

let client: Promise<SupabaseClient | null> | undefined

/** Loads supabase-js on first use (kept out of the main chunk) and returns one shared client. */
export function getSupabase(): Promise<SupabaseClient | null> {
  if (!url || !key) return Promise.resolve(null)
  client ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(url, key, { auth: { storageKey: 'cb-auth' } }),
  )
  return client
}
