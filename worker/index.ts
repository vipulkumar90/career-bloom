/** Daily database read: Supabase pauses free projects after about 7 idle days. */
export async function ping() {
  const res = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/profiles?select=user_id&limit=1`,
    { headers: { apikey: import.meta.env.VITE_SUPABASE_ANON_KEY } },
  )
  const body = await res.text()
  // Anonymous reads are not granted, on purpose. Postgres itself sends 42501, so it is awake.
  // Throwing marks the run as failed in the Cloudflare dashboard.
  if (!res.ok && !body.includes('"42501"'))
    throw new Error(`Supabase ping failed: ${res.status} ${body}`)
  console.log(`Supabase ping: ${res.status}`)
}

type Env = { ASSETS: { fetch: typeof fetch } }

export default {
  // Paths that are not files and not browser page loads arrive here: answer them with the app too.
  fetch: (req: Request, env: Env) => env.ASSETS.fetch(req),
  scheduled: ping,
}
