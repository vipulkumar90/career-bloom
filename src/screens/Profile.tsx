import { useState } from 'react'
import { useT } from '../i18n'
import { useSound } from '../audio'
import { signOut } from '../auth/signOut'
import { DEFAULT_NAMES, useProfile } from '../store/profile'
import { useProgress } from '../store/progress'
import { useVocab } from '../store/vocab'
import { computeXp } from '../lib/xp'
import { computeStreak } from '../lib/streak'

const CC_BY = 'https://creativecommons.org/licenses/by/4.0/'

type NameField = 'displayName' | 'companionName' | 'townName' | 'officeName'

export default function Profile() {
  const t = useT()
  const p = useProfile()
  const sound = useSound()
  // Only what was typed here: a name synced while this page is open must not be saved back as it was.
  const [v, setV] = useState<Partial<Record<NameField, string>>>({})
  const [saved, setSaved] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [now] = useState(() => Date.now())
  const log = useProgress((st) => st.log)
  const sessions = useVocab((st) => st.sessions)
  const { xp, level } = computeXp(log, sessions)
  const streak = computeStreak(
    [...log.map((e) => e.at), ...sessions.filter((x) => x.cards >= 5).map((x) => x.at)],
    p.weeklyGoal,
    now,
  )
  const rows: [NameField, string, string | null][] = [
    ['displayName', 'onboarding.you', null],
    ['companionName', 'onboarding.companion', DEFAULT_NAMES.companion],
    ['townName', 'onboarding.town', DEFAULT_NAMES.town],
    ['officeName', 'onboarding.office', DEFAULT_NAMES.office],
  ]

  return (
    <main>
      <h1>{t('profile.title')}</h1>
      <h2>{t('profile.stats')}</h2>
      <dl className="stats">
        <div>
          <dt>{t('profile.level')}</dt>
          <dd>{level}</dd>
        </div>
        <div>
          <dt>{t('profile.xp')}</dt>
          <dd>{xp}</dd>
        </div>
        <div>
          <dt>{t('profile.streak')}</dt>
          <dd>{streak.streakWeeks}</dd>
        </div>
        <div>
          <dt>{t('profile.rest')}</dt>
          <dd>{streak.restLeaves}</dd>
        </div>
      </dl>
      <p className="note">{t('profile.restNote')}</p>
      <fieldset className="goal">
        <legend>{t('profile.goal')}</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={p.weeklyGoal === n ? 'on' : ''}>
            <input
              type="radio"
              name="goal"
              checked={p.weeklyGoal === n}
              onChange={() => p.save({ weeklyGoal: n })}
            />
            {t('profile.days', { n: String(n) })}
          </label>
        ))}
      </fieldset>
      <p className="note">{t('profile.goalNote')}</p>
      <h2>{t('sound.title')}</h2>
      {(['fx', 'music'] as const).map((k) => (
        <label key={k} className="check">
          <input
            type="checkbox"
            checked={sound[k] && !sound.muted}
            onChange={(e) =>
              sound.set({
                fx: sound.fx && !sound.muted,
                music: sound.music && !sound.muted,
                [k]: e.target.checked,
                muted: false,
              })
            }
          />
          {t(`sound.${k}`)}
        </label>
      ))}
      <p className="note">{t('sound.note')}</p>
      <details className="credits" lang="en">
        <summary lang="ja">{t('sound.credits')}</summary>
        <p>
          Music from “
          <a href="https://yannz41.itch.io/indie-meditations-free-music-pack">Indie Meditations</a>”
          by YannZ (Yanni Ziangos), <a href={CC_BY}>CC BY 4.0</a>: The Grassland, The Royal Palace,
          The Beach, The Volcanic Sea Shore, The Desert, The Raft on the Ocean. Volume adjusted, end
          faded, converted to Opus.
        </p>
        <p>
          “
          <a href="https://commons.wikimedia.org/wiki/File:Wind_in_forest_(Gravity_Sound).wav">
            wind in forest
          </a>
          ” by <a href="https://www.gravitysound.studio/">Gravity Sound</a>,{' '}
          <a href={CC_BY}>CC BY 4.0</a>. Trimmed, filtered, made into a loop, converted to Opus.
        </p>
        <p>
          “Dawn Chorus” by Jennifer Jerrett and “Soundscape - Lower Geyser Basin” by Peter Comley,
          National Park Service. “Swale” by Ksd5, “Beach sounds South Carolina” by Anthropic42,
          “Waves” by Dsw4 and “Country Night Noise” by hc (PDSounds), Wikimedia Commons.
        </p>
      </details>
      <h2>{t('profile.names')}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          p.save(v)
          setV({})
          setSaved(true)
        }}
      >
        {rows.map(([f, label, def]) => (
          <div key={f}>
            <label htmlFor={f}>{t(label)}</label>
            <input
              id={f}
              maxLength={24}
              value={v[f] ?? p[f]}
              onChange={(e) => {
                setSaved(false)
                setV({ ...v, [f]: e.target.value })
              }}
            />
            {def && (v[f] ?? p[f]) !== def && (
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
        <button
          type="button"
          className="ghost"
          disabled={leaving}
          onClick={() => {
            setLeaving(true)
            void signOut()
          }}
        >
          {t('profile.signOut')}
        </button>
      </p>
    </main>
  )
}
