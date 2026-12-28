import { Link, useNavigate, useParams } from 'react-router-dom'
import { episodeChapter, getBonus } from '../content/bonus'
import { lessonMeta } from '../content'
import { useNames } from '../lib/names'
import { currentChapter, isLessonComplete, useProgress } from '../store/progress'
import { Dialogue } from '../ui/Dialogue'

export default function Episode() {
  const { id } = useParams()
  const nav = useNavigate()
  const rounds = useProgress((s) => s.rounds)
  const { fill } = useNames()
  const ep = id ? getBonus(id) : undefined
  const back = (
    <div className="actions">
      <button type="button" onClick={() => nav(-1)}>
        もどる
      </button>
    </div>
  )

  // The sealed page names a lesson, so episodes of a chapter not reached yet stay unknown.
  if (!ep || episodeChapter(ep.id) > currentChapter(rounds).n)
    return (
      <main className="lesson-page">
        <h1>エピソードが見つからないよ</h1>
        <p>
          <Link to="/medals">メダルにもどる</Link>
        </p>
      </main>
    )

  if (!isLessonComplete(rounds, ep.availableAfter)) {
    const rung = lessonMeta(ep.availableAfter)
    return (
      <main className="lesson-page episode sealed">
        <p className="sub">ボーナスエピソード</p>
        <h1>ふうのされた手紙</h1>
        <p>
          この手紙は、{rung ? `「${rung.titleJa}」` : 'あるレッスン'}
          をクリアすると開くよ。
        </p>
        {back}
      </main>
    )
  }

  return (
    <main className="lesson-page episode">
      <p className="sub">ボーナスエピソード</p>
      <h1 lang="en">{fill(ep.title)}</h1>
      <p className="rank-ja">{fill(ep.titleJa)}</p>
      <Dialogue lines={ep.lines} />
      {back}
    </main>
  )
}
