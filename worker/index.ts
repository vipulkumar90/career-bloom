/** Daily database read: Supabase pauses free projects after about 7 idle days. */
export async function ping() {
  const res = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/profiles?select=user_id&limit=1`,
    { headers: { apikey: import.meta.env.VITE_SUPABASE_ANON_KEY } },
  )
  // Throwing marks the run as failed in the Cloudflare dashboard.
  if (!res.ok) throw new Error(`Supabase ping failed: ${res.status} ${await res.text()}`)
  console.log(`Supabase ping: ${res.status}`)
}

type Env = { ASSETS: { fetch: typeof fetch } }

export default {
  // Paths that are not files and not browser page loads arrive here: answer them with the app too.
  fetch: (req: Request, env: Env) => env.ASSETS.fetch(req),
  scheduled: ping,
}
