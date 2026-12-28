import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { chapterOf, getLesson, isFinale, lessonMeta, LESSONS } from '../content'
import { BONUS_EPISODES, episodeChapter } from '../content/bonus'
import type { LessonContent } from '../content/types'
import { play, useScene } from '../audio'
import SayIt from '../games/sayit/SayIt'
import SessionChoices from '../games/session/SessionChoices'
import SentenceGarden from '../games/garden/SentenceGarden'
import LeafMatch from '../games/leafmatch/LeafMatch'
import { currentLessonIndex, useProgress } from '../store/progress'
import { RANKS, RANK_TITLE } from '../content/ranks'
import { useNames } from '../lib/names'
import { speak } from '../speech'
import { SoundButton } from '../ui/SoundButton'
import { Dialogue } from '../ui/Dialogue'
import { IconArrowRight } from '../ui/icons'
import { Leaf } from '../ui/icons'
import { leavesFor, type GameResultEvent } from '../games/shared/score'
import { bestPerRound, type PlayedResult } from '../games/shared/best'

type Step =
  | { kind: 'story' }
  | { kind: 'vocab' }
  | { kind: 'segment'; i: number }
  | { kind: 'round'; i: number }
  | { kind: 'promotion' }
  | { kind: 'end' }

// Session Day (games.md section 7): four parts of one session.
const SEGMENTS = ['準備', 'あいさつ', 'セッション', 'セッションメモ']
const WEIGHT: Record<string, number> = {
  'leaf-match': 0.2,
  'say-it': 0.2,
  'session-choices': 0.4,
  'sentence-garden': 0.2,
}

/** Holds the id of a finale whose ceremony has not been seen to the end (reload, bonus episode). */
const CEREMONY = 'cb-ceremony'

/** Where this run begins: a lesson left halfway goes on at its first unfinished round. */
function startOf(lesson: LessonContent) {
  const { rounds } = useProgress.getState()
  const stored = lesson.rounds.map((_r, i) => rounds[`${lesson.id}#${i}`])
  const complete = stored.every(Boolean)
  const ceremony = complete && localStorage.getItem(CEREMONY) === lesson.id
  const firstClear = !complete || ceremony
  const results = !firstClear
    ? []
    : stored.flatMap((r, i): PlayedResult[] =>
        r
          ? [
              {
                gameId: lesson.rounds[i].gameId,
                lessonId: lesson.id,
                score: r.bestScore,
                leaves: leavesFor(r.bestScore),
                durationMs: 0,
                mistakes: [],
                roundIndex: i,
              },
            ]
          : [],
      )
  return { ceremony, firstClear, results, round: complete ? 0 : stored.findIndex((r) => !r) }
}

function Player({ lesson }: { lesson: LessonContent }) {
  const nav = useNavigate()
  const record = useProgress((s) => s.record)
  // The promotion plays once: `firstClear` is false when the lesson was already complete.
  const [start] = useState(() => startOf(lesson))
  const { firstClear } = start
  const [step, setStep] = useState<Step>({ kind: start.ceremony ? 'promotion' : 'story' })
  const [results, setResults] = useState(start.results)
  const exit = () => nav('/')
  const { fill } = useNames()
  const chapter = chapterOf(lesson.id)!
  const finale = isFinale(lesson.id)
  useScene(chapter.n, step.kind !== 'round') // games keep only the quiet ambience
  useEffect(() => {
    if (step.kind === 'promotion') play('ceremony')
  }, [step.kind])
  const rank = RANK_TITLE[RANKS[chapter.n]]

  if (step.kind === 'story')
    return (
      <main className="lesson-page">
        <SoundButton className="story-sound" />
        <h1>{lesson.titleJa}</h1>
        <p className="sub" lang="en">
          {lesson.titleEn}
        </p>
        <Dialogue lines={lesson.intro} />
        <div className="actions">
          <button
            type="button"
            className="primary"
            onClick={() => setStep({ kind: 'vocab' })}
            autoFocus
          >
            ことばを見る <IconArrowRight size={20} />
          </button>
        </div>
      </main>
    )
  if (step.kind === 'vocab')
    return (
      <main className="lesson-page">
        <h1>今日のことば</h1>
        <ul className="vocab">
          {lesson.vocab.map((v) => (
            <li key={v.id}>
              <button
                type="button"
                onClick={() => void speak(v.en)}
                aria-label={`${v.en}。タップで音声`}
              >
                <b lang="en">{v.en}</b>
                <span>{v.ja}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button
            type="button"
            className="primary"
            onClick={() => setStep({ kind: finale ? 'segment' : 'round', i: start.round })}
            autoFocus
          >
            はじめる <IconArrowRight size={20} />
          </button>
        </div>
      </main>
    )
  if (step.kind === 'segment')
    return (
      <main className="lesson-page end segment">
        <ol className="path" aria-label="セッションの進み方">
          {SEGMENTS.map((sg, k) => (
            <li
              key={sg}
              aria-current={k === step.i ? 'step' : undefined}
              className={k < step.i ? 'done' : k === step.i ? 'now' : ''}
            >
              {k + 1}
            </li>
          ))}
        </ol>
        <h1>
          ステップ {step.i + 1}/4: {SEGMENTS[step.i]}
        </h1>
        <p>{fill(chapter.segmentGoals[step.i])}</p>
        <p className="sub">終わったステップの結果は保存されるよ。</p>
        <div className="actions">
          <button
            type="button"
            className="primary"
            onClick={() => setStep({ kind: 'round', i: step.i })}
            autoFocus
          >
            はじめる <IconArrowRight size={20} />
          </button>
        </div>
      </main>
    )
  if (step.kind === 'promotion')
    return (
      <main className="lesson-page end promotion">
        <p className="sub">しょうしん</p>
        <h1 lang="en">{rank.en}</h1>
        <p className="rank-ja">{rank.ja}に昇進したよ！</p>
        <ul className="unlocks">
          {chapter.unlocks.map((u) => (
            <li key={u}>{fill(u)}</li>
          ))}
          {BONUS_EPISODES.filter(
            (e) => e.availableAfter === lesson.id && episodeChapter(e.id) === chapter.n,
          ).map((e) => (
            <li key={e.id}>
              <Link to={`/episode/${e.id}`}>
                ボーナスエピソード「{fill(e.titleJa)}」が届いたよ。読んでみる
              </Link>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button
            type="button"
            className="primary"
            onClick={() => setStep({ kind: 'end' })}
            autoFocus
          >
            つづける <IconArrowRight size={20} />
          </button>
        </div>
      </main>
    )
  if (step.kind === 'round') {
    const round = lesson.rounds[step.i]
    const tag = (e: GameResultEvent) =>
      finale ? { ...e, meta: { ...e.meta, finaleSegment: (step.i + 1) as 1 | 2 | 3 | 4 } } : e
    // Every attempt is saved when its score shows; つぎへ only moves on.
    const attempt = (e: GameResultEvent) => {
      const ev = tag(e)
      if (finale && firstClear) localStorage.setItem(CEREMONY, lesson.id)
      record(ev, step.i)
      setResults((r) => [...r, { ...ev, roundIndex: step.i }])
    }
    const done = () => {
      const more = step.i + 1 < lesson.rounds.length
      setStep(
        !more
          ? finale && firstClear
            ? { kind: 'promotion' }
            : { kind: 'end' }
          : finale
            ? { kind: 'segment', i: step.i + 1 }
            : { kind: 'round', i: step.i + 1 },
      )
    }
    switch (round.gameId) {
      case 'say-it':
        return (
          <SayIt key={step.i} content={round} onDone={done} onAttempt={attempt} onExit={exit} />
        )
      case 'leaf-match':
        return (
          <LeafMatch key={step.i} content={round} onDone={done} onAttempt={attempt} onExit={exit} />
        )
      case 'sentence-garden':
        return (
          <SentenceGarden
            key={step.i}
            content={round}
            onDone={done}
            onAttempt={attempt}
            onExit={exit}
          />
        )
      case 'session-choices':
        return (
          <SessionChoices
            key={step.i}
            content={round}
            onDone={done}
            onAttempt={attempt}
            onExit={exit}
          />
        )
    }
  }
  const bests = bestPerRound(results)
  const total = bests.reduce((s, r) => s + r.leaves, 0)
  const sessionScore = Math.round(bests.reduce((s, r) => s + (WEIGHT[r.gameId] ?? 0) * r.score, 0))
  return (
    <main className="lesson-page end">
      <h1>{finale ? 'セッションデー完了！' : 'レッスン完了！'}</h1>
      {finale && (
        <p className="results-line">
          セッションスコア {sessionScore} / 100
          {firstClear && <br />}
          {firstClear && <span className="ja">{rank.ja}に昇進したよ！</span>}
        </p>
      )}
      <p className="leaves" role="img" aria-label={`葉っぱ ${total}枚`}>
        {Array.from({ length: lesson.rounds.length * 3 }, (_, i) => (
          <Leaf key={i} filled={i < total} size={30} />
        ))}
      </p>
      <p className="results-line">
        葉っぱ {total} / {lesson.rounds.length * 3}
      </p>
      {lesson.outro && <Dialogue lines={lesson.outro} />}
      <div className="actions">
        <button
          type="button"
          className="primary"
          onClick={() => {
            if (localStorage.getItem(CEREMONY) === lesson.id) localStorage.removeItem(CEREMONY)
            exit()
          }}
          autoFocus
        >
          マップにもどる
        </button>
      </div>
    </main>
  )
}

export default function LessonPlayer() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const lesson = getLesson(id)
  const meta = lessonMeta(id)
  const reached = useProgress((s) => currentLessonIndex(s.rounds))
  const locked = !!lesson && LESSONS.indexOf(lesson) > reached
  if (!lesson || locked)
    return (
      <main className="lesson-page">
        <h1>{meta?.titleJa ?? 'レッスン'}</h1>
        <p>
          {locked ? '前のレッスンが終わると、遊べるようになるよ。' : 'レッスンが見つからないよ。'}
        </p>
        <div className="actions">
          <button type="button" className="primary" onClick={() => nav('/')}>
            マップにもどる
          </button>
        </div>
      </main>
    )
  return <Player key={id} lesson={lesson} />
}
