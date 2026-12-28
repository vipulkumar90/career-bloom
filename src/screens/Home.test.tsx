import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

vi.mock('../sync/outbox', () => ({ enqueue: vi.fn() }))
import { CHAPTERS, LESSONS } from '../content/lessons'
import { RANKS } from '../content/ranks'
import type { LessonContent } from '../content/types'
import { useProgress, type RoundBest } from '../store/progress'
import Home from './Home'

let root: Root
let el: HTMLElement
beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
  await act(async () =>
    root.render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    ),
  )
})
afterEach(async () => {
  await act(async () => root.unmount())
  el.remove()
  vi.unstubAllGlobals()
})

// Progress arrives after the first render, as it does in the app.
const finish = (lessons: LessonContent[]) =>
  act(async () =>
    useProgress.setState({
      rounds: Object.fromEntries(
        lessons.flatMap((l) => l.games.map((_, i) => [`${l.id}#${i}`, {} as RoundBest])),
      ),
    }),
  )
const text = (sel: string) => el.querySelector(sel)?.textContent?.trim()
const all = (sel: string) => [...el.querySelectorAll(sel)]
const ladder = () => all('.rank-label').map((n) => n.textContent)
const island = () => el.querySelector('select')!
const locked = () => [...island().options].map((o) => o.disabled)

test('no progress: Trainee, first island, later islands locked', async () => {
  await finish([])
  expect(text('.rank-label.now')).toBe('Trainee')
  expect(ladder()).toEqual(RANKS.slice(0, 5).reverse())
  expect(text('.today-num')).toBe('1')
  expect(locked()).toEqual(CHAPTERS.map((_, i) => i > 0))
  expect(all('.pill.current')).toHaveLength(1)
  expect(all('.pill.locked')).toHaveLength(7)
  for (const o of [...island().options].slice(1)) expect(o.text).toContain('まだ行けないよ')
})

test('Chapter 1 done: next island opens at lesson 1, and an old island can be viewed', async () => {
  await finish(CHAPTERS[0].lessons)
  expect(text('.rank-label.now')).toBe('Assistant')
  expect(ladder()).toEqual(RANKS.slice(0, 5).reverse())
  expect(text('.today-num')).toBe('1')
  expect(text('.today-title')).toBe(CHAPTERS[1].lessons[0].titleEn)
  expect(island().value).toBe(String(CHAPTERS[1].n))
  expect(locked()).toEqual(CHAPTERS.map((_, i) => i > 1))
  expect(all('.pill .num').map((n) => n.textContent)).toEqual([...'12345678'])

  await act(async () => {
    island().value = '1'
    island().dispatchEvent(new Event('change', { bubbles: true }))
  })
  expect(text('.banner span')).toBe(CHAPTERS[0].island)
  expect(all('.pill.done')).toHaveLength(8)
  expect(text('.today-title')).toBe(CHAPTERS[1].lessons[0].titleEn)
})

test('everything done: rank of the last chapter, all pills done, card replays the last lesson', async () => {
  await finish(LESSONS)
  const last = CHAPTERS.at(-1)!
  expect(text('.rank-label.now')).toBe(RANKS[last.n])
  const start = Math.min(Math.max(last.n - 2, 0), 2)
  expect(ladder()).toEqual(RANKS.slice(start, start + 5).reverse())
  expect(island().value).toBe(String(last.n))
  expect(locked()).not.toContain(true)
  expect(all('.pill.done')).toHaveLength(8)
  expect(text('.today-num')).toBe('8')
  expect(text('.today-title')).toBe(last.lessons[7].titleEn)
})
