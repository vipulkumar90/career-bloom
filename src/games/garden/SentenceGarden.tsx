import {
  useEffect,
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
import { play } from '../../audio'
import GameShell from '../shell/GameShell'
import Results from '../shell/Results'
import { keepMissed } from '../shared/practice'
import { radioKeys } from '../shared/radio'
import { useActiveTimer } from '../shell/useActiveTimer'
import { normalize } from '../sayit/match'
import { leavesFor, type GameMistake, type GameResultEvent } from '../shared/score'
import { speak, ttsSupported } from '../../speech'
import { useNames } from '../../lib/names'
import { IconRetry, IconSpeaker } from '../../ui/icons'
import { itemScore, narrowOut, type HintLevel } from './hints'
import { insertIndex, placeAt, plantedPrefix } from './reorder'

interface Props {
  content: SentenceGardenContent
  onDone: (e: GameResultEvent) => void
  onExit: () => void
  /** Called once per finished attempt, as soon as its score shows, so closing the app cannot lose it. */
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
const KEEP_CASE = new Set([
  'I',
  "I'm",
  "I've",
  "I'll",
  "I'd",
  'Gearwell',
  'Clover',
  'Bramble',
  'Rowan',
  'Japan',
  'Ripple',
  'Wren',
  'Marlo',
  'Kibi',
  'Hazel',
  'Tansy',
])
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
const punctOf = (w: string) => w.match(/[.?!,]$/)?.[0] ?? ''
const answerOf = (it: SentenceGardenItem) =>
  it.mode === 'order'
    ? it.answer
    : it.mode === 'gap'
      ? `${it.before}${it.answer}${it.after}`.trim()
      : it.sentence
          .split(' ')
          .map((w, i) => (i === it.errorIndex ? it.correction + punctOf(w) : w))
          .join(' ')
const H2_LINE = {
  order: '最初の言葉を植えたよ。',
  gap: '答えを2つにしぼったよ。',
  fix: 'ヒントを出したよ。もう一度、文を見てみてね。',
}

type Report = (r: { correct: boolean; given?: string }) => void

export default function SentenceGarden({ content, onDone, onExit, onAttempt, practice }: Props) {
  const { names } = useNames()
  const items = content.items
  const [idx, setIdx] = useState(0)
  const [key, setKey] = useState(0)
  const [paused, setPaused] = useState(false)
  const [results, setResults] = useState<ItemResult[]>([])
  const [checks, setChecks] = useState(0)
  const [firstWrong, setFirstWrong] = useState<string | undefined>()
  const [line, setLine] = useState<string | undefined>()
  const [solved, setSolved] = useState(false)
  const [hints, setHints] = useState(0)
  const [hint, setHint] = useState<HintLevel>(0) // level reached on this item
  const [showing, setShowing] = useState(false) // H3: the answer is on screen, before the rebuild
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
    setHint(0)
    setShowing(false)
    setFirstWrong(undefined)
    setLine(undefined)
    setSolved(false)
    setHints(0)
    setDone(null)
  }

  const raiseHint = (level: HintLevel) => {
    setHint(level)
    if (level === 3) setShowing(true)
    setLine(
      level === 3
        ? '答えを見てみよう。そのあと、自分で作ってみてね。'
        : level === 2
          ? H2_LINE[item.mode]
          : explainFor(item.grammarTag),
    )
  }

  const report: Report = ({ correct, given }) => {
    const n = checks + 1
    play(correct ? 'match' : 'retry')
    if (correct) {
      const revealed = hint === 3
      setResults((r) => [...r, { score: itemScore(n, hint), checks: n, firstWrong, revealed }])
      setSolved(true)
      setLine(revealed ? '自分で作れたね！' : '正解！')
      void speak(answerOf(item))
      return
    }
    setChecks(n)
    setFirstWrong((f) => f ?? given)
    if (n >= 3 && hint < 3) raiseHint(3)
    else setLine(explainFor(item.grammarTag))
  }

  const next = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1)
      setChecks(0)
      setHint(0)
      setShowing(false)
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
    const result: GameResultEvent = {
      gameId: 'sentence-garden',
      lessonId: content.lessonId,
      score,
      leaves: leavesFor(score),
      durationMs: elapsed(),
      mistakes,
      meta: { hintsUsed: hints },
    }
    setDone(result)
    if (!practice) onAttempt?.(result)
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
          onRetry={restart}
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
      onHint={
        solved || hint === 3
          ? undefined
          : () => {
              setHints((h) => h + 1)
              raiseHint((hint + 1) as HintLevel)
            }
      }
    >
      <div className="garden" key={item.id}>
        <p className="ja garden-ja">{item.ja}</p>
        {showing ? (
          <Reveal
            answer={answerOf(item)}
            paused={paused}
            onClose={() => {
              setShowing(false)
              setLine('今度は自分で作ってみよう。「→」のところからだよ。')
            }}
          />
        ) : (
          // The key remounts the mode after the answer was shown, so the rebuild starts clean.
          <Mode
            key={hint === 3 ? 'rebuild' : 'try'}
            item={item}
            hint={hint}
            solved={solved}
            report={report}
            assist={() => hint < 2 && raiseHint(2)}
          />
        )}
        {ttsSupported && (solved || hint >= 2) && (
          <button type="button" className="chip" onClick={() => void speak(answerOf(item))}>
            <IconSpeaker size={20} /> 音を聞く
          </button>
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
  hint: HintLevel
  solved: boolean
  report: Report
  assist: () => void // fix mode: a third wrong tap gives H2
}

function Mode({ item, ...p }: ModeProps<SentenceGardenItem>) {
  if (item.mode === 'order') return <Order item={item} {...p} />
  if (item.mode === 'gap') return <Gap item={item} {...p} />
  return <Fix item={item} {...p} />
}

/** H3: the full answer for 3 seconds, or until tapped under reduced motion. */
function Reveal(p: { answer: string; paused: boolean; onClose: () => void }) {
  const close = useRef(p.onClose)
  useEffect(() => {
    close.current = p.onClose
  })
  useEffect(() => {
    if (p.paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => close.current(), 3000)
    return () => clearTimeout(t)
  }, [p.paused])
  return (
    <>
      <p className="gap-sentence" id="garden-answer" lang="en">
        {p.answer}
      </p>
      <div className="actions">
        <button
          type="button"
          className="primary"
          aria-describedby="garden-answer"
          onClick={p.onClose}
          autoFocus
        >
          自分で作る
        </button>
      </div>
    </>
  )
}

function Order({ item, hint, solved, report }: ModeProps<SGOrderItem>) {
  const all = useMemo(() => tilesOf(item.answer).map((label, i) => ({ id: i, label })), [item])
  const [tray, setTray] = useState(() => shuffle(all))
  const [row, setRow] = useState<typeof all>([])
  const [wrongIds, setWrongIds] = useState<number[]>([])
  // H2: the first word plants itself and stays put.
  const [locked, setLocked] = useState(false)
  if (hint === 2 && !locked) {
    setLocked(true)
    setRow([all[0], ...row.filter((t) => t.id !== 0)])
    setTray(tray.filter((t) => t.id !== 0))
    setWrongIds([])
  }
  const isLocked = (t: { id: number }) => locked && t.id === 0
  // Rebuild after H3: point at the next tile while the row is right so far.
  const labels = row.map((t) => t.label)
  const answerLabels = all.map((t) => t.label)
  const nextId =
    hint === 3 &&
    row.length < all.length &&
    plantedPrefix(labels, answerLabels, same) === row.length
      ? tray.find((t) => same(t.label, answerLabels[row.length]))?.id
      : undefined
  const full = tray.length === 0
  const punct = item.answer.trim().slice(-1)
  const place = (t: (typeof all)[number]) => {
    if (solved) return
    play('tap')
    setTray((a) => a.filter((x) => x.id !== t.id))
    setRow((r) => [...r, t])
    setWrongIds([])
  }
  const back = (t: (typeof all)[number]) => {
    if (solved) return
    play('tap')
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
    return { inRow, inTray, at: inRow ? Math.max(locked ? 1 : 0, insertIndex(boxes, x, y)) : null }
  }
  const down = (e: RPointerEvent<HTMLButtonElement>, t: Tile, from: 'row' | 'tray') => {
    if (solved || isLocked(t) || (e.pointerType === 'mouse' && e.button !== 0)) return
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
    // Seeds in the right place stay planted; the others hop back to the tray.
    // Only the correct leading tiles stay, so every planted seed is really in its slot.
    const n = plantedPrefix(labels, answerLabels, same)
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
          disabled={isLocked(t)}
          aria-label={`${i + 1}番目: ${t.label}。${isLocked(t) ? 'ヒントで植えた言葉' : 'タップで戻す'}`}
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
              className={`tile ${wrongIds.includes(t.id) ? 'again' : ''} ${t.id === nextId ? 'next' : ''}`}
              {...dragProps(t, 'tray')}
              onClick={click(() => place(t))}
              aria-label={`${t.id === nextId ? 'つぎはこれ。' : ''}単語: ${t.label}。タップで並べる`}
            >
              {t.id === nextId ? '→ ' : ''}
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
              setTray(shuffle(all.filter((t) => !isLocked(t))))
              setRow(all.filter(isLocked))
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

/** Option buttons shared by gap and fix: tried ones are greyed out, H2 removes one, H3 points at the answer. */
function useOptions(
  options: string[],
  answer: string,
  { hint, solved, report }: Pick<ModeProps<SentenceGardenItem>, 'hint' | 'solved' | 'report'>,
  label: string,
) {
  const [order] = useState(() => shuffle(options)) // content lists the answer first
  const [pick, setPick] = useState<string | null>(null)
  const [out, setOut] = useState<string[]>([])
  const [removed, setRemoved] = useState<string[] | null>(null)
  if (hint === 2 && !removed) {
    const gone = narrowOut(order, answer, out)
    setRemoved(gone)
    if (pick && gone.includes(pick)) setPick(null)
  }
  const check = () => {
    if (!pick) return
    // Exact match: the speech matcher ignores apostrophes, so it would accept "plant's" for "plants".
    if (pick === answer) return report({ correct: true })
    setOut((o) => [...o, pick])
    setPick(null)
    report({ correct: false, given: pick })
  }
  const off = (o: string) => solved || out.includes(o) || !!removed?.includes(o)
  const tabStop = pick ?? order.find((o) => !off(o))
  const view = (
    <>
      <div role="radiogroup" aria-label={label} className="options" onKeyDown={radioKeys}>
        {order.map((o) => {
          const next = hint === 3 && !solved && o === answer
          return (
            <button
              key={o}
              type="button"
              role="radio"
              lang="en"
              aria-checked={pick === o}
              className={`chip ${pick === o ? 'on' : ''} ${next ? 'next' : ''}`}
              tabIndex={o === tabStop ? 0 : -1}
              disabled={off(o)}
              onClick={() => {
                play('tap')
                setPick(o)
              }}
            >
              {next ? '→ ' : ''}
              {out.includes(o) ? `${o} ↺` : o}
            </button>
          )
        })}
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
  return { pick, view }
}

function Gap({ item, ...p }: ModeProps<SGGapItem>) {
  const { pick, view } = useOptions(item.options, item.answer, p, 'こたえをえらぶ')
  return (
    <>
      <p className="gap-sentence" lang="en">
        {item.before}
        <span className={`hole ${p.solved ? 'filled' : ''}`}>{pick ?? '＿＿＿'}</span>
        {item.after}
      </p>
      {view}
    </>
  )
}

function Fix({ item, ...p }: ModeProps<SGFixItem>) {
  const { hint, solved, assist } = p
  const words = item.sentence.split(' ')
  const [found, setFound] = useState(false)
  const [taps, setTaps] = useState<number[]>([])
  const { view } = useOptions(item.fixOptions, item.correction, p, 'なおし方をえらぶ')
  const mid = Math.ceil(words.length / 2)
  const firstHalf = item.errorIndex < mid
  const searching = !found && !solved
  const tap = (i: number) => {
    if (!searching) return
    if (taps.includes(i)) return
    play(i === item.errorIndex ? 'tap' : 'retry')
    if (i === item.errorIndex) return setFound(true)
    if (taps.length === 2) assist()
    setTaps([...taps, i])
  }
  return (
    <>
      <p className="instr">まちがっている言葉をタップしてね。</p>
      <ul className="chips" aria-label="文">
        {words.map((w, i) => {
          const weed = i === item.errorIndex
          const next = hint === 3 && searching && weed
          const half = hint === 2 && searching && i < mid === firstHalf
          return (
            <li key={i}>
              <button
                type="button"
                lang="en"
                className={`word ${found && weed ? 'weed' : ''} ${solved && weed ? 'flower' : ''} ${taps.includes(i) ? 'again' : ''} ${half ? 'half' : ''} ${next ? 'next' : ''}`}
                onClick={() => tap(i)}
              >
                {next ? '→ ' : ''}
                {solved && weed ? item.correction + punctOf(w) : w}
                {taps.includes(i) ? ' ↺' : ''}
              </button>
            </li>
          )
        })}
      </ul>
      {hint === 2 && searching && (
        <p className="instr">ヒント: 文の{firstHalf ? '前半' : '後半'}を見てね。</p>
      )}
      {found && !solved && view}
    </>
  )
}
