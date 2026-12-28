import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CHAPTERS, LESSONS } from '../content/lessons'
import { RANKS, type Rank } from '../content/ranks'
import { currentChapter, currentLessonIndex, useProgress } from '../store/progress'
import { useT } from '../i18n'
import { useProfile } from '../store/profile'
import { useVocab } from '../store/vocab'
import { useNames } from '../lib/names'
import { computeXp, weekDays } from '../lib/xp'
import { useScene } from '../audio'
import { SoundButton } from '../ui/SoundButton'
import './home.css'
import './home.regions.css'

const PLATES = import.meta.glob<string>('../assets/plates/*.webp', {
  eager: true,
  import: 'default',
})
const plate = (name: string, fallback = name) =>
  PLATES[`../assets/plates/${name}.webp`] ?? PLATES[`../assets/plates/${fallback}.webp`]

const BADGE: Record<Rank, string> = {
  Trainee: plate('badge-trainee'),
  Assistant: plate('badge-assistant', 'badge-junior'),
  Junior: plate('badge-junior'),
  Consultant: plate('badge-associate'),
  Senior: plate('badge-senior'),
  Lead: plate('badge-lead', 'badge-senior'),
  Certified: plate('badge-certified'),
}
// These two images are square-cornered, so CSS cuts them to a circle.
const ROUND = [plate('badge-senior'), plate('badge-certified')]
// Ladder places, bottom to top; the names are the class suffixes in home.regions.css, not ranks.
const SLOTS = ['trainee', 'junior', 'associate', 'senior', 'certified']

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
  const { fill } = useNames()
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
  const chapter = currentChapter(rounds)
  const rankIndex = allDone ? chapter.n : chapter.n - 1
  const rankStart = Math.min(Math.max(rankIndex - 2, 0), RANKS.length - SLOTS.length)
  // null = follow the current chapter: progress loads after mount.
  const [picked, setPicked] = useState<number | null>(null)
  const viewed = CHAPTERS.find((c) => c.n === picked) ?? chapter
  useScene(viewed.n, true)
  const viewedStart = LESSONS.indexOf(viewed.lessons[0])
  // From lesson 2 on, a short warm-up watering comes first (skippable; goes straight on when nothing is due).
  const go = (id: string) => nav(id === 'c1-l1' ? `/lesson/${id}` : `/water?warmup=${id}`)
  const lessonRegion = (i: number) => `r-lesson-${i + 1}`

  return (
    <main className="home">
      <div className="stage">
        <img
          className="plate r-scene"
          src={plate(`scene-c${viewed.n}`, 'scene')}
          alt=""
          decoding="async"
        />

        <img className="plate r-logo-flower" src={plate('logo-flower')} alt="" />
        <h1 className="r-logo-text logo-text">Career Bloom</h1>
        <p className="hud-chip r-level-chip">
          <span className="lv">Lv</span> <b>{level}</b>
        </p>
        <p className="hud-chip r-goal-chip">
          <span className="goal-label">{t('home.goal')}</span>{' '}
          <b>
            {Math.min(studied, goal)}/{goal}
          </b>{' '}
          <span className="days">days</span>
        </p>
        <SoundButton className="r-sound" />
        <div className={`banner r-chapter-banner ${viewed.island.length > 13 ? 'long' : ''}`}>
          <span aria-hidden="true">{viewed.island}</span>
          <svg className="chevron" viewBox="0 0 12 8" aria-hidden="true">
            <path d="M1.5 1.5L6 6l4.5-4.5" />
          </svg>
          <select
            aria-label={t('home.islands')}
            value={viewed.n}
            onChange={(e) => setPicked(Number(e.target.value))}
          >
            {CHAPTERS.map((c) => {
              const locked = LESSONS.indexOf(c.lessons[0]) > DONE
              return (
                <option key={c.n} value={c.n} disabled={locked}>
                  {locked ? `${c.island}（${t('home.locked')}）` : c.island}
                </option>
              )
            })}
          </select>
        </div>

        <span className="rank-line r-rank-line-0" aria-hidden="true" />
        <span className="rank-line r-rank-line-1" aria-hidden="true" />
        <span className="rank-line r-rank-line-2" aria-hidden="true" />
        <span className="rank-line r-rank-line-3" aria-hidden="true" />
        <ol className="ranks" aria-label={t('home.ranks')}>
          {SLOTS.map((slot, i) => {
            const r = RANKS[rankStart + i]
            const now = rankStart + i === rankIndex
            return (
              <li key={slot} aria-current={now ? 'step' : undefined}>
                <img
                  className={`plate r-badge-${slot} ${ROUND.includes(BADGE[r]) ? 'round' : ''}`}
                  src={BADGE[r]}
                  alt=""
                />
                <span className={`rank-label r-rank-${slot} ${now ? 'now' : ''}`}>{r}</span>
              </li>
            )
          }).reverse()}
        </ol>

        <ol className="lessons" aria-label={viewed.island}>
          {viewed.lessons.map((l, i) => {
            const at = viewedStart + i
            const state = at < DONE || allDone ? 'done' : at === DONE ? 'current' : 'locked'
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

        <p className="bubble r-bubble">{allDone ? t('home.allDone') : fill(current.bubbleJa)}</p>
        <img className="plate r-sprout" src={plate('sprout')} alt={t('home.sproutAlt')} />

        <div className="today-card r-today-card" aria-hidden="true" />
        <img className="plate r-today-badge" src={plate('today-badge')} alt="" />
        <span className="today-num r-today-badge" aria-hidden="true">
          {chapter.lessons.indexOf(current) + 1}
        </span>
        <h2 className={`today-title r-today-title ${current.titleEn.length > 13 ? 'long' : ''}`}>
          {current.titleEn}
        </h2>
        <p className="today-sub r-today-sub">{fill(current.topicJa)}</p>
        <button type="button" className="go r-today-go" onClick={() => go(current.id)}>
          {t(allDone ? 'home.again' : 'home.start')} <span aria-hidden="true">▶</span>
        </button>
      </div>
    </main>
  )
}
