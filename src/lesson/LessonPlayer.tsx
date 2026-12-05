import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getLesson, lessonMeta } from '../content'
import type { DialogueLine, LessonContent } from '../content/types'
import SayIt from '../games/sayit/SayIt'
import SessionChoices from '../games/session/SessionChoices'
import SentenceGarden from '../games/garden/SentenceGarden'
import LeafMatch from '../games/leafmatch/LeafMatch'
import { useProgress } from '../store/progress'
import { useNames } from '../lib/names'
import { speak, ttsSupported } from '../speech'
import { IconArrowRight, IconSpeaker } from '../ui/icons'
import { Leaf } from '../ui/icons'
import type { GameResultEvent } from '../games/shared/score'

type Step = { kind: 'story' } | { kind: 'vocab' } | { kind: 'round'; i: number } | { kind: 'end' }

function Dialogue({ lines }: { lines: DialogueLine[] }) {
  const { fill, names } = useNames()
  const who = (w: DialogueLine['who']) =>
    ({
      rowan: 'ローワン',
      companion: names.companion,
      player: names.player,
      client: 'お客さん',
      narrator: '',
    })[w]
  return (
    <ol className="dialogue">
      {lines.map((l, i) => (
        <li key={i} className={`line ${l.who}`}>
          {who(l.who) && <span className="who">{who(l.who)}</span>}
          <span className="en" lang="en">
            {fill(l.en)}
          </span>
          {l.ja && <span className="ja">{fill(l.ja)}</span>}
          {ttsSupported && l.who !== 'narrator' && (
            <button
              type="button"
              className="icon-btn"
              aria-label="英語を聞く"
              onClick={() => void speak(fill(l.en))}
            >
              <IconSpeaker size={18} />
            </button>
          )}
        </li>
      ))}
    </ol>
  )
}

function Player({ lesson }: { lesson: LessonContent }) {
  const nav = useNavigate()
  const record = useProgress((s) => s.record)
  const [step, setStep] = useState<Step>({ kind: 'story' })
  const [results, setResults] = useState<GameResultEvent[]>([])
  const exit = () => nav('/')

  if (step.kind === 'story')
    return (
      <main className="lesson-page">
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
            onClick={() => setStep({ kind: 'round', i: 0 })}
            autoFocus
          >
            はじめる <IconArrowRight size={20} />
          </button>
        </div>
      </main>
    )
  if (step.kind === 'round') {
    const round = lesson.rounds[step.i]
    const done = (e: GameResultEvent) => {
      record(e, step.i)
      setResults((r) => [...r, e])
      setStep(
        step.i + 1 < lesson.rounds.length ? { kind: 'round', i: step.i + 1 } : { kind: 'end' },
      )
    }
    switch (round.gameId) {
      case 'say-it':
        return <SayIt key={step.i} content={round} onDone={done} onExit={exit} />
      case 'leaf-match':
        return <LeafMatch key={step.i} content={round} onDone={done} onExit={exit} />
      case 'sentence-garden':
        return <SentenceGarden key={step.i} content={round} onDone={done} onExit={exit} />
      case 'session-choices':
        return <SessionChoices key={step.i} content={round} onDone={done} onExit={exit} />
    }
  }
  const total = results.reduce((s, r) => s + r.leaves, 0)
  return (
    <main className="lesson-page end">
      <h1>レッスン完了！</h1>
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
        <button type="button" className="primary" onClick={exit} autoFocus>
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
  if (!lesson)
    return (
      <main className="lesson-page">
        <h1>{meta?.titleJa ?? 'レッスン'}</h1>
        <p>このレッスンはもうすぐ遊べるよ。</p>
        <div className="actions">
          <button type="button" className="primary" onClick={() => nav('/')}>
            マップにもどる
          </button>
        </div>
      </main>
    )
  return <Player key={id} lesson={lesson} />
}
