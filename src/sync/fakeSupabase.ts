// Test only: a small in-memory stand-in for the Supabase client. It never touches the network.
type Row = Record<string, unknown>
const PK: Record<string, string[]> = {
  profiles: [],
  progress: ['lesson_id', 'round_index'],
  vocab_mastery: ['item_id'],
  achievements_unlocked: ['achievement_id'],
  xp_events: ['id'],
  game_results: ['id'],
}
type Cb = (event: string, s: unknown) => void

const fresh = {
  tables: {} as Record<string, Row[]>,
  /** Most rows one request may return, like the project's max-rows setting. */
  cap: 1000,
  /** Status that every request of a table fails with. */
  fail: {} as Record<string, number>,
  /** Holds back reads until it resolves. */
  gate: Promise.resolve() as Promise<unknown>,
  uid: 'a',
  emit: (() => {}) as Cb,
  reset() {
    this.tables = Object.fromEntries(Object.keys(PK).map((t) => [t, []]))
    this.cap = 1000
    this.fail = {}
    this.gate = Promise.resolve()
  },
  rows(table: string) {
    return this.tables[table]
  },
}
fresh.reset()
// One server even when a test reloads the app's modules.
export const server = ((globalThis as { fakeServer?: typeof fresh }).fakeServer ??= fresh)

const failed = (t: string) =>
  server.fail[t] === undefined
    ? null
    : { data: null, error: { message: 'fail' }, status: server.fail[t] }

function select(table: string) {
  let match: Row = {}
  const order: string[] = []
  let from = 0
  let size = Infinity
  const run = async () => {
    await server.gate
    const bad = failed(table)
    if (bad) return bad
    const data = server
      .rows(table)
      .filter((r) => Object.entries(match).every(([k, v]) => r[k] === v))
      .sort((a, b) => {
        const c = order.find((k) => a[k] !== b[k])
        return c ? ((a[c] as string) < (b[c] as string) ? -1 : 1) : 0
      })
      .slice(from, from + Math.min(size, server.cap))
    return { data: structuredClone(data), error: null, status: 200 }
  }
  const q = {
    eq: (k: string, v: unknown) => ((match = { ...match, [k]: v }), q),
    match: (m: Row) => ((match = { ...match, ...m }), q),
    order: (k: string) => (order.push(k), q),
    limit: (n: number) => ((size = n), q),
    range: (a: number, b: number) => ((from = a), (size = b - a + 1), q),
    maybeSingle: async () => {
      const r = await run()
      return { ...r, data: r.data?.[0] ?? null }
    },
    then: <T>(ok: (v: unknown) => T, no?: (e: unknown) => T) => run().then(ok, no),
  }
  return q
}

async function upsert(table: string, row: Row, opts?: { ignoreDuplicates?: boolean }) {
  const bad = failed(table)
  if (bad) return bad
  const rows = server.rows(table)
  const old = rows.find((r) => ['user_id', ...PK[table]].every((k) => r[k] === row[k]))
  if (!old) rows.push(structuredClone(row))
  else if (!opts?.ignoreDuplicates) Object.assign(old, structuredClone(row))
  return { data: null, error: null, status: 201 }
}

const session = () => ({ access_token: 'x', expires_at: 1, user: { id: server.uid } })
const client = {
  from: (t: string) => ({
    select: () => select(t),
    upsert: (row: Row, opts?: { ignoreDuplicates?: boolean }) => upsert(t, row, opts),
  }),
  auth: {
    getSession: async () => ({ data: { session: session() } }),
    onAuthStateChange: (cb: Cb) => {
      server.emit = cb
      return { data: { subscription: { unsubscribe: () => {} } } }
    },
  },
}

export const supabaseConfigured = true
export const getSupabase = async () => client
