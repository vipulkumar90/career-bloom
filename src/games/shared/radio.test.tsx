import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { SentenceGardenContent, SessionChoicesContent } from '../../content/types'
import type { GameResultEvent } from './score'
import SentenceGarden from '../garden/SentenceGarden'
import SessionChoices from '../session/SessionChoices'

const choice = (id: string, quality: string) => ({
  id,
  quality,
  text: id,
  skills: ['rapport'],
  clientReaction: 'ok',
  why_ja: '',
})
const session = {
  lessonId: 'c1-l3',
  clientName: 'Clover',
  closingLine: 'Bye',
  closingLine_ja: '',
  scoredSkills: [],
  turns: [
    {
      id: 't1',
      clientLine: 'Hi',
      clientLine_ja: '',
      vocabIds: ['v-x'],
      choices: [choice('best', 'best'), choice('good', 'good'), choice('poor', 'poor')],
    },
  ],
} as unknown as SessionChoicesContent
const garden = {
  lessonId: 'c1-l1',
  items: [
    {
      id: 'g1',
      mode: 'gap',
      before: 'I ',
      after: ' tea.',
      answer: 'like',
      options: ['like', 'likes', 'liking'],
      ja: '',
      grammarTag: 'present-simple',
    },
  ],
} as unknown as SentenceGardenContent

let root: Root
let el: HTMLElement
const show = (ui: React.ReactNode) => {
  el = document.body.appendChild(document.createElement('div'))
  root = createRoot(el)
  act(() => root.render(ui))
}
beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true))
afterEach(() => {
  act(() => root.unmount())
  el.remove()
})
const radios = () => [...el.querySelectorAll<HTMLButtonElement>('[role=radio]')]
const press = (key: string) =>
  act(
    () =>
      void document.activeElement!.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      ),
  )
const checked = () => radios().findIndex((r) => r.getAttribute('aria-checked') === 'true')
const click = (label: string) =>
  act(() => [...el.querySelectorAll('button')].find((b) => b.textContent!.includes(label))!.click())

test.each([
  ['SessionChoices', <SessionChoices content={session} onDone={() => {}} onExit={() => {}} />],
  ['SentenceGarden', <SentenceGarden content={garden} onDone={() => {}} onExit={() => {}} />],
])('%s: arrow keys move through the options, with one tab stop', (_n, ui) => {
  show(ui)
  expect(radios().map((r) => r.tabIndex)).toEqual([0, -1, -1])
  act(() => radios()[0].focus())
  press('ArrowDown')
  expect(checked()).toBe(1)
  expect(document.activeElement).toBe(radios()[1])
  expect(radios().map((r) => r.tabIndex)).toEqual([-1, 0, -1])
  press('ArrowLeft')
  press('ArrowUp')
  expect(checked()).toBe(2)
  press('ArrowRight')
  expect(checked()).toBe(0)
})

test('a wrong reply reports the words of its turn, and arrows skip tried replies', () => {
  const onAttempt = vi.fn<(e: GameResultEvent) => void>()
  show(
    <SessionChoices content={session} onDone={() => {}} onExit={() => {}} onAttempt={onAttempt} />,
  )
  const pick = (t: string) =>
    act(() =>
      radios()
        .find((r) => r.textContent!.includes(t))!
        .click(),
    )
  pick('poor')
  click('決定')
  click('もう一度えらぶ')
  expect(radios().filter((r) => r.tabIndex === 0 && !r.disabled)).toHaveLength(1)
  act(() =>
    radios()
      .find((r) => !r.disabled)!
      .focus(),
  )
  press('ArrowDown')
  press('ArrowDown')
  expect(radios()[checked()].disabled).toBe(false)
  pick('best')
  click('決定')
  click('つぎへ')
  click('けっかを見る')
  expect(onAttempt.mock.calls[0][0].mistakes).toMatchObject([
    { kind: 'wrong-choice', vocabIds: ['v-x'] },
  ])
})
