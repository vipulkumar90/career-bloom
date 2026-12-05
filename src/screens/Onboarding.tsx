import { useState } from 'react'
import { useT } from '../i18n'
import { DEFAULT_NAMES, useProfile } from '../store/profile'

type Field = 'companionName' | 'townName' | 'officeName'
const FIELDS: { f: Field; label: string; def: string }[] = [
  { f: 'companionName', label: 'onboarding.companion', def: DEFAULT_NAMES.companion },
  { f: 'townName', label: 'onboarding.town', def: DEFAULT_NAMES.town },
  { f: 'officeName', label: 'onboarding.office', def: DEFAULT_NAMES.office },
]

export default function Onboarding() {
  const t = useT()
  const finish = useProfile((s) => s.finishOnboarding)
  const [v, setV] = useState({
    displayName: '',
    companionName: DEFAULT_NAMES.companion,
    townName: DEFAULT_NAMES.town,
    officeName: DEFAULT_NAMES.office,
  })

  return (
    <main className="narrow">
      <h1>{t('onboarding.title')}</h1>
      <p>{t('onboarding.lead')}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          finish(v)
        }}
      >
        <label htmlFor="you">{t('onboarding.you')}</label>
        <input
          id="you"
          maxLength={24}
          placeholder={t('onboarding.youHint')}
          value={v.displayName}
          onChange={(e) => setV({ ...v, displayName: e.target.value })}
        />
        {FIELDS.map(({ f, label, def }) => (
          <div key={f}>
            <label htmlFor={f}>{t(label)}</label>
            <input
              id={f}
              maxLength={24}
              value={v[f]}
              onChange={(e) => setV({ ...v, [f]: e.target.value })}
            />
            {v[f] !== def && (
              <button type="button" className="chip" onClick={() => setV({ ...v, [f]: def })}>
                {t('onboarding.useDefault', { name: def })}
              </button>
            )}
          </div>
        ))}
        <button type="submit" disabled={!v.displayName.trim()}>
          {t('onboarding.start')}
        </button>
      </form>
    </main>
  )
}
