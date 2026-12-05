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
