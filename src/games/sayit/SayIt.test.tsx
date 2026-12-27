import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { SayItContent } from '../../content/types'
import type { GameResultEvent } from '../shared/score'

const mic = vi.hoisted(() => ({
  resolve: (() => {}) as (heard: string[]) => void,
  abort: vi.fn(),
  hush: vi.fn(),
  stop: vi.fn(),
}))
vi.mock('../../speech', () => ({
  speechSupported: true,
  ttsSupported: true,
  speak: vi.fn(),
  stopSpeaking: mic.hush,
  abortListening: mic.abort,
  stopListening: mic.stop,
  listen: () => new Promise<string[]>((r) => (mic.resolve = r)),
}))
import SayIt from './SayIt'

const item = (id: string, text: string) => ({ id, text, ja: '', contextJa: '', vocabIds: [] })
const content = {
  lessonId: 'c1-l1',
  items: [item('a', 'Good morning'), item('b', 'See you later'), item('c', 'Thank you')],
} as unknown as SayItContent

let root: Root
let el: HTMLElement
let result: GameResultEvent | undefined
const button = (label: string) =>
  [...el.querySelectorAll('button')].find((b) =>
    (b.getAttribute('aria-label') ?? b.textContent)!.includes(label),
  )
const click = (label: string) => act(async () => button(label)!.click())
const seeds = () => [...el.querySelectorAll('.seed')].map((s) => s.className)

beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  localStorage.setItem('cb-mic-pref', 'granted-once')
  result = undefined
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
  await act(async () =>
    root.render(<SayIt content={content} onDone={(e) => (result = e)} onExit={() => {}} />),
  )
})
afterEach(() => act(async () => root.unmount()))

test('a late recognition does not score anything after a skip, and later items still work', async () => {
  await click('話す')
  await click('今回はとばす')
  expect(mic.abort).toHaveBeenCalled()
  expect(mic.hush).toHaveBeenCalled()
  await act(async () => mic.resolve(['good morning']))
  expect(el.querySelector('.heard')).toBeNull()
  expect(seeds()).toEqual(['seed done s0', 'seed now', 'seed '])

  // Two attempts on the item after a skipped one: used to crash on the gap.
  for (const heard of ['see', 'see you']) {
    if (button('もう一回')) await click('もう一回')
    await click('話す')
    await act(async () => mic.resolve([heard]))
  }
  expect(button('今回はとばす')).toBeUndefined()
  expect(seeds()).toEqual(['seed done s0', 'seed done s1', 'seed '])
  await click('つぎへ')
  await click('今回はとばす')
  await click('つぎへ')
  expect(result!.mistakes.map((m) => m.kind)).toEqual(['skipped', 'mispronounced', 'skipped'])
  expect(result!.meta!.inputMode).toBe('speech')
})

test('skipping everything scores 0 with no input mode', async () => {
  for (let i = 0; i < content.items.length; i++) await click('今回はとばす')
  await click('つぎへ')
  expect(result).toMatchObject({ score: 0, meta: { hintsUsed: 0 } })
  expect(result!.meta!.inputMode).toBeUndefined()
})

test('a second tap on the mic ends the recording and keeps what was heard', async () => {
  await click('話す')
  await click('録音中')
  expect(mic.stop).toHaveBeenCalled()
  await act(async () => mic.resolve(['good morning']))
  expect(el.querySelector('.heard')).not.toBeNull()
})
