type Rec = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult:
    | ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void)
    | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}
type RecCtor = new () => Rec

const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor }
export const RecognitionCtor = w.SpeechRecognition ?? w.webkitSpeechRecognition

export const ttsSupported = 'speechSynthesis' in window

export function speak(text: string, lang = 'en-US') {
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  u.rate = 0.9
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

export function listen(): Promise<{ transcript: string; confidence: number }> {
  return new Promise((resolve, reject) => {
    if (!RecognitionCtor) return reject(new Error('unsupported'))
    const r = new RecognitionCtor()
    r.lang = 'en-US'
    r.interimResults = false
    r.maxAlternatives = 1
    let got = false
    r.onresult = (e) => {
      got = true
      const a = e.results[0][0]
      resolve({ transcript: a.transcript, confidence: a.confidence })
    }
    r.onerror = (e) => reject(new Error(e.error))
    r.onend = () => {
      if (!got) reject(new Error('no-speech'))
    }
    r.start()
  })
}
