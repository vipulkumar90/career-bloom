import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../sync/outbox', () => ({ enqueue: vi.fn() }))
const mic = vi.hoisted(() => ({ abort: vi.fn() }))
vi.mock('../speech', () => ({
  speechSupported: true,
  ttsSupported: false,
  speak: vi.fn(),
  stopSpeaking: vi.fn(),
  abortListening: mic.abort,
  listen: () => new Promise(() => {}),
}))

import { CHAPTERS, LESSONS } from '../content'
import { BONUS_EPISODES, episodeChapter } from '../content/bonus'
import { newCard } from '../lib/leitner'
import { useProgress, type RoundBest } from '../store/progress'
import { useVocab } from '../store/vocab'
import Episode from './Episode'
import Medals from './Medals'
import Water from './Water'

let el: HTMLElement
let root: Root
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  mic.abort.mockClear()
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
})
afterEach(async () => {
  await act(async () => root.unmount())
  el.remove()
  vi.restoreAllMocks()
})
const show = (path: string) =>
  act(async () =>
    root.render(
      <MemoryRouter key={path} initialEntries={[path]}>
        <Routes>
          <Route path="/medals" element={<Medals />} />
          <Route path="/episode/:id" element={<Episode />} />
          <Route path="/water" element={<Water />} />
        </Routes>
      </MemoryRouter>,
    ),
  )
/** The first n lessons are complete. */
const finish = (n: number) =>
  useProgress.setState({
    log: [],
    rounds: Object.fromEntries(
      LESSONS.slice(0, n).flatMap((l) => l.games.map((_g, i) => [`${l.id}#${i}`, {} as RoundBest])),
    ),
  })
const ch1 = CHAPTERS[0].lessons.length
const upTo = (n: number) =>
  BONUS_EPISODES.filter((e) => episodeChapter(e.id) <= n).map((e) => `/episode/${e.id}`)
const listed = () => [...el.querySelectorAll('.bonus-list a')].map((a) => a.getAttribute('href'))

describe('bonus episodes by chapter', () => {
  const ch2 = BONUS_EPISODES.filter((e) => episodeChapter(e.id) === 2)
  it('Chapter 2 episodes are unknown before c1-l8', async () => {
    expect(ch2.length).toBeGreaterThan(0)
    finish(ch1 - 1)
    await show('/medals')
    expect(listed()).toEqual(upTo(1))
    for (const e of ch2) {
      await show(`/episode/${e.id}`)
      expect(el.textContent).toContain('エピソードが見つからないよ')
    }
  })
  it('and listed after it, sealed until their lesson', async () => {
    finish(ch1)
    await show('/medals')
    expect(listed()).toEqual(upTo(2))
    for (const e of ch2) {
      await show(`/episode/${e.id}`)
      expect(!!el.querySelector('.sealed')).toBe(e.availableAfter !== 'c1-l8')
      expect(el.textContent).not.toContain('エピソードが見つからないよ')
    }
  })
})

it('the medal sheet keeps Tab inside, closes on Escape and gives focus back', async () => {
  finish(0)
  await show('/medals')
  const tile = el.querySelector<HTMLElement>('.medal-tile')!
  await act(async () => tile.click())
  const sheet = el.querySelector<HTMLElement>('.medal-sheet')!
  const press = async (key: string) => {
    const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
    await act(async () => void document.activeElement!.dispatchEvent(e))
    return e
  }
  sheet.focus() // a tap on the sheet's text
  expect((await press('Tab')).defaultPrevented).toBe(true)
  expect(document.activeElement).toBe(sheet.querySelector('.close'))
  await press('Escape')
  expect(el.querySelector('.medal-sheet')).toBeNull()
  expect(document.activeElement).toBe(tile)
})

describe('Water', () => {
  const card = (id: string, box: number) =>
    useVocab.setState({
      cards: { [id]: { ...newCard('2026-01-01T00:00:00Z'), box: box as 1 } },
      sessions: [],
    })

  it('waits for progress, then offers only words from reached lessons', async () => {
    const own = LESSONS[0].vocab
    card(own[0].id, 1)
    finish(0)
    const loaded = vi.spyOn(useProgress.persist, 'hasHydrated').mockReturnValue(false)
    await show('/water')
    expect(el.textContent).toBe('')
    loaded.mockReturnValue(true)
    await act(async () => void (await useProgress.persist.rehydrate()))
    const options = [...el.querySelectorAll('.reply')].map((b) => b.textContent)
    expect(options).toHaveLength(3)
    for (const o of options) expect(own.map((v) => v.ja)).toContain(o)
  })

  it('leaving a say-it card closes the mic', async () => {
    const says = LESSONS[0].rounds.flatMap((r) => (r.gameId === 'say-it' ? r.items : []))
    card(says.flatMap((s) => s.vocabIds ?? [])[0], 5)
    finish(0)
    await show('/water')
    const say = [...el.querySelectorAll('button')].find((b) => b.textContent === '言ってみる')!
    await act(async () => say.click())
    mic.abort.mockClear()
    await show('/medals')
    expect(mic.abort).toHaveBeenCalled()
  })
})
