import { useMemo, useState } from 'react'
import type { SessionChoice, SessionChoicesContent, SkillTag } from '../../content/types'
import { play } from '../../audio'
import GameShell from '../shell/GameShell'
import Results from '../shell/Results'
import { keepMissed } from '../shared/practice'
import { radioKeys } from '../shared/radio'
import { useActiveTimer } from '../shell/useActiveTimer'
import { leavesFor, type GameMistake, type GameResultEvent } from '../shared/score'
import { speak, ttsSupported } from '../../speech'
import { useNames } from '../../lib/names'
import { IconSpeaker, Leaf, Plant } from '../../ui/icons'

interface Props {
  content: SessionChoicesContent
  onDone: (e: GameResultEvent) => void
  onExit: () => void
  /** Called once per finished attempt, as soon as its score shows, so closing the app cannot lose it. */
  onAttempt?: (e: GameResultEvent) => void
  /** Practice-mistakes replay: unscored, emits no event. */
  practice?: boolean
}
const SKILL_JA: Record<SkillTag, string> = {
  rapport: '信頼づくり',
  'active-listening': '傾聴',
  'open-question': 'オープンクエスチョン',
  empathy: '共感',
  'self-understanding': '自己理解の支援',
  'life-roles': 'ライフロール',
  'work-understanding': '仕事理解の支援',
  'decision-support': '意思決定の支援',
  'action-support': '行動の支援',
}
const H1_JA: Record<SkillTag, string> = {
  rapport: 'まずは、安心してもらえる言い方を選ぼう。',
  'active-listening': 'まず相手の話を受けとめて、続きをうながそう。',
  'open-question': '相手が自由に話せる質問はどれかな？',
  empathy: 'まず気持ちを言葉にしてあげよう。',
  'self-understanding': '好きなことや得意なことに、相手が自分で気づける言い方はどれかな？',
  'life-roles': '仕事だけじゃなく、いろいろな役割に目を向けてみよう。',
  'work-understanding': '仕事のことをいっしょに調べたり、試したりする言い方はどれかな？',
  'decision-support': '決めるのは相手。大切なことや選択肢を整理する言い方を選ぼう。',
  'action-support': '小さな次の一歩につながる言い方はどれかな？',
}
const POINTS = { best: 3, good: 1, poor: 0 } as const
const shuffle = <T,>(a: T[]) => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

type Phase = { kind: 'choose' } | { kind: 'react'; choice: SessionChoice } | { kind: 'closing' }
interface TurnRecord {
  points: number
  first: SessionChoice
  hintReveal: boolean
}

export default function SessionChoices({ content, onDone, onExit, onAttempt, practice }: Props) {
  const { fill, names } = useNames()
  const turns = content.turns
  const [idx, setIdx] = useState(0)
  const [key, setKey] = useState(0)
  const [paused, setPaused] = useState(false)
  const [sel, setSel] = useState<string | null>(null)
  const [tried, setTried] = useState<string[]>([])
  const [phase, setPhase] = useState<Phase>({ kind: 'choose' })
  const [records, setRecords] = useState<TurnRecord[]>([])
  const [hintLevel, setHintLevel] = useState(0) // 0 none, 1 H1, 2 H2, 3 H3 on this turn
  const [faded, setFaded] = useState<string | null>(null)
  const [line, setLine] = useState<string | undefined>()
  const [hints, setHints] = useState(0)
  const [done, setDone] = useState<GameResultEvent | null>(null)
  const [elapsed, resetTimer] = useActiveTimer(paused || !!done)
  const [replay, setReplay] = useState<SessionChoicesContent | null>(null)
  const turn = turns[idx]
  const order = useMemo(() => shuffle(turn.choices), [turn])
  const best = turn.choices.find((c) => c.quality === 'best') as SessionChoice
  const firstDone = records.length > idx
  const tabStop = sel ?? order.find((c) => !tried.includes(c.id))?.id

  const restart = () => {
    resetTimer()
    setIdx(0)
    setKey((k) => k + 1)
    setPaused(false)
    setSel(null)
    setTried([])
    setPhase({ kind: 'choose' })
    setRecords([])
    setHintLevel(0)
    setFaded(null)
    setLine(undefined)
    setHints(0)
    setDone(null)
  }

  const confirm = () => {
    const c = turn.choices.find((x) => x.id === sel)
    if (!c) return
    if (!firstDone) {
      const base = POINTS[c.quality]
      const points = hintLevel >= 3 ? 0 : hintLevel === 2 && c.quality === 'best' ? 2 : base
      setRecords((r) => [...r, { points, first: c, hintReveal: hintLevel >= 3 }])
    }
    if (c.quality === 'poor') setTried((t) => [...t, c.id])
    setPhase({ kind: 'react', choice: c })
    setSel(null)
    setLine(undefined)
    if (c.quality !== 'good') play(c.quality === 'best' ? 'match' : 'retry')
    void speak(fill(c.clientReaction))
  }

  const finish = () => {
    const mistakes: GameMistake[] = records.flatMap((r, i): GameMistake[] => {
      const b = turns[i].choices.find((c) => c.quality === 'best') as SessionChoice
      if (r.hintReveal)
        return [
          {
            itemId: turns[i].id,
            kind: 'hint-reveal',
            skill: b.skills[0],
            expected: b.text,
            given: r.first.text,
            vocabIds: turns[i].vocabIds,
          },
        ]
      return r.first.quality === 'best'
        ? []
        : [
            {
              itemId: turns[i].id,
              kind: 'wrong-choice',
              skill: b.skills[0],
              expected: b.text,
              given: r.first.text,
              vocabIds: turns[i].vocabIds,
            },
          ]
    })
    const total = records.reduce((s, r) => s + r.points, 0)
    const score = Math.round((100 * total) / (3 * turns.length))
    const skillScores: Record<string, number> = {}
    for (const k of content.scoredSkills) {
      const idxs = turns
        .map((t, i) => [t, i] as const)
        .filter(([t]) =>
          (t.choices.find((c) => c.quality === 'best') as SessionChoice).skills.includes(k),
        )
      if (idxs.length)
        skillScores[k] = Math.round(
          (100 * idxs.reduce((s, [, i]) => s + (records[i]?.points ?? 0), 0)) / (3 * idxs.length),
        )
    }
    const result: GameResultEvent = {
      gameId: 'session-choices',
      lessonId: content.lessonId,
      score,
      leaves: leavesFor(score),
      durationMs: elapsed(),
      mistakes,
      meta: { hintsUsed: hints, skillScores },
    }
    setDone(result)
    if (!practice) onAttempt?.(result)
  }

  const advance = () => {
    if (idx + 1 < turns.length) {
      setIdx(idx + 1)
      setSel(null)
      setTried([])
      setPhase({ kind: 'choose' })
      setHintLevel(0)
      setFaded(null)
      setLine(undefined)
    } else {
      setPhase({ kind: 'closing' })
      void speak(fill(content.closingLine))
    }
  }

  const hint = () => {
    const lv = Math.min(hintLevel + 1, 3)
    setHintLevel(lv)
    setHints((h) => h + 1)
    if (lv === 1) setLine(H1_JA[best.skills[0]])
    if (lv === 2) {
      const poor = turn.choices.find((c) => c.quality === 'poor' && !tried.includes(c.id))
      if (poor) setFaded(poor.id)
      setLine('これはちがうかも、というカードをうすくしたよ。')
    }
    if (lv === 3) setLine('葉っぱがついたカードが、ベストだよ。')
  }

  if (replay)
    return (
      <SessionChoices content={replay} practice onDone={() => setReplay(null)} onExit={onExit} />
    )

  if (done) {
    const sk = done.meta?.skillScores ?? {}
    return (
      <div className="game">
        <Results
          score={done.score}
          mistakes={done.mistakes}
          companionName={names.companion}
          onContinue={() => onDone(done)}
          onRetry={restart}
          onPractice={
            practice
              ? undefined
              : () => setReplay({ ...content, turns: keepMissed(content.turns, done.mistakes) })
          }
          explain={(m) => `ベストは「${m.expected}」だったよ。`}
          extra={
            content.scoredSkills.length > 0 && (
              <ul className="skills" aria-label="スキル別">
                {content.scoredSkills
                  .filter((k) => k in sk)
                  .map((k) => (
                    <li key={k}>
                      <span>{SKILL_JA[k]}</span>
                      <b>{sk[k]}</b>
                    </li>
                  ))}
              </ul>
            )
          }
        />
      </div>
    )
  }

  const gained = records.reduce((s, r) => s + r.points, 0) / (3 * turns.length)
  const stage = (gained >= 0.9 ? 3 : gained >= 0.6 ? 2 : gained > 0.15 ? 1 : 0) as 0 | 1 | 2 | 3
  const react = phase.kind === 'react' ? phase.choice : null

  return (
    <GameShell
      key={key}
      title={`${content.clientName}との相談`}
      total={turns.length}
      index={idx}
      stars={records.map((r) => (r.points >= 3 ? 3 : r.points >= 1 ? 2 : 1) as 1 | 2 | 3)}
      paused={paused}
      onPause={() => setPaused(true)}
      onResume={() => setPaused(false)}
      onRestart={restart}
      onExit={onExit}
      companionMood={react ? (react.quality === 'poor' ? 'try-again' : 'happy') : 'idle'}
      companionLine={line}
      onHint={phase.kind === 'choose' ? hint : undefined}
    >
      <div className="session">
        <div className="client-row">
          <div className="trust" aria-label="信頼の植物">
            <Plant stage={stage} size={64} />
          </div>
          <div className="bubble-client">
            {phase.kind === 'closing' ? (
              <>
                <p lang="en" className="en">
                  {fill(content.closingLine)}
                </p>
                <p className="ja">{content.closingLine_ja}</p>
              </>
            ) : (
              <>
                <p lang="en" className="en" aria-live="polite">
                  {fill(turn.clientLine)}
                </p>
                <p className="ja">{turn.clientLine_ja}</p>
                {ttsSupported && (
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="お客さんの声を聞く"
                    onClick={() => void speak(fill(turn.clientLine))}
                  >
                    <IconSpeaker size={18} />
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {phase.kind === 'closing' && (
          <div className="actions">
            <button type="button" className="primary" onClick={finish} autoFocus>
              けっかを見る
            </button>
          </div>
        )}

        {phase.kind !== 'closing' && (
          <>
            <div
              role="radiogroup"
              aria-label="返事をえらぶ"
              className="replies"
              onKeyDown={radioKeys}
            >
              {order.map((c) => {
                const isTried = tried.includes(c.id)
                const isBestHint = hintLevel >= 3 && c.quality === 'best'
                return (
                  <div key={c.id} className="reply-row">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={sel === c.id}
                      tabIndex={c.id === tabStop ? 0 : -1}
                      lang="en"
                      className={`reply ${sel === c.id ? 'on' : ''} ${isTried ? 'tried' : ''} ${faded === c.id ? 'faded' : ''} ${isBestHint ? 'best-hint' : ''}`}
                      disabled={isTried || phase.kind === 'react'}
                      onClick={() => {
                        play('tap')
                        setSel(c.id)
                      }}
                    >
                      {isBestHint && <Leaf size={18} />} {fill(c.text)}
                      {isTried && <span className="ja"> ↺ 試した</span>}
                    </button>
                    {ttsSupported && (
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`この返事を聞く: ${c.text}`}
                        onClick={() => void speak(fill(c.text))}
                      >
                        <IconSpeaker size={18} />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            {phase.kind === 'choose' && (
              <div className="actions">
                <button type="button" className="primary" disabled={!sel} onClick={confirm}>
                  決定
                </button>
              </div>
            )}

            {react && (
              <div className={`panel ${react.quality}`} role="status">
                <p className="panel-title">
                  {react.quality === 'best'
                    ? '✓ ベスト'
                    : react.quality === 'good'
                      ? '△ いいね'
                      : '↺ もう一度'}
                  {react.quality === 'best' && react.skills[0] && (
                    <span> · {SKILL_JA[react.skills[0]]}</span>
                  )}
                </p>
                <p className="ja">{react.why_ja}</p>
                <p lang="en" className="en">
                  {content.clientName}: “{fill(react.clientReaction)}”
                </p>
                {react.clientReaction_ja && <p className="ja">{fill(react.clientReaction_ja)}</p>}
                <div className="actions">
                  {react.quality === 'poor' ? (
                    <button
                      type="button"
                      className="primary"
                      onClick={() => setPhase({ kind: 'choose' })}
                      autoFocus
                    >
                      もう一度えらぶ
                    </button>
                  ) : (
                    <>
                      {react.quality === 'good' && (
                        <button
                          type="button"
                          className="secondary"
                          onClick={() => setLine(`ベスト: ${best.text}`)}
                        >
                          ベストを見る
                        </button>
                      )}
                      <button type="button" className="primary" onClick={advance} autoFocus>
                        つぎへ
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </GameShell>
  )
}
