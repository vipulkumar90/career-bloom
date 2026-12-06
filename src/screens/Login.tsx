import { useState } from 'react'
import { getSupabase } from '../supabase'
import { useT } from '../i18n'

export default function Login() {
  const t = useT()
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  async function send(e: React.FormEvent) {
    e.preventDefault()
    try {
      const supabase = await getSupabase()
      if (!supabase) return setMsg(t('login.error'))
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: window.location.origin },
      })
      setMsg(error ? t('login.error') : t('login.sent'))
    } catch {
      setMsg(t('login.error'))
    }
  }

  return (
    <main className="narrow">
      <h1>{t('login.title')}</h1>
      <p>{t('login.lead')}</p>
      <form onSubmit={send}>
        <label htmlFor="email">{t('login.email')}</label>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" disabled={!email}>
          {t('login.send')}
        </button>
      </form>
      <p role="status">{msg}</p>
    </main>
  )
}
