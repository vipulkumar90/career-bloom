import { useEffect, useMemo, useRef, useState } from 'react'
import { ACHIEVEMENTS, evaluate } from '../lib/achievements'
import { useProgress } from '../store/progress'
import { useProfile } from '../store/profile'
import { useVocab } from '../store/vocab'
import { useSeen } from '../store/seen'
import { supabaseConfigured } from '../supabase'
import { usePulled } from '../sync/pulled'
import { Medal } from '../ui/Medal'

/** After a lesson (never mid-question): one card per new medal, queued. */
export default function MedalToast() {
  const log = useProgress((s) => s.log)
  const companion = useProfile((p) => p.companionName)
  const weeklyGoal = useProfile((p) => p.weeklyGoal)
  const cards = useVocab((v) => v.cards)
  const sessions = useVocab((v) => v.sessions)
  // Before the server's data is in, old medals would look new.
  const pulled = usePulled((p) => p.uid !== null) || !supabaseConfigured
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
    if (hydrated && pulled && !baselined) baseline(earned.map((a) => a.id)) // existing medals on this device are not "new"
  }, [hydrated, pulled, baselined, earned, baseline])

  if (!hydrated || !baselined) return null
  const fresh = earned.filter((a) => !seen.includes(a.id))
  const a = fresh[0]
  if (!a) return null
  return (
    <div className="sheet-backdrop toast-backdrop">
      <ToastCard
        key={a.id}
        a={a}
        companion={companion}
        remaining={fresh.length - 1}
        onClose={() => markSeen([a.id])}
      />
    </div>
  )
}

type Ach = (typeof ACHIEVEMENTS)[number]

/** Modal card: takes focus on open, traps Tab, Escape dismisses, focus returns on close. */
function ToastCard({
  a,
  companion,
  remaining,
  onClose,
}: {
  a: Ach
  companion: string
  remaining: number
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const prev = useRef<Element | null>(null)
  useEffect(() => {
    prev.current ??= document.activeElement
    ref.current?.querySelector<HTMLElement>('button')?.focus()
  }, [])
  // Restore focus only when the whole queue closes (the card is keyed per medal).
  useEffect(
    () => () => {
      const el = prev.current
      queueMicrotask(() => {
        if (!document.querySelector('.medal-toast') && el instanceof HTMLElement && el.isConnected)
          el.focus()
      })
    },
    [],
  )
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      const items = ref.current?.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (!items || items.length === 0) return e.preventDefault()
      const first = items[0]
      const last = items[items.length - 1]
      const cur = document.activeElement
      if (e.shiftKey && (cur === first || cur === ref.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && cur === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }
  return (
    <div
      ref={ref}
      tabIndex={-1}
      onKeyDown={onKeyDown}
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
      <button type="button" className="primary" onClick={onClose} autoFocus>
        {remaining > 0 ? `つぎへ（あと${remaining}つ）` : 'とじる'}
      </button>
    </div>
  )
}
