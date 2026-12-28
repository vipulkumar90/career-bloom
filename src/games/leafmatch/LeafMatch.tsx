import { useMemo, useState } from 'react'
import type { LeafMatchContent, LeafMatchPair } from '../../content/types'
import { play } from '../../audio'
import GameShell from '../shell/GameShell'
import Results from '../shell/Results'
import { keepMissed } from '../shared/practice'
import { useActiveTimer } from '../shell/useActiveTimer'
import { leafMatchScore, leavesFor, type GameMistake, type GameResultEvent } from '../shared/score'
import { speak, ttsSupported } from '../../speech'
import { useNames } from '../../lib/names'
import { IconSpeaker } from '../../ui/icons'

interface Props {
  content: LeafMatchContent
  onDone: (e: GameResultEvent) => void
  onExit: () => void
  /** Called once per finished attempt, as soon as its score shows, so closing the app cannot lose it. */
  onAttempt?: (e: GameResultEvent) => void
  /** Practice-mistakes replay: unscored, emits no event. */
  practice?: boolean
}

type Sel = { side: 'en' | 'ja'; id: string } | null

// Deterministic-enough shuffle per mount (Fisher-Yates).
function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

export default function LeafMatch({ content, onDone, onExit, onAttempt, practice }: Props) {
  const { names } = useNames()
  const [key, setKey] = useState(0)
  const pairs = content.pairs
  const left = useMemo(() => shuffle(pairs), [pairs, key]) // eslint-disable-line react-hooks/exhaustive-deps
  const right = useMemo(() => shuffle(pairs), [pairs, key]) // eslint-disable-line react-hooks/exhaustive-deps
  const [matched, setMatched] = useState<string[]>([])
  const [sel, setSel] = useState<Sel>(null)
  const [wrong, setWrong] = useState<{ en: string; ja: string } | null>(null)
  const [mismatches, setMismatches] = useState(0)
  const [missed, setMissed] = useState<Record<string, GameMistake>>({})
  const [hints, setHints] = useState(0)
  const [hintsH2, setHintsH2] = useState(0) // repeat hints with no pick in between: H2+ costs 0.5 (games.md 4.5)
  const [hintRun, setHintRun] = useState(0)
  const [paused, setPaused] = useState(false)
  const [line, setLine] = useState<string | undefined>()
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState<GameResultEvent | null>(null)
  const [elapsed, resetTimer] = useActiveTimer(paused || !!done)
  const [replay, setReplay] = useState<LeafMatchContent | null>(null)
  const audio = content.mode === 'audio-word' && ttsSupported // sound-to-spelling: the right branch is sounds only
  const byId = (id: string) => pairs.find((p) => p.id === id) as LeafMatchPair

  const restart = () => {
    resetTimer()
    setMatched([])
    setSel(null)
    setWrong(null)
    setMismatches(0)
    setMissed({})
    setHints(0)
    setHintsH2(0)
    setHintRun(0)
    setLine(undefined)
    setStreak(0)
    setDone(null)
    setPaused(false)
    setKey((k) => k + 1)
  }

  const finish = (mm: number, miss: Record<string, GameMistake>) => {
    const score = leafMatchScore(pairs.length, mm, hintsH2)
    const result: GameResultEvent = {
      gameId: 'leaf-match',
      lessonId: content.lessonId,
      score,
      leaves: leavesFor(score),
      durationMs: elapsed(),
      mistakes: Object.values(miss),
      meta: { hintsUsed: hints },
    }
    setDone(result)
    if (!practice) onAttempt?.(result)
  }

  const pick = (side: 'en' | 'ja', id: string) => {
    if (matched.includes(id) || wrong) return
    setHintRun(0)
    if (side === (audio ? 'ja' : 'en')) void speak(byId(id).en)
    if (!sel || sel.side === side) {
      play('tap')
      setSel(sel && sel.side === side && sel.id === id ? null : { side, id })
      return
    }
    const enId = side === 'en' ? id : sel.id
    const jaId = side === 'ja' ? id : sel.id
    if (enId === jaId) {
      const nm = [...matched, enId]
      setMatched(nm)
      setSel(null)
      setStreak(streak + 1)
      play((streak + 1) % 3 === 0 ? 'streak' : 'match')
      setLine(`${byId(enId).en} = ${byId(enId).ja}`)
      if (nm.length === pairs.length) finish(mismatches, missed)
    } else {
      // The first-selected leaf is the one whose partner was expected.
      const first = byId(sel.id)
      const given = side === 'en' ? byId(id).en : byId(id).ja
      const expected = sel.side === 'en' ? first.ja : first.en
      const mm = mismatches + 1
      play('retry')
      const miss = {
        ...missed,
        [first.id]: {
          itemId: first.id,
          kind: 'mismatch' as const,
          vocabIds: [first.vocabId],
          expected,
          given,
        },
      }
      setMismatches(mm)
      setMissed(miss)
      setStreak(0)
      setWrong({ en: enId, ja: jaId })
      setSel(null)
      setLine(`それは「${side === 'ja' ? byId(id).ja : byId(id).en}」だよ。`)
      window.setTimeout(() => setWrong(null), 700)
    }
  }

  if (replay)
    return <LeafMatch content={replay} practice onDone={() => setReplay(null)} onExit={onExit} />

  if (done)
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
              : () => setReplay({ ...content, pairs: keepMissed(content.pairs, done.mistakes) })
          }
          explain={(m) => `${m.expected} が正解だよ。`}
        />
      </div>
    )

  const hint = () => {
    const open = pairs.filter((p) => !matched.includes(p.id))
    const target = sel ? byId(sel.id) : open[0]
    setHints((h) => h + 1)
    setHintRun((n) => n + 1)
    if (target && hintRun >= 1) {
      // H2: asking again without picking gives the partner, at a 0.5 penalty.
      setHintsH2((n) => n + 1)
      setLine(`相手は「${sel?.side === 'ja' ? target.en : target.ja}」だよ。`)
      void speak(target.en)
    } else if (target) {
      setLine(
        !sel
          ? 'わかる言葉からはじめてみよう！'
          : `「${(sel.side === 'ja' ? target.en : target.ja).slice(0, 1)}」ではじまる言葉だよ。`,
      )
      void speak(target.en)
    }
  }

  const leaf = (side: 'en' | 'ja', p: LeafMatchPair) => {
    const isMatched = matched.includes(p.id)
    const selected = sel?.side === side && sel.id === p.id
    const isWrong = wrong && wrong[side] === p.id
    return (
      <li key={p.id}>
        <button
          type="button"
          lang={side === 'en' || audio ? 'en' : 'ja'}
          className={`leaf-card ${side} ${isMatched ? 'matched' : ''} ${selected ? 'selected' : ''} ${isWrong ? 'wrong' : ''}`}
          disabled={isMatched}
          aria-pressed={selected}
          aria-label={
            audio
              ? side === 'en'
                ? `英語: ${p.en}`
                : `音 ${right.indexOf(p) + 1}。タップで音声`
              : side === 'en'
                ? `英語: ${p.en}。タップで音声`
                : `日本語: ${p.ja}`
          }
          onClick={() => pick(side, p.id)}
        >
          {(audio ? side === 'ja' : side === 'en') && <IconSpeaker size={18} />}
          <span>
            {audio
              ? side === 'en'
                ? p.en
                : `音 ${right.indexOf(p) + 1}`
              : side === 'en'
                ? p.en
                : p.ja}
          </span>
        </button>
      </li>
    )
  }

  return (
    <GameShell
      key={key}
      title="葉っぱをつなごう"
      total={pairs.length}
      index={matched.length}
      stars={matched.map(() => 3)}
      paused={paused}
      onPause={() => setPaused(true)}
      onResume={() => setPaused(false)}
      onRestart={restart}
      onExit={onExit}
      companionMood={wrong ? 'try-again' : streak >= 3 ? 'happy' : 'idle'}
      companionLine={line}
      onHint={hint}
    >
      <p className="remaining" aria-live="polite">
        のこり {pairs.length - matched.length} 組
      </p>
      <div className="branches">
        <ul role="group" aria-label="英語の葉" className="branch">
          {left.map((p) => leaf('en', p))}
        </ul>
        <ul role="group" aria-label="意味の葉" className="branch">
          {right.map((p) => leaf('ja', p))}
        </ul>
      </div>
    </GameShell>
  )
}
