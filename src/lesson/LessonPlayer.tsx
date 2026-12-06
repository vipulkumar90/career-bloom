import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getLesson, lessonMeta } from '../content'
import type { DialogueLine, LessonContent } from '../content/types'
import SayIt from '../games/sayit/SayIt'
import SessionChoices from '../games/session/SessionChoices'
import SentenceGarden from '../games/garden/SentenceGarden'
import LeafMatch from '../games/leafmatch/LeafMatch'
import { isLessonComplete, useProgress } from '../store/progress'
import { RANK_TITLE } from '../content/ranks'
import { useNames } from '../lib/names'
import { speak, ttsSupported } from '../speech'
import { IconArrowRight, IconSpeaker } from '../ui/icons'
import { Leaf } from '../ui/icons'
import type { GameResultEvent } from '../games/shared/score'

type Step =
  | { kind: 'story' }
  | { kind: 'vocab' }
  | { kind: 'segment'; i: number }
  | { kind: 'round'; i: number }
  | { kind: 'promotion' }
  | { kind: 'end' }

// Session Day (games.md section 7): four parts of one session.
const SEGMENTS = [
  { ja: '準備', goal: 'ブランブルの相談メモにあることばを確認しよう。' },
  { ja: 'あいさつ', goal: 'あいさつと自己紹介、相談の始め方を声に出そう。' },
  { ja: 'セッション', goal: '聴いて、質問して、気持ちを受けとめよう。' },
  { ja: 'セッションメモ', goal: '相談のまとめを、英語で書こう。' },
]
const WEIGHT: Record<string, number> = {
  'leaf-match': 0.2,
  'say-it': 0.2,
  'session-choices': 0.4,
  'sentence-garden': 0.2,
}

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
  const finale = lesson.id === 'c1-l8'
  // The ceremony plays once: only if the finale was not already complete when this run began.
  const [firstClear] = useState(() => !isLessonComplete(useProgress.getState().rounds, lesson.id))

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
            onClick={() => setStep(finale ? { kind: 'segment', i: 0 } : { kind: 'round', i: 0 })}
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
              key={sg.ja}
              aria-current={k === step.i ? 'step' : undefined}
              className={k < step.i ? 'done' : k === step.i ? 'now' : ''}
            >
              {k + 1}
            </li>
          ))}
        </ol>
        <h1>
          ステップ {step.i + 1}/4: {SEGMENTS[step.i].ja}
        </h1>
        <p>{SEGMENTS[step.i].goal}</p>
        <p className="sub">途中で休憩できます（進み具合は保存されます）</p>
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
        <h1 lang="en">{RANK_TITLE.Junior.en}</h1>
        <p className="rank-ja">{RANK_TITLE.Junior.ja}に昇進したよ！</p>
        <ul className="unlocks">
          <li>温室のデスクが、ほんもののオフィスの部屋になった。</li>
          <li>次の島リバーベンドへの橋が見えてきた。</li>
          <li>ボーナスエピソードが届いたよ（準備中、もうすぐ読めるよ）。</li>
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
    const done = (e: GameResultEvent) => {
      const ev = finale
        ? { ...e, meta: { ...e.meta, finaleSegment: (step.i + 1) as 1 | 2 | 3 | 4 } }
        : e
      record(ev, step.i)
      setResults((r) => [...r, ev])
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
  const sessionScore = Math.round(
    results.reduce((s, r) => s + (WEIGHT[r.gameId] ?? 0) * r.score, 0),
  )
  return (
    <main className="lesson-page end">
      <h1>{finale ? 'セッションデー完了！' : 'レッスン完了！'}</h1>
      {finale && (
        <p className="results-line">
          セッションスコア {sessionScore} / 100
          <br />
          <span className="ja">アシスタントコンサルタントに昇進したよ！</span>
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
