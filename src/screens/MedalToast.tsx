import { useEffect, useMemo, useState } from 'react'
import { ACHIEVEMENTS, evaluate } from '../lib/achievements'
import { useProgress } from '../store/progress'
import { useProfile } from '../store/profile'
import { useVocab } from '../store/vocab'
import { useSeen } from '../store/seen'
import { Medal } from '../ui/Medal'

/** After a lesson (never mid-question): one card per new medal, queued. */
export default function MedalToast() {
  const log = useProgress((s) => s.log)
  const companion = useProfile((p) => p.companionName)
  const weeklyGoal = useProfile((p) => p.weeklyGoal)
  const cards = useVocab((v) => v.cards)
  const sessions = useVocab((v) => v.sessions)
  const { seen, baselined, markSeen, baseline } = useSeen()
  const [hydrated, setHydrated] = useState(
    useSeen.persist.hasHydrated() && useProgress.persist.hasHydrated(),
  )
  useEffect(() => {
    const check = () =>
      setHydrated(useSeen.persist.hasHydrated() && useProgress.persist.hasHydrated())
    const a = useSeen.persist.onFinishHydration(check)
    const b = useProgress.persist.onFinishHydration(check)
    return () => {
      a()
      b()
    }
  }, [])
  const [now] = useState(() => Date.now())
  const earned = useMemo(() => {
    const st = evaluate({ log, companionName: companion, weeklyGoal, now, cards, sessions })
    return ACHIEVEMENTS.filter((a) => st[a.id].earned)
  }, [log, companion, weeklyGoal, now, cards, sessions])

  useEffect(() => {
    if (hydrated && !baselined) baseline(earned.map((a) => a.id)) // existing medals on this device are not "new"
  }, [hydrated, baselined, earned, baseline])

  if (!hydrated || !baselined) return null
  const fresh = earned.filter((a) => !seen.includes(a.id))
  const a = fresh[0]
  if (!a) return null
  return (
    <div className="sheet-backdrop toast-backdrop">
      <div
        className="sheet medal-toast"
        role="alertdialog"
        aria-modal="true"
        aria-label={`新しいメダル: ${a.ja}`}
      >
        <Medal tier={a.tier} size={110} />
        <h2>{a.ja}</h2>
        <p lang="en" className="en">
          {a.en}
        </p>
        <p>{a.desc}</p>
        <p className="line">{companion}: やったね！</p>
        <button type="button" className="primary" onClick={() => markSeen([a.id])} autoFocus>
          {fresh.length > 1 ? `つぎへ（あと${fresh.length - 1}つ）` : 'とじる'}
        </button>
      </div>
    </div>
  )
}
