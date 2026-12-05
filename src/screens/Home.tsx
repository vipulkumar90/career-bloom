import { useNavigate } from 'react-router-dom'
import { CH1, RANKS } from '../content/ch1'
import { useT } from '../i18n'
import scene from '../../assets/plates/scene.png'
import logoFlower from '../../assets/plates/logo-flower.png'
import sprout from '../../assets/plates/sprout.png'
import todayBadge from '../../assets/plates/today-badge.png'
import bTrainee from '../../assets/plates/badge-trainee.png'
import bAssociate from '../../assets/plates/badge-associate.png'
import bJunior from '../../assets/plates/badge-junior.png'
import bSenior from '../../assets/plates/badge-senior.png'
import bCertified from '../../assets/plates/badge-certified.png'
import './home.css'
import './home.regions.css'

const BADGE = {
  Trainee: bTrainee,
  Junior: bJunior,
  Associate: bAssociate,
  Senior: bSenior,
  Certified: bCertified,
} as const

// Placeholder progress until D4 wires the real store: lessons 1-4 done, 5 current.
const DONE = 4
const LEVEL = 3
const GOAL = { done: 2, of: 3 }

const Check = () => (
  <svg className="chk" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#2f8a3a" />
    <path
      d="M7 12.5l3.2 3.2L17 8.8"
      fill="none"
      stroke="#fff"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function Home() {
  const t = useT()
  const nav = useNavigate()
  const current = CH1[DONE]
  const lessonRegion = (i: number) => `r-lesson-${i + 1}`

  return (
    <main className="home">
      <div className="stage">
        <img className="plate r-scene" src={scene} alt="" decoding="async" />

        <img className="plate r-logo-flower" src={logoFlower} alt="" />
        <h1 className="r-logo-text logo-text">Career Bloom</h1>
        <p className="chip r-level-chip">
          <span className="lv">Lv</span> <b>{LEVEL}</b>
        </p>
        <p className="chip r-goal-chip">
          <span className="goal-label">{t('home.goal')}</span>{' '}
          <b>
            {GOAL.done}/{GOAL.of}
          </b>{' '}
          <span className="days">days</span>
        </p>
        <p className="banner r-chapter-banner">Seedling Isle</p>

        <span className="rank-line r-rank-line-0" aria-hidden="true" />
        <span className="rank-line r-rank-line-1" aria-hidden="true" />
        <span className="rank-line r-rank-line-2" aria-hidden="true" />
        <span className="rank-line r-rank-line-3" aria-hidden="true" />
        <ol className="ranks" aria-label={t('home.ranks')}>
          {[...RANKS].reverse().map((r) => (
            <li key={r} aria-current={r === 'Trainee' ? 'step' : undefined}>
              <img
                className={`plate r-badge-${r.toLowerCase()} ${r === 'Certified' || r === 'Senior' ? 'round' : ''}`}
                src={BADGE[r]}
                alt=""
              />
              <span
                className={`rank-label r-rank-${r.toLowerCase()} ${r === 'Trainee' ? 'now' : ''}`}
              >
                {r}
              </span>
            </li>
          ))}
        </ol>

        <ol className="lessons" aria-label="Seedling Isle">
          {CH1.map((l, i) => {
            const state = i < DONE ? 'done' : i === DONE ? 'current' : 'locked'
            return (
              <li key={l.id} className={`pill ${state} ${lessonRegion(i)}`}>
                <button
                  type="button"
                  disabled={state === 'locked'}
                  aria-current={state === 'current' ? 'step' : undefined}
                  onClick={() => nav(`/lesson/${l.id}`)}
                >
                  <span className="num">{i + 1}</span>
                  <span className="ttl">{l.title}</span>
                  {state === 'done' && <Check />}
                </button>
              </li>
            )
          })}
        </ol>

        <p className="bubble r-bubble">{t('home.bubble')}</p>
        <img className="plate r-sprout" src={sprout} alt={t('home.sproutAlt')} />

        <div className="today-card r-today-card" aria-hidden="true" />
        <img className="plate r-today-badge" src={todayBadge} alt="" />
        <span className="today-num r-today-badge" aria-hidden="true">
          {DONE + 1}
        </span>
        <h2 className="today-title r-today-title">{current.title}</h2>
        <p className="today-sub r-today-sub">{'topic' in current ? current.topic : ''}</p>
        <button
          type="button"
          className="go r-today-go"
          onClick={() => nav(`/lesson/${current.id}`)}
        >
          {t('home.start')} <span aria-hidden="true">▶</span>
        </button>
      </div>
    </main>
  )
}
