import { useEffect } from 'react'
import { play } from '../../audio'
import { Leaf, Plant, IconRetry, IconArrowRight } from '../../ui/icons'
import { leavesFor, type GameMistake } from '../shared/score'
import { showGiven } from '../shared/practice'
import { speak } from '../../speech'

interface Props {
  score: number
  mistakes: GameMistake[]
  companionName: string
  onContinue: () => void
  onRetry: () => void
  onPractice?: () => void
  explain?: (m: GameMistake) => string
  extra?: React.ReactNode
}

const LINE: [number, string, string][] = [
  [90, 'You helped the garden grow!', '庭がすくすく育ったね！'],
  [70, 'Nice work. The leaves are growing.', 'いい感じ。葉っぱが育ってるよ。'],
  [0, 'Good start. Every try helps a seed.', 'いいスタート。一回ごとに種は育つよ。'],
]

export default function Results({
  score,
  mistakes,
  companionName,
  onContinue,
  onRetry,
  onPractice,
  explain,
  extra,
}: Props) {
  const leaves = leavesFor(score)
  useEffect(() => {
    const timers = Array.from({ length: leaves }, (_, i) =>
      window.setTimeout(() => play('leaf'), 300 + i * 280),
    )
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [leaves])
  const [, en, ja] = LINE.find(([min]) => score >= min)!
  return (
    <section className="results" aria-label="けっか">
      <Plant stage={leaves} size={132} />
      <p className="score">
        <b>{score}</b>
        <span> / 100</span>
      </p>
      <p className="leaves" role="img" aria-label={`葉っぱ ${leaves}枚`}>
        {[1, 2, 3].map((n) => (
          <Leaf key={n} filled={n <= leaves} size={34} />
        ))}
      </p>
      <p className="results-line">
        <span lang="en">{en}</span>
        <br />
        <span className="ja">{ja}</span>
      </p>
      <p className="results-by">— {companionName}</p>

      {extra}
      {mistakes.length > 0 && (
        <details className="lookback">
          <summary>振り返り（{mistakes.length}）</summary>
          <ul>
            {mistakes.map((m) => (
              <li key={m.itemId + m.kind}>
                <span lang="en" className="expected">
                  {m.expected}
                </span>
                {showGiven(m) && (
                  <span lang="en" className="given">
                    {m.given}
                  </span>
                )}
                {explain && <span className="why">{explain(m)}</span>}
                {m.expected && m.kind !== 'mismatch' && (
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`${m.expected} を聞く`}
                    onClick={() => void speak(m.expected!)}
                  >
                    ▶
                  </button>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="actions">
        <button type="button" className="primary" onClick={onContinue} autoFocus>
          つぎへ <IconArrowRight size={20} />
        </button>
        {onPractice && mistakes.length > 0 && (
          <button type="button" className="secondary" onClick={onPractice}>
            まちがいを練習
          </button>
        )}
        <button type="button" className="secondary" onClick={onRetry}>
          <IconRetry size={20} /> もう一度
        </button>
      </div>
    </section>
  )
}
