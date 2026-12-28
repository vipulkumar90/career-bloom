import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { clear } from 'idb-keyval'

vi.mock('../supabase', () => import('./fakeSupabase'))
vi.mock('../screens/Home', () => ({ default: () => null }))
import { server } from './fakeSupabase'
import App from '../App'
import '../i18n'
import { useProfile } from '../store/profile'
import { useProgress } from '../store/progress'
import { useSeen } from '../store/seen'
import { useVocab } from '../store/vocab'
import type { GameResultEvent } from '../games/shared/score'
import { flush } from './outbox'
import { usePulled } from './pulled'

const round: GameResultEvent = {
  gameId: 'leaf-match',
  lessonId: 'c1-l1',
  score: 90,
  leaves: 3,
  durationMs: 1000,
  mistakes: [],
}
const profile = {
  user_id: 'a',
  display_name: 'Aoi',
  companion_name: 'Momo',
  town_name: 'Hinata',
  office_name: 'Hana Office',
  weekly_goal: 4,
}
const names = { displayName: 'Old', companionName: 'Old', townName: 'Old', officeName: 'Old' }
const vocabRow = (over = {}) => ({
  user_id: 'a',
  item_id: 'v-x',
  box: 5,
  due_at: '2026-12-20T00:00:00+00:00',
  ever_mastered_at: '2026-12-01T00:00:00+00:00',
  correct_count: 6,
  miss_count: 1,
  last_reviewed_at: '2026-12-04T00:00:00+00:00',
  ...over,
})
const result = (i: number) => ({
  id: `r${String(i).padStart(2, '0')}`,
  user_id: 'a',
  lesson_id: 'c1-l1',
  round_index: 0,
  game_id: 'leaf-match',
  score: 100,
  leaves: 3,
  duration_ms: 1,
  mistakes: [],
  meta: null,
  played_at: new Date(Date.UTC(2026, 10, 1 + Math.floor(i / 2))).toISOString(),
})

let root: Root | undefined
let el: HTMLElement
const wait = (ms = 60) => act(async () => void (await new Promise((r) => setTimeout(r, ms))))
const open = async () => {
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
  await act(async () => root!.render(<App />))
  await wait()
}
const wipeDevice = async () => {
  await act(async () => root?.unmount())
  root = undefined
  usePulled.setState({ uid: null }) // as after a reload
  await wait(20)
  for (const s of [useProfile, useProgress, useVocab, useSeen])
    (s as { setState: (v: unknown, replace: true) => void }).setState(s.getInitialState(), true)
  await wait(20)
  await clear()
}

beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  await wipeDevice()
  server.reset()
  localStorage.setItem('cb-auth', JSON.stringify({ access_token: 'x', user: { id: 'a' } }))
})
afterEach(() => act(async () => root?.unmount()))

test('H1: a round played before the pull does not lower mastery on the server or here', async () => {
  server.rows('vocab_mastery').push(vocabRow())
  useVocab.getState().fromRound(round, ['v-x'], '2026-12-29T00:00:00.000Z')
  await wait()
  await flush()
  expect(server.rows('vocab_mastery')).toHaveLength(1)
  expect(server.rows('vocab_mastery')[0]).toMatchObject({ box: 5, correct_count: 6, miss_count: 1 })
  expect(server.rows('vocab_mastery')[0].ever_mastered_at).toBeTruthy()
  await open()
  expect(useVocab.getState().cards['v-x']).toMatchObject({ box: 5, correct: 6, miss: 1 })
  expect(useVocab.getState().cards['v-x'].everMasteredAt).toBeTruthy()
})

test('H1: a real miss after the pull still moves the word down a box', async () => {
  server.rows('vocab_mastery').push(vocabRow())
  server.rows('profiles').push(profile)
  await open()
  act(() => useVocab.getState().reviewCard('v-x', false, '2026-12-29T00:00:00.000Z'))
  await wait()
  expect(server.rows('vocab_mastery')[0]).toMatchObject({ box: 4, miss_count: 2 })
})

test('H2: watering sessions, old local ones included, reach a new device once', async () => {
  server.rows('profiles').push(profile)
  const old = { at: '2026-12-01T00:00:00.123Z', cards: 5, correct: 3 }
  const fresh = { at: '2026-12-02T20:00:00.000Z', cards: 8, correct: 8 }
  useVocab.setState({ sessions: [old] }) // saved before sessions were synced
  useVocab.getState().endSession(fresh)
  await open()
  await act(async () => server.emit('TOKEN_REFRESHED', { user: { id: 'a' } }))
  await wait()
  expect(server.rows('xp_events')).toHaveLength(2)
  expect(server.rows('xp_events').find((r) => r.created_at === fresh.at)).toMatchObject({
    source: 'watering',
    amount: 24,
    study_day: '2026-12-03', // 05:00 in Japan
  })
  // Postgres returns another time format.
  for (const r of server.rows('xp_events'))
    r.created_at = (r.created_at as string).replace('Z', '+00:00')
  await wipeDevice()
  await open()
  expect(useVocab.getState().sessions).toMatchObject([old, fresh])
  await act(async () => server.emit('TOKEN_REFRESHED', { user: { id: 'a' } }))
  await wait()
  expect(useVocab.getState().sessions).toHaveLength(2)
  expect(server.rows('xp_events')).toHaveLength(2)
})

test('profile: a device already set up takes newer names, and a goal change sends only the goal', async () => {
  server.rows('profiles').push({ ...profile })
  useProfile.setState({ ...names, onboarded: true, weeklyGoal: 3 })
  act(() => useProfile.getState().save({ weeklyGoal: 2 }))
  await wait()
  expect(server.rows('profiles')[0]).toMatchObject({ ...profile, weekly_goal: 2 })
  await open()
  expect(useProfile.getState()).toMatchObject({
    displayName: 'Aoi',
    companionName: 'Momo',
    weeklyGoal: 2,
  })
})

test('profile: a change that is not sent yet survives the pull', async () => {
  server.rows('profiles').push({ ...profile })
  useProfile.setState({ ...names, onboarded: true })
  let release = () => {}
  server.gate = new Promise<void>((r) => (release = r))
  await open()
  act(() => useProfile.getState().save({ townName: 'Kaze' })) // while the pull is on its way
  await act(async () => release())
  await wait()
  expect(useProfile.getState().townName).toBe('Kaze')
  expect(server.rows('profiles')[0]).toMatchObject({ town_name: 'Kaze', companion_name: 'Momo' })
})

test('profile: names that never reached the server are sent, not lost', async () => {
  useProfile.setState({ ...names, onboarded: true })
  await open()
  expect(server.rows('profiles')[0]).toMatchObject({ display_name: 'Old', town_name: 'Old' })
})

test('profile: a saved empty display name does not repeat setup on a new device', async () => {
  server.rows('profiles').push({ ...profile, display_name: '' })
  await open()
  expect(el.querySelector('#companionName')).toBeNull()
  expect(useProfile.getState()).toMatchObject({ onboarded: true, townName: 'Hinata' })
})

test('medals: old medals do not pop up when results arrive after the profile', async () => {
  server.rows('profiles').push(profile)
  for (let i = 0; i < 8; i++) server.rows('game_results').push(result(i))
  server.fail.game_results = 503
  await open()
  expect(useProfile.getState().onboarded).toBe(true)
  server.fail = {}
  await act(async () => server.emit('TOKEN_REFRESHED', { user: { id: 'a' } }))
  await wait()
  expect(useProgress.getState().log).toHaveLength(8)
  expect(el.querySelector('.medal-toast')).toBeNull()
  expect(useSeen.getState().seen.length).toBeGreaterThan(0)
})

test('medals: a rejected table does not switch celebrations off', async () => {
  server.rows('profiles').push(profile)
  server.fail.game_results = 404
  await open()
  expect(useSeen.getState().baselined).toBe(true)
  act(() => useProgress.getState().record(round, 0))
  expect(el.querySelector('.medal-toast')).not.toBeNull()
})

test('history: every row is pulled when the server caps a request below the page size', async () => {
  server.rows('profiles').push(profile)
  server.cap = 3
  for (let i = 0; i < 10; i++) server.rows('game_results').push(result(i))
  await open()
  expect(useProgress.getState().log.map((l) => l.id)).toEqual(
    Array.from({ length: 10 }, (_, i) => `r0${i}`),
  )
})
