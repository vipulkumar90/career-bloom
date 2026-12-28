import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'

const started: string[] = []
const stopped: string[] = []
class FakeContext {
  state = 'running'
  currentTime = 0
  destination = {}
  resume = vi.fn()
  suspend = vi.fn()
  createGain = () => ({
    gain: { value: 0, setTargetAtTime: vi.fn() },
    connect: (n: unknown) => n,
  })
  decodeAudioData = async (name: unknown) => name
  createBufferSource = () => ({
    buffer: '' as string,
    loop: false,
    connect: (n: unknown) => n,
    start() {
      started.push(this.buffer)
    },
    stop() {
      stopped.push(this.buffer)
    },
  })
}
const wait = () => act(async () => void (await new Promise((r) => setTimeout(r, 20))))

test('sound starts at the first tap, music only when chosen, mute stops everything', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('AudioContext', FakeContext)
  const fetched = vi.fn(async (u: string) => ({
    ok: true,
    arrayBuffer: async () => /([\w-]+)\.ogg/.exec(u)?.[1] ?? 'inline',
  }))
  vi.stubGlobal('fetch', fetched)
  const { play, useAudioStart, useScene, useSound } = await import('./audio')
  const Page = ({ chapter, music }: { chapter: number; music: boolean }) => {
    useAudioStart()
    useScene(chapter, music)
    return null
  }
  const root = createRoot(document.createElement('div'))
  const show = (chapter: number, music: boolean) =>
    act(async () => root.render(createElement(Page, { chapter, music })))

  await show(2, true)
  play('match')
  expect(fetched).not.toHaveBeenCalled()

  window.dispatchEvent(new Event('pointerup'))
  await wait()
  expect(started).toEqual([]) // music is off by default
  play('match')
  expect(started).toEqual(['fx-match'])

  useSound.getState().set({ music: true })
  await wait()
  expect(started.slice(1).sort()).toEqual(['amb-stream', 'music-palace'])

  await show(2, false) // a game: ambience only
  expect(stopped).toEqual(['music-palace'])

  useSound.getState().set({ muted: true })
  expect(stopped).toEqual(['music-palace', 'amb-stream'])
  const before = started.length
  play('match')
  expect(started.length).toBe(before)
})
