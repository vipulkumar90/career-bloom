import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../sync/outbox', () => ({ enqueue: vi.fn() }))
// Each game is one button that reports a result and moves on.
const game = vi.hoisted(() => ({
  default: (p: {
    content: { gameId: string; lessonId: string }
    onAttempt: (e: object) => void
    onDone: () => void
  }) => (
    <button
      type="button"
      onClick={() => {
        const { gameId, lessonId } = p.content
        p.onAttempt({ gameId, lessonId, score: 95, leaves: 3, durationMs: 1, mistakes: [] })
        p.onDone()
      }}
    >
      PLAY
    </button>
  ),
}))
vi.mock('../games/sayit/SayIt', () => game)
vi.mock('../games/session/SessionChoices', () => game)
vi.mock('../games/garden/SentenceGarden', () => game)
vi.mock('../games/leafmatch/LeafMatch', () => game)

import { CHAPTERS, LESSONS } from '../content'
import { BONUS_EPISODES, episodeChapter } from '../content/bonus'
import { RANKS, RANK_TITLE } from '../content/ranks'
import { useProfile } from '../store/profile'
import { useProgress } from '../store/progress'
import LessonPlayer from './LessonPlayer'

let el: HTMLElement
let root: Root
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  localStorage.clear()
  useProgress.setState({ rounds: {}, log: [] })
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
})
afterEach(async () => {
  await act(async () => root.unmount())
  el.remove()
})
const result = (r: { gameId: string }, lessonId: string) =>
  ({ gameId: r.gameId, lessonId, score: 80, leaves: 2, durationMs: 1, mistakes: [] }) as never
/** Completes every lesson before `id`, so that it is unlocked. */
const unlock = (id: string) => {
  for (const l of LESSONS.slice(
    0,
    LESSONS.findIndex((x) => x.id === id),
  ))
    l.rounds.forEach((r, i) => useProgress.getState().record(result(r, l.id), i))
}
const reopen = async (id: string) => {
  await act(async () => root.unmount())
  root = createRoot(el)
  await open(id)
}
const click = (label: string) =>
  act(async () =>
    [...el.querySelectorAll('button')].find((b) => b.textContent!.includes(label))!.click(),
  )
/** Plays the whole Session Day; returns the goal line of each part. */
async function playFinale(id: string) {
  await open(id)
  await click('ことばを見る')
  await click('はじめる')
  return playParts()
}
async function open(id: string) {
  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={[`/lesson/${id}`]}>
        <Routes>
          <Route path="/lesson/:id" element={<LessonPlayer />} />
        </Routes>
      </MemoryRouter>,
    ),
  )
}
async function playParts(max = 4) {
  const goals: string[] = []
  while (el.querySelector('.segment') && goals.length < max) {
    goals.push(el.querySelector('h1 + p')!.textContent!)
    await click('はじめる')
    await click('PLAY')
  }
  return goals
}
const fill = (s: string) => {
  const p = useProfile.getState()
  return s
    .replaceAll('{{companion}}', p.companionName)
    .replaceAll('{{town}}', p.townName)
    .replaceAll('{{office}}', p.officeName)
    .replaceAll('{{player}}', p.displayName || 'You')
}

describe.each(CHAPTERS.map((c) => [c.n, c] as const))('Session Day of chapter %i', (n, c) => {
  const finale = c.lessons.at(-1)!
  const title = RANK_TITLE[RANKS[n]]
  beforeEach(() => unlock(finale.id))

  it('shows its own goals, rank, unlocks and bonus links', async () => {
    expect(await playFinale(finale.id)).toEqual(c.segmentGoals.map(fill))
    expect(el.querySelector('.promotion h1')!.textContent).toBe(title.en)
    expect(el.querySelector('.rank-ja')!.textContent).toBe(`${title.ja}に昇進したよ！`)
    const lines = [...el.querySelectorAll('.unlocks li')]
    expect(lines.filter((l) => !l.querySelector('a')).map((l) => l.textContent)).toEqual(
      c.unlocks.map(fill),
    )
    expect([...el.querySelectorAll('.unlocks a')].map((a) => a.getAttribute('href'))).toEqual(
      BONUS_EPISODES.filter(
        (e) => e.availableAfter === finale.id && episodeChapter(e.id) === n,
      ).map((e) => `/episode/${e.id}`),
    )
    await click('つづける')
    expect(el.querySelector('.results-line')!.textContent).toContain(`${title.ja}に昇進したよ！`)
  })

  it('a replay skips the ceremony', async () => {
    finale.rounds.forEach((r, i) =>
      useProgress.getState().record(
        {
          gameId: r.gameId,
          lessonId: finale.id,
          score: 80,
          leaves: 2,
          durationMs: 1,
          mistakes: [],
        },
        i,
      ),
    )
    await playFinale(finale.id)
    expect(el.querySelector('.promotion')).toBeNull()
    expect(el.textContent).toContain('セッションデー完了！')
    expect(el.textContent).not.toContain('昇進したよ')
  })
})

describe('leaving a lesson', () => {
  const finale = CHAPTERS[0].lessons.at(-1)!

  it('goes on at the first unfinished part', async () => {
    unlock(finale.id)
    await open(finale.id)
    await click('ことばを見る')
    await click('はじめる')
    await playParts(2)
    await reopen(finale.id)
    await click('ことばを見る')
    await click('はじめる')
    expect(el.querySelector('.segment h1')!.textContent).toContain('3/4')
    await playParts()
    expect(el.querySelector('.promotion')).not.toBeNull()
  })

  it('shows the ceremony again until its last screen is closed', async () => {
    unlock(finale.id)
    await playFinale(finale.id)
    await reopen(finale.id) // reload, or back from the bonus episode
    expect(el.querySelector('.promotion')).not.toBeNull()
    await click('つづける')
    expect(el.querySelector('.results-line')!.textContent).toContain('セッションスコア 95')
    await click('マップにもどる')
    await reopen(finale.id)
    expect(el.querySelector('.promotion')).toBeNull()
  })

  it('a lesson that is not reached yet stays shut', async () => {
    await open(finale.id)
    expect(el.textContent).toContain('前のレッスンが終わると')
  })
})
