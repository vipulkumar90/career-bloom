import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useVocab } from '../store/vocab'
import { VOCAB } from '../content'
import { dueQueue } from '../lib/leitner'
import { speak } from '../speech'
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

/** Watering: review due words. English word -> pick the Japanese meaning. Right = up a box, miss = down a box. */
export default function Water() {
  // The queue is built once from stored cards, so wait until they are loaded from IndexedDB.
  const [ready, setReady] = useState(useVocab.persist.hasHydrated())
  useEffect(() => useVocab.persist.onFinishHydration(() => setReady(true)), [])
  return ready ? <WaterSession /> : null
}

function WaterSession() {
  const nav = useNavigate()
  const cards = useVocab((s) => s.cards)
  const reviewCard = useVocab((s) => s.reviewCard)
  const endSession = useVocab((s) => s.endSession)
  const [queue] = useState(() => dueQueue(cards, Date.now(), LIMIT).filter((id) => VOCAB[id]))
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const [done, setDone] = useState(false)
  const id = queue[i]
  const options = useMemo(() => {
    if (!id) return []
    const others = shuffle(
      Object.keys(VOCAB).filter((k) => k !== id && VOCAB[k].ja !== VOCAB[id].ja),
    ).slice(0, 2)
    return shuffle([id, ...others])
  }, [id])

  const finish = (r: number) => {
    if (queue.length >= 5)
      endSession({ at: new Date().toISOString(), cards: queue.length, correct: r })
    setDone(true)
  }
  const choose = (opt: string) => {
    if (picked) return
    const ok = opt === id
    setPicked(opt)
    if (ok) setRight((r) => r + 1)
    reviewCard(id, ok, new Date().toISOString())
    void speak(VOCAB[id].en)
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
          <button type="button" className="primary" onClick={() => nav('/')} autoFocus>
            マップにもどる
          </button>
        </div>
      </main>
    )
  return (
    <main className="lesson-page water">
      <p className="counter" aria-live="polite">
        {i + 1}/{queue.length}
      </p>
      <h1 lang="en">{VOCAB[id].en}</h1>
      <p className="sub">どの意味かな？</p>
      <button type="button" className="chip" onClick={() => void speak(VOCAB[id].en)}>
        聞く
      </button>
      <div role="radiogroup" aria-label="意味をえらぶ" className="water-opts">
        {options.map((o) => {
          const state = picked ? (o === id ? 'ok' : o === picked ? 'no' : '') : ''
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={picked === o}
              className={`reply ${state}`}
              disabled={!!picked && o !== picked && o !== id}
              onClick={() => choose(o)}
            >
              {VOCAB[o].ja}
              {state === 'ok' ? ' ✓' : state === 'no' ? ' ↺' : ''}
            </button>
          )
        })}
      </div>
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
