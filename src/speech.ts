// Web Speech wrapper for say-it (games.md 3.11-3.14). Never starts two recognitions at once,
// always cancels TTS before opening the mic, and maps browser errors to a small closed set.
import { setLoopLevel } from './audio'

type Alt = { transcript: string; confidence: number }
type Rec = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<Alt> & { isFinal?: boolean }> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  onspeechend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}
type RecCtor = new () => Rec

const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor }
export const RecognitionCtor = w.SpeechRecognition ?? w.webkitSpeechRecognition
export const ttsSupported = 'speechSynthesis' in window
export const speechSupported = !!RecognitionCtor

export type ListenError =
  'unsupported' | 'not-allowed' | 'no-speech' | 'network' | 'no-mic' | 'busy' | 'aborted' | 'other'

let active: Rec | null = null

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  return voices.find((v) => v.lang === lang) ?? voices.find((v) => v.lang.startsWith('en'))
}

let saying = 0 // only the newest utterance may raise the music again

/** Speak English. Resolves when the utterance ends (or immediately if TTS is unavailable). */
export function speak(text: string, rate = 0.95, lang = 'en-US'): Promise<void> {
  if (!ttsSupported) return Promise.resolve()
  return new Promise((resolve) => {
    window.speechSynthesis.cancel()
    const mine = ++saying
    const done = () => {
      window.clearTimeout(late)
      if (mine === saying) setLoopLevel(1)
      resolve()
    }
    const late = window.setTimeout(done, 4000 + text.length * 150) // Chrome can lose onend
    setLoopLevel(0.2)
    const u = new SpeechSynthesisUtterance(text.replace(/\([^)]*\)\s*/g, '')) // no stage directions
    u.lang = lang
    u.rate = rate
    const v = pickVoice(lang)
    if (v) u.voice = v
    u.onend = done
    u.onerror = done
    window.speechSynthesis.speak(u)
  })
}
export function stopSpeaking() {
  if (!ttsSupported) return
  saying++
  window.speechSynthesis.cancel()
  setLoopLevel(1)
}

export function abortListening() {
  active?.abort()
  active = null
}

/** End the recording now and use what was heard so far (abort throws it away). */
export const stopListening = () => active?.stop()

/** One utterance. Resolves with up to 3 alternatives (best first). `onInterim` shows live text only. */
export function listen(onInterim?: (text: string) => void): Promise<string[]> {
  return new Promise((resolve, reject) => {
    if (!RecognitionCtor) return reject(new Error('unsupported' satisfies ListenError))
    if (active) return reject(new Error('busy' satisfies ListenError))
    stopSpeaking()
    const r = new RecognitionCtor()
    active = r
    setLoopLevel(0) // the microphone must hear only her
    r.lang = 'en-US'
    r.interimResults = true
    r.maxAlternatives = 3
    r.continuous = false
    let alts: string[] = []
    let failed = false
    let hang: number | undefined
    const finish = () => {
      window.clearTimeout(hang)
      if (active && active !== r) return
      active = null
      setLoopLevel(1)
    }
    r.onresult = (e) => {
      const last = e.results[e.results.length - 1]
      const texts = Array.from(last, (a) => a.transcript)
      if (last.isFinal) alts = texts
      else onInterim?.(texts[0] ?? '')
    }
    r.onspeechend = () => {
      hang = window.setTimeout(() => r.abort(), 10000) // recognition hang guard
    }
    r.onerror = (e) => {
      failed = true
      finish()
      const map: Record<string, ListenError> = {
        'not-allowed': 'not-allowed',
        'service-not-allowed': 'not-allowed',
        'no-speech': 'no-speech',
        network: 'network',
        'audio-capture': 'no-mic',
        aborted: 'aborted',
      }
      reject(new Error(map[e.error] ?? 'other'))
    }
    r.onend = () => {
      finish()
      if (failed) return
      if (alts.length) resolve(alts)
      else reject(new Error('no-speech' satisfies ListenError))
    }
    try {
      r.start()
    } catch {
      finish()
      reject(new Error('other' satisfies ListenError))
    }
  })
}
