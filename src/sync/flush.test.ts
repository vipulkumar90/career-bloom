import { beforeEach, expect, test, vi } from 'vitest'
import { clear, get, set } from 'idb-keyval'
import { server } from './fakeSupabase'

vi.mock('../supabase', () => import('./fakeSupabase'))
beforeEach(async () => {
  await clear()
  server.reset()
  localStorage.setItem('cb-auth', JSON.stringify({ access_token: 'x', user: { id: 'a' } }))
})
/** A fresh app load: dead writes are replayed once per load. */
const load = async () => {
  vi.resetModules()
  return (await import('./outbox')).flush
}
const best = (score: number) => ({
  table: 'progress' as const,
  uid: 'a',
  opId: `p${score}`,
  row: { lesson_id: 'c1-l1', round_index: 0, best_score: score },
})

test('a replayed write lands before the newer one that is waiting', async () => {
  const flush = await load()
  await set('cb-outbox', [best(90)])
  await set('cb-outbox-dead', [best(40)])
  await flush()
  expect(server.rows('progress')).toMatchObject([{ best_score: 90 }])
  expect(await get('cb-outbox')).toEqual([])
  expect(await get('cb-outbox-dead')).toEqual([])
})

test('a parked write is dropped once a newer one of the same row was saved', async () => {
  const flush = await load()
  server.fail.progress = 400
  await set('cb-outbox', [best(40)])
  await flush()
  expect(await get('cb-outbox-dead')).toHaveLength(1)
  server.fail = {}
  await set('cb-outbox', [best(90)])
  await flush()
  await (
    await load()
  )()
  expect(server.rows('progress')).toMatchObject([{ best_score: 90 }])
})

test('a parked profile change keeps the fields that no newer write replaced', async () => {
  const flush = await load()
  await set('cb-outbox', [])
  await flush() // the replay of this load is over
  const op = (opId: string, row: object) => ({ table: 'profiles', uid: 'a', opId, row })
  await set('cb-outbox-dead', [op('1', { town_name: 'Old', weekly_goal: 5 })])
  await set('cb-outbox', [op('2', { town_name: 'New' })])
  await flush()
  expect(server.rows('profiles')).toMatchObject([{ town_name: 'New' }])
  expect(await get('cb-outbox-dead')).toMatchObject([{ row: { weekly_goal: 5 } }])
})
