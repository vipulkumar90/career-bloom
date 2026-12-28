import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { idbGet, idbSet, key } from '../lib/idb'
import type { GameResultEvent } from '../games/shared/score'

type Cb = (event: string, s: unknown) => void
const fake = vi.hoisted(() => ({
  getSession: (() => new Promise(() => {})) as () => Promise<unknown>,
  profile: { data: null, error: null } as { data: unknown; error: unknown },
  emit: (() => {}) as Cb,
}))
vi.mock('../supabase', () => {
  const list = Promise.resolve({ data: null, error: { message: 'off' } })
  const q = {
    select: () => q,
    eq: () => q,
    match: () => q,
    order: () => q,
    range: () => list,
    maybeSingle: () => Promise.resolve(fake.profile),
    then: list.then.bind(list),
  }
  return {
    supabaseConfigured: true,
    getSupabase: async () => ({
      from: () => q,
      auth: {
        getSession: () => fake.getSession(),
        onAuthStateChange: (cb: Cb) => {
          fake.emit = cb
          return { data: { subscription: { unsubscribe: () => {} } } }
        },
      },
    }),
  }
})
import App from '../App'
import '../i18n'
import { claimDevice } from '../store/account'
import { useProfile } from '../store/profile'
import { useProgress } from '../store/progress'
import { enqueue, type Op } from '../sync/outbox'

const session = (id: string) => ({ access_token: 'x', expires_at: 1, user: { id } })
const round: GameResultEvent = {
  gameId: 'leaf-match',
  lessonId: 'c1-l1',
  score: 90,
  leaves: 3,
  durationMs: 1000,
  mistakes: [],
}
const names = { displayName: 'Aoi', companionName: 'Momo', townName: 'T', officeName: 'O' }

let root: Root
let el: HTMLElement
const open = async () => {
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
  await act(async () => root.render(<App />))
  await act(async () => void (await new Promise((r) => setTimeout(r, 50))))
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  localStorage.clear()
  fake.getSession = () => new Promise(() => {})
  fake.profile = { data: null, error: null }
})
afterEach(() => act(async () => root?.unmount()))

test('a new account sees onboarding only after the server says it has no profile', async () => {
  localStorage.setItem('cb-auth', JSON.stringify(session('a')))
  await open()
  expect(el.querySelector('form')).toBeNull() // still checking
  fake.profile = { data: null, error: { message: 'offline' } }
  await act(async () => fake.emit('TOKEN_REFRESHED', session('a')))
  await vi.waitFor(() => expect(el.querySelector('[role=alert]')).not.toBeNull())
  fake.profile = { data: null, error: null }
  await act(async () => fake.emit('TOKEN_REFRESHED', session('a')))
  await vi.waitFor(() => expect(el.querySelector('#companionName')).not.toBeNull())
})

test('a saved login opens the map while the token refresh hangs, and writes carry its account', async () => {
  useProfile.getState().adopt({ ...names, onboarded: true })
  localStorage.setItem('cb-auth', JSON.stringify(session('a')))
  await open()
  expect(el.querySelector('nav.tabs')).not.toBeNull()
  await enqueue({ table: 'xp_events', row: { id: 'e1' } })
  const q = (await idbGet<Op[]>(key('outbox'))) ?? []
  expect(q.find((o) => o.row.id === 'e1')?.uid).toBe('a')
})

test('no saved login shows the login form', async () => {
  fake.getSession = async () => ({ data: { session: null } })
  await open()
  expect(el.querySelector('#email')).not.toBeNull()
})

test('a second account starts empty, and the first one gets its data back', async () => {
  await claimDevice('a')
  useProfile.getState().adopt({ ...names, onboarded: true })
  useProgress.getState().record(round, 0)
  await claimDevice('b')
  expect(useProfile.getState()).toMatchObject({ onboarded: false, displayName: '' })
  expect(useProgress.getState().log).toEqual([])
  expect(await idbGet<string>(key('progress'))).toContain('"log":[]')
  await claimDevice('a')
  expect(useProfile.getState()).toMatchObject({ onboarded: true, displayName: 'Aoi' })
  expect(useProgress.getState().log).toHaveLength(1)
})

test('data from before owners were stored stays with the account that signs in', async () => {
  await idbSet(key('owner'), undefined)
  useProfile.getState().adopt({ ...names, onboarded: true })
  await claimDevice('c')
  expect(useProfile.getState().displayName).toBe('Aoi')
})

test('the server log alone rebuilds finished rounds, without lowering a better local one', () => {
  useProgress.setState({ rounds: {}, log: [] })
  const row = (id: string, roundIndex: number, score: number) => ({
    ...round,
    id,
    roundIndex,
    score,
    at: `2026-12-0${roundIndex + 1}T00:00:00.000Z`,
  })
  useProgress.getState().adoptLog([row('1', 0, 60), row('2', 1, 80)])
  const best = () => Object.values(useProgress.getState().rounds).map((r) => r.bestScore)
  expect(best()).toEqual([60, 80])
  useProgress.getState().adoptLog([row('3', 1, 50)])
  expect(best()).toEqual([60, 80])
})
