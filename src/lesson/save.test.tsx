import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, test, vi } from 'vitest'

vi.mock('../sync/outbox', () => ({ enqueue: vi.fn() }))
vi.mock('../speech', () => ({
  speechSupported: false,
  ttsSupported: false,
  speak: vi.fn(),
  stopSpeaking: vi.fn(),
  abortListening: vi.fn(),
  stopListening: vi.fn(),
  listen: vi.fn(),
}))
import { getLesson } from '../content'
import { useProgress } from '../store/progress'
import LessonPlayer from './LessonPlayer'

test('a round is saved once when its score shows, before つぎへ', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const el = document.body.appendChild(document.createElement('div'))
  const root = createRoot(el)
  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={['/lesson/c1-l1']}>
        <Routes>
          <Route path="/lesson/:id" element={<LessonPlayer />} />
        </Routes>
      </MemoryRouter>,
    ),
  )
  const click = (label: string) =>
    act(async () =>
      [...el.querySelectorAll('button')].find((b) => b.textContent!.includes(label))!.click(),
    )
  const saved = () => useProgress.getState().log.length
  await click('ことばを見る')
  await click('はじめる')
  const first = getLesson('c1-l1')!.rounds[0]
  if (first.gameId !== 'say-it') throw new Error('this test plays a say-it round')
  const play = async () => {
    for (let i = 0; i < first.items.length; i++) await click('とばす')
  }
  await play()
  expect(el.querySelector('.results')).not.toBeNull()
  expect(saved()).toBe(1)
  await click('もう一度')
  await play()
  expect(saved()).toBe(2)
  await click('つぎへ')
  expect(saved()).toBe(2)
  await act(async () => root.unmount())
})
