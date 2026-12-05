import { useState } from 'react'
import { useT } from '../i18n'
import { supabase } from '../supabase'
import { DEFAULT_NAMES, useProfile } from '../store/profile'

export default function Profile() {
  const t = useT()
  const p = useProfile()
  const [v, setV] = useState({
    displayName: p.displayName,
    companionName: p.companionName,
    townName: p.townName,
    officeName: p.officeName,
  })
  const [saved, setSaved] = useState(false)
  const rows: [keyof typeof v, string, string | null][] = [
    ['displayName', 'onboarding.you', null],
    ['companionName', 'onboarding.companion', DEFAULT_NAMES.companion],
    ['townName', 'onboarding.town', DEFAULT_NAMES.town],
    ['officeName', 'onboarding.office', DEFAULT_NAMES.office],
  ]

  return (
    <main>
      <h1>{t('profile.title')}</h1>
      <h2>{t('profile.names')}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          p.save(v)
          setSaved(true)
        }}
      >
        {rows.map(([f, label, def]) => (
          <div key={f}>
            <label htmlFor={f}>{t(label)}</label>
            <input
              id={f}
              maxLength={24}
              value={v[f]}
              onChange={(e) => {
                setSaved(false)
                setV({ ...v, [f]: e.target.value })
              }}
            />
            {def && v[f] !== def && (
              <button type="button" className="chip" onClick={() => setV({ ...v, [f]: def })}>
                {t('onboarding.useDefault', { name: def })}
              </button>
            )}
          </div>
        ))}
        <button type="submit">{t('profile.save')}</button>
        <span role="status"> {saved && t('profile.saved')}</span>
      </form>
      <p>
        <button type="button" className="ghost" onClick={() => void supabase?.auth.signOut()}>
          {t('profile.signOut')}
        </button>
      </p>
    </main>
  )
}
