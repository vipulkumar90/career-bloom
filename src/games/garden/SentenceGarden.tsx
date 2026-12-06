import {
  useMemo,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from 'react'
import type {
  SentenceGardenContent,
  SentenceGardenItem,
  SGFixItem,
  SGGapItem,
  SGOrderItem,
} from '../../content/types'
import { explainFor } from '../../content/grammar'
import GameShell from '../shell/GameShell'
import Results from '../shell/Results'
import { keepMissed } from '../shared/practice'
import { useActiveTimer } from '../shell/useActiveTimer'
import { normalize } from '../sayit/match'
import { leavesFor, type GameMistake, type GameResultEvent } from '../shared/score'
import { speak } from '../../speech'
import { useNames } from '../../lib/names'
import { IconRetry } from '../../ui/icons'
import { insertIndex, placeAt, plantedPrefix } from './reorder'

interface Props {
  content: SentenceGardenContent
  onDone: (e: GameResultEvent) => void
  onExit: () => void
  /** Called with the finished attempt when the player retries, so it is not lost. */
  onAttempt?: (e: GameResultEvent) => void
  /** Practice-mistakes replay: unscored, emits no event. */
  practice?: boolean
}
interface ItemResult {
  score: number
  checks: number
  firstWrong?: string
  revealed: boolean
}
const KEEP_CASE = new Set(['I', 'Gearwell', 'Clover', 'Bramble', 'Rowan', 'Japan'])
const SCORE_BY_CHECK = [100, 60, 30]
const shuffle = <T,>(a: T[]) => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}
const same = (a: string, b: string) =>
  normalize(a, 'heard').join(' ') === normalize(b, 'heard').join(' ')
const tilesOf = (answer: string) =>
  answer
    .replace(/[.?!,]/g, '')
    .split(/\s+/)
    .map((w, i) => (i === 0 && !KEEP_CASE.has(w) ? w.toLowerCase() : w))
const fixedSentence = (it: SGFixItem) =>
  it.sentence
    .split(' ')
    .map((w, i) => (i === it.errorIndex ? it.correction : w))
    .join(' ')

type Report = (r: { correct: boolean; given?: string; revealed?: boolean }) => void

export default function SentenceGarden({ content, onDone, onExit, onAttempt, practice }: Props) {
  const { names } = useNames()
  const items = content.items
  const [idx, setIdx] = useState(0)
  const [key, setKey] = useState(0)
  const [paused, setPaused] = useState(false)
  const [results, setResults] = useState<ItemResult[]>([])
  const [checks, setChecks] = useState(0)
  const [capped, setCapped] = useState(false)
  const [firstWrong, setFirstWrong] = useState<string | undefined>()
  const [line, setLine] = useState<string | undefined>()
  const [solved, setSolved] = useState(false)
  const [hints, setHints] = useState(0)
  const [itemHints, setItemHints] = useState(0) // hints asked on this item: the first is free (H1)
  const [done, setDone] = useState<GameResultEvent | null>(null)
  const [elapsed, resetTimer] = useActiveTimer(paused || !!done)
  const [replay, setReplay] = useState<SentenceGardenContent | null>(null)
  const item = items[idx]

  const restart = () => {
    resetTimer()
    setIdx(0)
    setKey((k) => k + 1)
    setPaused(false)
    setResults([])
    setChecks(0)
    setCapped(false)
    setFirstWrong(undefined)
    setLine(undefined)
    setSolved(false)
    setHints(0)
    setItemHints(0)
    setDone(null)
  }

  const report: Report = ({ correct, given, revealed }) => {
    if (correct || revealed) {
      const n = checks + 1
      const base = revealed ? 20 : (SCORE_BY_CHECK[n - 1] ?? 30)
      const score = capped ? Math.min(base, 70) : base
      setResults((r) => [
        ...r,
        { score, checks: n, firstWrong: firstWrong ?? given, revealed: !!revealed },
      ])
      setSolved(true)
      setLine(revealed ? 'ここまでがんばったね。答えを見て、次にいかそう。' : '正解！')
      const a =
        item.mode === 'order'
          ? item.answer
          : item.mode === 'gap'
            ? `${item.before}${item.answer}${item.after}`
            : fixedSentence(item)
      void speak(a.trim())
    } else {
      setChecks((c) => c + 1)
      setFirstWrong((f) => f ?? given)
      setLine(explainFor(item.grammarTag))
    }
  }

  const next = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1)
      setChecks(0)
      setCapped(false)
      setItemHints(0)
      setFirstWrong(undefined)
      setLine(undefined)
      setSolved(false)
      return
    }
    const mistakes: GameMistake[] = results.flatMap((r, i): GameMistake[] => {
      if (r.checks <= 1 && !r.revealed) return []
      const it = items[i]
      return [
        {
          itemId: it.id,
          kind: r.revealed
            ? 'hint-reveal'
            : it.mode === 'order'
              ? 'wrong-order'
              : it.mode === 'gap'
                ? 'wrong-gap'
                : 'missed-error',
          grammarTag: it.grammarTag,
          vocabIds: it.vocabIds,
          expected: it.mode === 'fix' ? it.correction : it.answer,
          given: r.firstWrong,
        },
      ]
    })
    const score = Math.round(results.reduce((s, r) => s + r.score, 0) / items.length)
    setDone({
      gameId: 'sentence-garden',
      lessonId: content.lessonId,
      score,
      leaves: leavesFor(score),
      durationMs: elapsed(),
      mistakes,
      meta: { hintsUsed: hints },
    })
  }

  if (replay)
    return (
      <SentenceGarden content={replay} practice onDone={() => setReplay(null)} onExit={onExit} />
    )

  if (done)
    return (
      <div className="game">
        <Results
          score={done.score}
          mistakes={done.mistakes}
          companionName={names.companion}
          onContinue={() => onDone(done)}
          onRetry={() => {
            if (!practice) onAttempt?.(done)
            restart()
          }}
          onPractice={
            practice
              ? undefined
              : () => setReplay({ ...content, items: keepMissed(content.items, done.mistakes) })
          }
          explain={(m) => explainFor(m.grammarTag ?? '')}
        />
      </div>
    )

  return (
    <GameShell
      key={key}
      title="文の庭をつくろう"
      total={items.length}
      index={idx}
      stars={results.map((r) => (r.score >= 90 ? 3 : r.score >= 70 ? 2 : 1) as 1 | 2 | 3)}
      paused={paused}
      onPause={() => setPaused(true)}
      onResume={() => setPaused(false)}
      onRestart={restart}
      onExit={onExit}
      companionMood={solved ? 'happy' : checks > 0 ? 'try-again' : 'idle'}
      companionLine={line}
      onHint={() => {
        setHints((h) => h + 1)
        setItemHints((n) => n + 1)
        if (itemHints >= 1) setCapped(true) // games.md 6.5: H1 is free, a repeat request (H2+) caps at 70
        setLine(explainFor(item.grammarTag))
      }}
    >
      <div className="garden" key={item.id}>
        <p className="ja garden-ja">{item.ja}</p>
        {item.mode === 'order' && (
          <Order item={item} checks={checks} solved={solved} report={report} />
        )}
        {item.mode === 'gap' && <Gap item={item} checks={checks} solved={solved} report={report} />}
        {item.mode === 'fix' && (
          <Fix
            item={item}
            checks={checks}
            solved={solved}
            report={report}
            assist={() => setCapped(true)}
          />
        )}
        {solved && (
          <div className="actions">
            <button type="button" className="primary" onClick={next} autoFocus>
              {idx + 1 < items.length ? 'つぎへ' : 'けっかを見る'}
            </button>
          </div>
        )}
      </div>
    </GameShell>
  )
}

interface ModeProps<T extends SentenceGardenItem> {
  item: T
  checks: number
  solved: boolean
  report: Report
  assist?: () => void // an automatic H2: the item is capped at 70
}

function Order({ item, checks, solved, report }: ModeProps<SGOrderItem>) {
  const all = useMemo(() => tilesOf(item.answer).map((label, i) => ({ id: i, label })), [item])
  const [tray, setTray] = useState(() => shuffle(all))
  const [row, setRow] = useState<typeof all>([])
  const [wrongIds, setWrongIds] = useState<number[]>([])
  const full = tray.length === 0
  const punct = item.answer.trim().slice(-1)
  const place = (t: (typeof all)[number]) => {
    if (solved) return
    setTray((a) => a.filter((x) => x.id !== t.id))
    setRow((r) => [...r, t])
    setWrongIds([])
  }
  const back = (t: (typeof all)[number]) => {
    if (solved) return
    setRow((r) => r.filter((x) => x.id !== t.id))
    setTray((a) => [...a, t])
    setWrongIds([])
  }
  const sentence = (r: typeof row) => r.map((t) => t.label).join(' ')

  // Pointer drag (touch + mouse). Tap/keyboard stays on the button onClick.
  type Tile = (typeof all)[number]
  const rowEl = useRef<HTMLOListElement>(null)
  const start = useRef<{ t: Tile; from: 'row' | 'tray'; x: number; y: number; on: boolean } | null>(
    null,
  )
  const swallow = useRef(false)
  const [drag, setDrag] = useState<{
    id: number
    dx: number
    dy: number
    at: number | null
  } | null>(null)
  const target = (x: number, y: number, id: number) => {
    const els = document.elementsFromPoint(x, y)
    const inRow = els.some((e) => e === rowEl.current)
    const inTray = els.some((e) => e.classList.contains('tray'))
    const boxes = [...(rowEl.current?.querySelectorAll<HTMLElement>('[data-tile]') ?? [])]
      .filter((e) => Number(e.dataset.tile) !== id)
      .map((e) => e.getBoundingClientRect())
    return { inRow, inTray, at: inRow ? insertIndex(boxes, x, y) : null }
  }
  const down = (e: RPointerEvent<HTMLButtonElement>, t: Tile, from: 'row' | 'tray') => {
    if (solved || (e.pointerType === 'mouse' && e.button !== 0)) return
    start.current = { t, from, x: e.clientX, y: e.clientY, on: false }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* pointer no longer active; the drag then simply does not start */
    }
  }
  const move = (e: RPointerEvent<HTMLButtonElement>) => {
    const s = start.current
    if (!s) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (!s.on) {
      if (Math.hypot(dx, dy) < 8) return
      s.on = true
    }
    setDrag({ id: s.t.id, dx, dy, at: target(e.clientX, e.clientY, s.t.id).at })
  }
  const up = (e: RPointerEvent<HTMLButtonElement>) => {
    const s = start.current
    start.current = null
    if (!s?.on) return
    setDrag(null)
    swallow.current = true
    setTimeout(() => (swallow.current = false), 0)
    const g = target(e.clientX, e.clientY, s.t.id)
    if (g.inRow && g.at !== null) {
      setRow((r) => placeAt(r, s.t, g.at as number))
      setTray((a) => a.filter((x) => x.id !== s.t.id))
      setWrongIds([])
    } else if (g.inTray && s.from === 'row') back(s.t)
  }
  const cancel = () => {
    start.current = null
    setDrag(null)
  }
  const dragProps = (t: Tile, from: 'row' | 'tray') => ({
    'data-tile': t.id,
    onPointerDown: (e: RPointerEvent<HTMLButtonElement>) => down(e, t, from),
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: cancel,
    style:
      drag?.id === t.id
        ? {
            transform: `translate(${drag.dx}px, ${drag.dy}px)`,
            zIndex: 20,
            position: 'relative' as const,
          }
        : undefined,
  })
  const click = (fn: () => void) => () => {
    if (!swallow.current) fn()
  }
  const check = () => {
    const ok = [item.answer, ...(item.acceptAlso ?? [])].some((a) => same(a, sentence(row)))
    if (ok) return report({ correct: true })
    const target = all.map((t) => t.label)
    if (checks + 1 >= 3) {
      setRow(all)
      setTray([])
      return report({ correct: false, revealed: true, given: sentence(row) })
    }
    // Seeds in the right place stay planted; the others hop back to the tray.
    // Only the correct leading tiles stay, so every planted seed is really in its slot.
    const n = plantedPrefix(
      row.map((t) => t.label),
      target,
      same,
    )
    const keep = row.slice(0, n)
    const back2 = row.slice(n)
    setWrongIds(back2.map((t) => t.id))
    setRow(keep)
    setTray((a) => [...a, ...back2])
    report({ correct: false, given: sentence(row) })
  }
  let k = 0
  const rowNodes: ReactNode[] = []
  row.forEach((t, i) => {
    const isDrag = t.id === drag?.id
    if (!isDrag && drag?.at === k)
      rowNodes.push(<li key="slot" className="slot" aria-hidden="true" />)
    if (!isDrag) k++
    rowNodes.push(
      <li key={t.id}>
        <button
          type="button"
          className="tile placed"
          {...dragProps(t, 'row')}
          onClick={click(() => back(t))}
          aria-label={`${i + 1}番目: ${t.label}。タップで戻す`}
        >
          {i === 0 ? t.label.replace(/^./, (c) => c.toUpperCase()) : t.label}
        </button>
      </li>,
    )
  })
  if (drag?.at === k) rowNodes.push(<li key="slot" className="slot" aria-hidden="true" />)
  return (
    <>
      <ol
        ref={rowEl}
        className={`row ${drag && drag.at !== null ? 'drop' : ''}`}
        aria-label="文の並び"
      >
        {rowNodes}
        {row.length > 0 && (
          <li className="punct" aria-hidden="true">
            {punct}
          </li>
        )}
      </ol>
      <ul className="tray" aria-label="単語">
        {tray.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              className={`tile ${wrongIds.includes(t.id) ? 'again' : ''}`}
              {...dragProps(t, 'tray')}
              onClick={click(() => place(t))}
              aria-label={`単語: ${t.label}。タップで並べる`}
            >
              {t.label}
              {wrongIds.includes(t.id) ? ' ↺' : ''}
            </button>
          </li>
        ))}
      </ul>
      {!solved && (
        <div className="actions">
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setTray(shuffle(all))
              setRow([])
              setWrongIds([])
            }}
          >
            <IconRetry size={18} /> リセット
          </button>
          <button type="button" className="primary" disabled={!full} onClick={check}>
            チェック
          </button>
        </div>
      )}
    </>
  )
}

function Gap({ item, checks, solved, report }: ModeProps<SGGapItem>) {
  const [pick, setPick] = useState<string | null>(null)
  const [out, setOut] = useState<string[]>([])
  const check = () => {
    if (!pick) return
    if (same(pick, item.answer)) return report({ correct: true })
    setOut((o) => [...o, pick])
    setPick(null)
    if (checks + 1 >= 3) {
      setPick(item.answer)
      return report({ correct: false, revealed: true, given: pick })
    }
    report({ correct: false, given: pick })
  }
  return (
    <>
      <p className="gap-sentence" lang="en">
        {item.before}
        <span className={`hole ${solved ? 'filled' : ''}`}>{pick ?? '＿＿＿'}</span>
        {item.after}
      </p>
      <div role="radiogroup" aria-label="こたえをえらぶ" className="options">
        {item.options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={pick === o}
            className={`chip ${pick === o ? 'on' : ''}`}
            disabled={solved || out.includes(o)}
            onClick={() => setPick(o)}
          >
            {out.includes(o) ? `${o} ↺` : o}
          </button>
        ))}
      </div>
      {!solved && (
        <div className="actions">
          <button type="button" className="primary" disabled={!pick} onClick={check}>
            チェック
          </button>
        </div>
      )}
    </>
  )
}

function Fix({ item, checks, solved, report, assist }: ModeProps<SGFixItem>) {
  const words = item.sentence.split(' ')
  const [found, setFound] = useState(false)
  const [taps, setTaps] = useState<number[]>([])
  const [pick, setPick] = useState<string | null>(null)
  const [out, setOut] = useState<string[]>([])
  const tap = (i: number) => {
    if (found || solved) return
    if (i === item.errorIndex) return setFound(true)
    if (taps.includes(i)) return
    if (taps.length === 2) assist?.()
    setTaps([...taps, i])
  }
  const check = () => {
    if (!pick) return
    if (same(pick, item.correction)) return report({ correct: true })
    setOut((o) => [...o, pick])
    setPick(null)
    if (checks + 1 >= 3) {
      setPick(item.correction)
      return report({ correct: false, revealed: true, given: pick })
    }
    report({ correct: false, given: pick })
  }
  return (
    <>
      <p className="instr">まちがっている言葉をタップしてね。</p>
      <ul className="chips" aria-label="文">
        {words.map((w, i) => (
          <li key={i}>
            <button
              type="button"
              lang="en"
              className={`word ${found && i === item.errorIndex ? 'weed' : ''} ${solved && i === item.errorIndex ? 'flower' : ''} ${taps.includes(i) ? 'again' : ''}`}
              onClick={() => tap(i)}
            >
              {solved && i === item.errorIndex
                ? item.correction + (w.match(/[.?!,]$/)?.[0] ?? '')
                : w}
              {taps.includes(i) ? ' ↺' : ''}
            </button>
          </li>
        ))}
      </ul>
      {taps.length >= 3 && !found && (
        <p className="instr">ヒント: 「{words[item.errorIndex]}」のあたりをよく見てね。</p>
      )}
      {found && !solved && (
        <div role="radiogroup" aria-label="なおし方をえらぶ" className="options">
          {item.fixOptions.map((o) => (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={pick === o}
              className={`chip ${pick === o ? 'on' : ''}`}
              disabled={out.includes(o)}
              onClick={() => setPick(o)}
            >
              {out.includes(o) ? `${o} ↺` : o}
            </button>
          ))}
        </div>
      )}
      {found && !solved && (
        <div className="actions">
          <button type="button" className="primary" disabled={!pick} onClick={check}>
            チェック
          </button>
        </div>
      )}
    </>
  )
}
