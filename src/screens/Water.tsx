import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { play, useScene } from '../audio'
import { useProgress } from '../store/progress'
import { useVocab } from '../store/vocab'
import { VOCAB } from '../content'
import { dueQueue } from '../lib/leitner'
import {
  SAY_PASS,
  WARMUP_LIMIT,
  buildCards,
  gapCorrect,
  warmupLesson,
  type WaterCard,
} from '../lib/waterCards'
import { waterContent } from '../lib/waterContent'
import { bestMatch } from '../games/sayit/match'
import { abortListening, listen, speak, speechSupported } from '../speech'
import { Leaf, Plant } from '../ui/icons'

const LIMIT = 20
const shuffle = <T,>(a: T[]) => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

/**
 * Watering: review due words (progression.md section 5). Card formats: meaning, gap sentence, say-it.
 * `/water?warmup=<lessonId>` is the short skippable warm-up (max 8 cards) before that lesson.
 * Right = up a box, miss = down a box.
 */
export default function Water() {
  // The queue is built once from stored cards and progress, so wait until both are loaded from IndexedDB.
  const [ready, setReady] = useState(storesLoaded)
  useEffect(() => {
    // Never back to false: a later re-read of the stores must not end the session.
    const check = () => storesLoaded() && setReady(true)
    const a = useVocab.persist.onFinishHydration(check)
    const b = useProgress.persist.onFinishHydration(check)
    return () => {
      a()
      b()
    }
  }, [])
  return ready ? <WaterSession /> : null
}

const storesLoaded = () => useVocab.persist.hasHydrated() && useProgress.persist.hasHydrated()

function WaterSession() {
  useScene(null, false)
  const nav = useNavigate()
  const [params] = useSearchParams()
  const warm = warmupLesson(params.get('warmup'))
  const toLesson = () => nav(`/lesson/${warm}`, { replace: true })
  const cards = useVocab((s) => s.cards)
  const reviewCard = useVocab((s) => s.reviewCard)
  const endSession = useVocab((s) => s.endSession)
  const [content] = useState(() => waterContent(useProgress.getState().rounds))
  const [queue] = useState<WaterCard[]>(() => {
    const ids = dueQueue(cards, Date.now(), warm ? WARMUP_LIMIT : LIMIT).filter((id) => VOCAB[id])
    return buildCards(ids, cards, VOCAB, content, speechSupported)
  })
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const [done, setDone] = useState(false)
  const card = queue[i]
  // Nothing due: a warm-up has nothing to say, so go straight on to the lesson.
  useEffect(() => {
    if (warm && queue.length === 0) nav(`/lesson/${warm}`, { replace: true })
  }, [warm, queue.length, nav])

  const finish = (r: number) => {
    if (queue.length >= 5)
      endSession({ at: new Date().toISOString(), cards: queue.length, correct: r })
    setDone(true)
  }
  /** Record one card result (right = up a box, miss = down a box). */
  const answer = (ok: boolean) => {
    play(ok ? 'match' : 'retry')
    if (ok) setRight((r) => r + 1)
    reviewCard(card.id, ok, new Date().toISOString())
    void speak(VOCAB[card.id].en)
  }
  const choose = (opt: string, ok: boolean) => {
    if (picked) return
    setPicked(opt)
    answer(ok)
  }
  const next = () => {
    if (i + 1 >= queue.length) return finish(right)
    setI(i + 1)
    setPicked(null)
  }

  if (queue.length === 0)
    return (
      <main className="lesson-page end">
        <Plant stage={2} size={110} />
        <h1>のどはかわいてないよ</h1>
        <p>今は水やりすることばがないよ。レッスンを進めると、ことばが増えるよ。</p>
        <div className="actions">
          <button type="button" className="primary" onClick={() => nav('/')}>
            マップにもどる
          </button>
        </div>
      </main>
    )
  if (done)
    return (
      <main className="lesson-page end">
        <h1>水やり完了！</h1>
        <p className="leaves" role="img" aria-label={`${queue.length}枚中${right}枚正解`}>
          {queue.map((_, k) => (
            <Leaf key={k} filled={k < right} size={24} />
          ))}
        </p>
        <p className="results-line">
          {queue.length}語中 {right}語 おぼえていたよ
        </p>
        <div className="actions">
          <button
            type="button"
            className="primary"
            onClick={() => (warm ? toLesson() : nav('/'))}
            autoFocus
          >
            {warm ? 'レッスンへ' : 'マップにもどる'}
          </button>
        </div>
      </main>
    )
  return (
    <main className="lesson-page water">
      <p className="counter" aria-live="polite">
        {warm && 'ウォームアップ '}
        {i + 1}/{queue.length}
      </p>
      {warm && (
        <button type="button" className="chip water-skip" onClick={toLesson}>
          スキップしてレッスンへ
        </button>
      )}
      {card.kind === 'meaning' && (
        <MeaningCard key={i} id={card.id} pool={content.vocabIds} picked={picked} choose={choose} />
      )}
      {card.kind === 'gap' && <GapCard key={i} card={card} picked={picked} choose={choose} />}
      {card.kind === 'say' && <SayCard key={i} card={card} done={!!picked} onResult={choose} />}
      {picked && (
        <div className="actions">
          <button type="button" className="primary" onClick={next} autoFocus>
            {i + 1 >= queue.length ? 'おわり' : 'つぎへ'}
          </button>
        </div>
      )}
    </main>
  )
}

type Choose = (opt: string, ok: boolean) => void
const mark = (state: string) => (state === 'ok' ? ' ✓' : state === 'no' ? ' ↺' : '')

/** English word -> pick the Japanese meaning. */
function MeaningCard({
  id,
  pool,
  picked,
  choose,
}: {
  id: string
  pool: string[] // words the wrong options come from
  picked: string | null
  choose: Choose
}) {
  const options = useMemo(() => {
    const others = shuffle(pool.filter((k) => k !== id && VOCAB[k].ja !== VOCAB[id].ja)).slice(0, 2)
    return shuffle([id, ...others])
  }, [id, pool])
  return (
    <>
      <h1 lang="en">{VOCAB[id].en}</h1>
      <p className="sub">どの意味かな？</p>
      <button type="button" className="chip" onClick={() => void speak(VOCAB[id].en)}>
        聞く
      </button>
      <div role="group" aria-label="意味をえらぶ" className="water-opts">
        {options.map((o) => {
          const state = picked ? (o === id ? 'ok' : o === picked ? 'no' : '') : ''
          return (
            <button
              key={o}
              type="button"
              aria-pressed={picked === o}
              className={`reply ${state}`}
              disabled={!!picked && o !== picked && o !== id}
              onClick={() => choose(o, o === id)}
            >
              {VOCAB[o].ja}
              {mark(state)}
            </button>
          )
        })}
      </div>
    </>
  )
}

/** Fill the gap in a lesson sentence. */
function GapCard({
  card,
  picked,
  choose,
}: {
  card: Extract<WaterCard, { kind: 'gap' }>
  picked: string | null
  choose: Choose
}) {
  const g = card.gap
  const options = useMemo(() => shuffle(g.options), [g])
  return (
    <>
      <p className="sub">{g.ja}</p>
      <h1 lang="en" className="water-sentence">
        {g.before}
        <span className="water-blank">{picked ? g.answer : '____'}</span>
        {g.after}
      </h1>
      <p className="sub">あてはまることばは？</p>
      <div role="group" aria-label="ことばをえらぶ" className="water-opts">
        {options.map((o) => {
          const right = gapCorrect(g, o)
          const state = picked ? (right ? 'ok' : o === picked ? 'no' : '') : ''
          return (
            <button
              key={o}
              type="button"
              aria-pressed={picked === o}
              lang="en"
              className={`reply ${state}`}
              disabled={!!picked && o !== picked && !right}
              onClick={() => choose(o, right)}
            >
              {o}
              {mark(state)}
            </button>
          )
        })}
      </div>
    </>
  )
}

/** Say the phrase. Mic result >= 70 is right; without a working mic the player rates herself. */
function SayCard({
  card,
  done,
  onResult,
}: {
  card: Extract<WaterCard, { kind: 'say' }>
  done: boolean
  onResult: Choose
}) {
  const s = card.say
  const [state, setState] = useState<'idle' | 'listening' | 'fallback'>('idle')
  const [msg, setMsg] = useState('')
  useEffect(() => abortListening, []) // leaving the card closes the mic
  const go = async () => {
    setState('listening')
    setMsg('')
    try {
      const heard = await listen()
      const m = bestMatch([s.text, ...(s.accept ?? [])], heard)
      const ok = !!m && m.score >= SAY_PASS
      setMsg(ok ? 'いいね！' : 'おしい！もう一度聞いてみよう')
      setState('idle')
      onResult(ok ? 'said' : 'missed', ok)
    } catch {
      setState('fallback')
    }
  }
  return (
    <>
      <p className="sub">{s.ja}</p>
      <h1 lang="en" className="water-sentence">
        {s.text}
      </h1>
      <button type="button" className="chip" onClick={() => void speak(s.text)}>
        聞く
      </button>
      {!done && state !== 'fallback' && (
        <button
          type="button"
          className="primary"
          onClick={() => void go()}
          disabled={state === 'listening'}
        >
          {state === 'listening' ? '聞いているよ…' : '言ってみる'}
        </button>
      )}
      {!done && state === 'fallback' && (
        <div className="water-opts" role="group" aria-label="自分でえらぶ">
          <p className="sub">マイクが使えないよ。自分で言ってみて、えらんでね。</p>
          <button type="button" className="reply" onClick={() => onResult('said', true)}>
            言えた
          </button>
          <button type="button" className="reply" onClick={() => onResult('missed', false)}>
            まだむずかしい
          </button>
        </div>
      )}
      {msg && (
        <p className="sub" aria-live="polite">
          {msg}
        </p>
      )}
    </>
  )
}
