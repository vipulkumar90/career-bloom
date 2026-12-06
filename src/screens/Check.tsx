import { useState } from 'react'
import { getSupabase } from '../supabase'
import { RecognitionCtor, listen, speak, ttsSupported } from '../speech'

const PHRASE = 'Tell me more about that.'

export default function Check() {
  const [heard, setHeard] = useState('')
  const [speechMsg, setSpeechMsg] = useState('')
  const [email, setEmail] = useState('')
  const [authMsg, setAuthMsg] = useState('')

  const standalone = window.matchMedia('(display-mode: standalone)').matches

  async function tryListen() {
    setSpeechMsg('聞いてるよ…話してね')
    try {
      const alts = await listen()
      setHeard(alts[0] ?? '')
      setSpeechMsg('')
    } catch (e) {
      setSpeechMsg(`うまくいかなかった: ${(e as Error).message}`)
    }
  }

  async function sendLink() {
    const supabase = await getSupabase()
    if (!supabase) return setAuthMsg('Supabase の設定がないよ')
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })
    setAuthMsg(error ? `エラー: ${error.message}` : 'メールを送ったよ。リンクを開いてね')
  }

  return (
    <main>
      <h1>Career Bloom</h1>
      <p className="sub">技術チェック (P7) · {standalone ? 'アプリ表示' : 'ブラウザ表示'}</p>

      <section>
        <h2>1. 音声を聞く (TTS)</h2>
        <p>{ttsSupported ? '対応してる' : '非対応'}</p>
        <button disabled={!ttsSupported} onClick={() => speak(PHRASE)}>
          ▶ “{PHRASE}”
        </button>
      </section>

      <section>
        <h2>2. 声を認識 (音声認識)</h2>
        <p>{RecognitionCtor ? '対応してる' : '非対応'}</p>
        <button disabled={!RecognitionCtor} onClick={tryListen}>
          🎤 “{PHRASE}” と言ってみて
        </button>
        {speechMsg && <p>{speechMsg}</p>}
        {heard && <p className="ok">聞こえた: {heard}</p>}
      </section>

      <section>
        <h2>3. ログイン (マジックリンク)</h2>
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button disabled={!email} onClick={sendLink}>
          リンクを送る
        </button>
        {authMsg && <p>{authMsg}</p>}
      </section>
    </main>
  )
}
