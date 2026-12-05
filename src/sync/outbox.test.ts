import { describe, expect, it } from 'vitest'
import { idbGet, key } from '../lib/idb'
import { enqueue, type Op } from './outbox'

describe('outbox', () => {
  it('keeps only the latest profile write but keeps every xp event', async () => {
    await enqueue({ table: 'profiles', row: { display_name: 'a' } })
    await enqueue({ table: 'xp_events', row: { id: '1' } })
    await enqueue({ table: 'profiles', row: { display_name: 'b' } })
    const q = (await idbGet<Op[]>(key('outbox'))) ?? []
    expect(q.filter((o) => o.table === 'profiles')).toHaveLength(1)
    expect(q.find((o) => o.table === 'profiles')?.row.display_name).toBe('b')
    expect(q.filter((o) => o.table === 'xp_events')).toHaveLength(1)
  })
})

import { isRetryable } from './outbox'
describe('isRetryable', () => {
  it('retries offline, server, auth-expired and rate-limit errors; parks other 4xx', () => {
    expect([0, 500, 503, 401, 408, 429].every(isRetryable)).toBe(true)
    expect([400, 403, 404, 409, 422].some(isRetryable)).toBe(false)
  })
})
