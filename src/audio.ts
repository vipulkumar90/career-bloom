// Island music, ambience and game effects. Silent when Web Audio is missing or a file cannot load.
import { useEffect } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SoundSettings {
  muted: boolean
  fx: boolean
  music: boolean
  set: (s: Partial<Omit<SoundSettings, 'set'>>) => void
}
/** Kept per device. Music starts off: it is a listening app first. */
export const useSound = create<SoundSettings>()(
  persist((set) => ({ muted: false, fx: true, music: false, set }), { name: 'cb-sound' }),
)

const FILES = import.meta.glob<string>('./assets/sound/*.ogg', {
  eager: true,
  query: '?url',
  import: 'default',
})
const url = (name: string) => FILES[`./assets/sound/${name}.ogg`]

export type Effect = 'tap' | 'match' | 'retry' | 'leaf' | 'two' | 'three' | 'streak' | 'ceremony'
const EFFECTS: Effect[] = ['tap', 'match', 'retry', 'leaf', 'two', 'three', 'streak', 'ceremony']
/** Loops per island, chapter 1 to 6. */
const ISLANDS = [
  ['music-grassland', 'amb-dawn'],
  ['music-palace', 'amb-stream'],
  ['music-beach', 'amb-beach'],
  ['music-seashore', 'amb-forest'],
  ['music-desert', 'amb-wind'],
  ['music-raft', 'amb-bay'],
]
// The files are mastered quietly (about -28 dBFS), below the voice already.
const VOLUME = { fx: 1, music: 0.7, amb: 0.8 }

let ctx: AudioContext | undefined
let loops: GainNode | undefined // both loops pass through here, so speech can lower them together
const effects = new Map<Effect, AudioBuffer>()
const playing = new Map<string, { stop: () => void }>()
let scene = { chapter: 0, music: false }
let level = 1

async function load(name: string) {
  const r = await fetch(url(name))
  if (!r.ok) throw new Error(`sound ${name}: ${r.status}`)
  return ctx!.decodeAudioData(await r.arrayBuffer())
}

function startLoop(name: string, volume: number) {
  const gain = ctx!.createGain()
  let source: AudioBufferSourceNode | undefined
  let stopped = false
  gain.gain.value = 0
  gain.connect(loops!)
  playing.set(name, {
    stop: () => {
      stopped = true
      gain.gain.setTargetAtTime(0, ctx!.currentTime, 0.3)
      source?.stop(ctx!.currentTime + 1.5)
    },
  })
  load(name).then(
    (buffer) => {
      if (stopped) return
      source = ctx!.createBufferSource()
      source.buffer = buffer
      source.loop = true
      source.connect(gain)
      source.start()
      gain.gain.setTargetAtTime(volume, ctx!.currentTime, 0.8)
    },
    () => !stopped && playing.delete(name), // offline: tried again at the next change
  )
}

/** Makes what plays match the settings and the scene. */
function sync() {
  if (!ctx) return
  const { muted, fx, music } = useSound.getState()
  if (fx && !muted)
    for (const e of EFFECTS)
      if (!effects.has(e))
        load(`fx-${e}`).then(
          (b) => effects.set(e, b),
          () => {},
        )
  const [song, ambience] = ISLANDS[scene.chapter - 1] ?? []
  const want = new Map<string, number>()
  if (music && !muted && song) {
    if (scene.music) want.set(song, VOLUME.music)
    want.set(ambience, VOLUME.amb)
  }
  for (const [name, loop] of playing)
    if (!want.has(name)) {
      loop.stop()
      playing.delete(name)
    }
  for (const [name, volume] of want) if (!playing.has(name)) startLoop(name, volume)
}
useSound.subscribe(sync)

export function play(effect: Effect) {
  const { muted, fx } = useSound.getState()
  const buffer = effects.get(effect)
  if (muted || !fx || !ctx || !buffer) return
  const source = ctx.createBufferSource()
  const gain = ctx.createGain()
  gain.gain.value = VOLUME.fx
  source.buffer = buffer
  source.connect(gain).connect(ctx.destination)
  source.start()
}

/** 1 = normal, lower while English is spoken, 0 while the microphone is open. */
export function setLoopLevel(to: number) {
  level = to
  if (ctx) loops?.gain.setTargetAtTime(to, ctx.currentTime, to < 1 ? 0.05 : 0.5)
}

/** The loops for this page. `chapter` null keeps the island that is playing. */
export function useScene(chapter: number | null, music: boolean) {
  useEffect(() => {
    scene = { chapter: chapter ?? scene.chapter, music }
    sync()
  }, [chapter, music])
}

/** Browsers allow sound only after a tap or key press, so everything starts there. */
export function useAudioStart() {
  useEffect(() => {
    if (!('AudioContext' in window)) return
    const start = () => {
      if (!ctx) {
        ctx = new AudioContext()
        loops = ctx.createGain()
        loops.gain.value = level
        loops.connect(ctx.destination)
        sync()
      }
      if (ctx.state !== 'running') void ctx.resume()
    }
    const onVis = () => void (document.hidden ? ctx?.suspend() : ctx?.resume())
    window.addEventListener('pointerup', start)
    window.addEventListener('keydown', start)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('pointerup', start)
      window.removeEventListener('keydown', start)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
}
