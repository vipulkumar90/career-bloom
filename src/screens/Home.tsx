import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LESSONS } from '../content/lessons'
import { RANKS } from '../content/ranks'
import { currentLessonIndex, useProgress } from '../store/progress'
import { useT } from '../i18n'
import { useProfile } from '../store/profile'
import { useVocab } from '../store/vocab'
import { computeXp, weekDays } from '../lib/xp'
import scene from '../assets/plates/scene.webp'
import logoFlower from '../assets/plates/logo-flower.webp'
import sprout from '../assets/plates/sprout.webp'
import todayBadge from '../assets/plates/today-badge.webp'
import bTrainee from '../assets/plates/badge-trainee.webp'
import bAssociate from '../assets/plates/badge-associate.webp'
import bJunior from '../assets/plates/badge-junior.webp'
import bSenior from '../assets/plates/badge-senior.webp'
import bCertified from '../assets/plates/badge-certified.webp'
import './home.css'
import './home.regions.css'

const BADGE = {
  Trainee: bTrainee,
  Junior: bJunior,
  Associate: bAssociate,
  Senior: bSenior,
  Certified: bCertified,
} as const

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
  const [now] = useState(() => Date.now())
  const nav = useNavigate()
  const rounds = useProgress((st) => st.rounds)
  const log = useProgress((st) => st.log)
  const sessions = useVocab((v) => v.sessions)
  const goal = useProfile((p) => p.weeklyGoal)
  const { level } = computeXp(log, sessions)
  const studied = weekDays(log, now, sessions)
  const DONE = Math.min(currentLessonIndex(rounds), LESSONS.length - 1)
  const allDone = currentLessonIndex(rounds) >= LESSONS.length
  const current = LESSONS[DONE]
  const rank = allDone ? 'Junior' : 'Trainee'
  // From lesson 2 on, a short warm-up watering comes first (skippable; goes straight on when nothing is due).
  const go = (id: string) => nav(id === 'c1-l1' ? `/lesson/${id}` : `/water?warmup=${id}`)
  const lessonRegion = (i: number) => `r-lesson-${i + 1}`

  return (
    <main className="home">
      <div className="stage">
        <img className="plate r-scene" src={scene} alt="" decoding="async" />

        <img className="plate r-logo-flower" src={logoFlower} alt="" />
        <h1 className="r-logo-text logo-text">Career Bloom</h1>
        <p className="chip r-level-chip">
          <span className="lv">Lv</span> <b>{level}</b>
        </p>
        <p className="chip r-goal-chip">
          <span className="goal-label">{t('home.goal')}</span>{' '}
          <b>
            {Math.min(studied, goal)}/{goal}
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
            <li key={r} aria-current={r === rank ? 'step' : undefined}>
              <img
                className={`plate r-badge-${r.toLowerCase()} ${r === 'Certified' || r === 'Senior' ? 'round' : ''}`}
                src={BADGE[r]}
                alt=""
              />
              <span className={`rank-label r-rank-${r.toLowerCase()} ${r === rank ? 'now' : ''}`}>
                {r}
              </span>
            </li>
          ))}
        </ol>

        <ol className="lessons" aria-label="Seedling Isle">
          {LESSONS.map((l, i) => {
            const state =
              i < DONE || (allDone && i === DONE) ? 'done' : i === DONE ? 'current' : 'locked'
            return (
              <li key={l.id} className={`pill ${state} ${lessonRegion(i)}`}>
                <button
                  type="button"
                  disabled={state === 'locked'}
                  aria-current={state === 'current' ? 'step' : undefined}
                  onClick={() => go(l.id)}
                >
                  <span className="num">{i + 1}</span>
                  <span className="ttl">{l.titleEn}</span>
                  {state === 'done' && <Check />}
                </button>
              </li>
            )
          })}
        </ol>

        <p className="bubble r-bubble">{current.bubbleJa}</p>
        <img className="plate r-sprout" src={sprout} alt={t('home.sproutAlt')} />

        <div className="today-card r-today-card" aria-hidden="true" />
        <img className="plate r-today-badge" src={todayBadge} alt="" />
        <span className="today-num r-today-badge" aria-hidden="true">
          {DONE + 1}
        </span>
        <h2 className="today-title r-today-title">{current.titleEn}</h2>
        <p className="today-sub r-today-sub">{current.topicJa}</p>
        <button type="button" className="go r-today-go" onClick={() => go(current.id)}>
          {t('home.start')} <span aria-hidden="true">▶</span>
        </button>
      </div>
    </main>
  )
}
