import { useMemo, useRef, useState } from 'react'
import { useProgress } from '../store/progress'
import { useProfile } from '../store/profile'
import { useVocab } from '../store/vocab'
import {
  ACHIEVEMENTS,
  CATEGORIES,
  earnedDates,
  evaluate,
  type Achievement,
  type Tier,
} from '../lib/achievements'
import { computeXp } from '../lib/xp'
import { IconClose, Leaf } from '../ui/icons'
import './medals.css'

const TIER_JA: Record<Tier, string> = { bronze: '銅', silver: '銀', gold: '金' }
const RIM: Record<Tier, [string, string]> = {
  bronze: ['#b87333', '#f1d2b0'],
  silver: ['#8d99a3', '#e8edf1'],
  gold: ['#c99a1b', '#fbe9a6'],
}

function Medal({
  tier,
  locked,
  hidden,
  size = 56,
}: {
  tier: Tier
  locked?: boolean
  hidden?: boolean
  size?: number
}) {
  const [rim, face] = locked ? ['#a5aea4', '#e7ebe3'] : RIM[tier]
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <circle
        cx="28"
        cy="28"
        r="25"
        fill={face}
        stroke={rim}
        strokeWidth="5"
        strokeDasharray={tier === 'bronze' ? undefined : tier === 'silver' ? '6 3' : '1 0'}
      />
      {hidden && locked ? (
        <text x="28" y="36" textAnchor="middle" fontSize="24" fontWeight="800" fill="#7b867c">
          ?
        </text>
      ) : (
        <path
          d="M17 38C17 26 24 17 39 17c0 14-8 21-22 21z"
          fill={locked ? '#c3cac0' : '#4aa043'}
          stroke={locked ? '#9aa398' : '#2f7d3a'}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

export default function Medals() {
  const log = useProgress((s) => s.log)
  const cards = useVocab((v) => v.cards)
  const sessions = useVocab((v) => v.sessions)
  const companionName = useProfile((p) => p.companionName)
  const weeklyGoal = useProfile((p) => p.weeklyGoal)
  const [now] = useState(() => Date.now())
  const [open, setOpen] = useState<Achievement | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const ctx = useMemo(
    () => ({ log, companionName, weeklyGoal, now, cards, sessions }),
    [log, companionName, weeklyGoal, now, cards, sessions],
  )
  const status = useMemo(() => evaluate(ctx), [ctx])
  const dates = useMemo(() => earnedDates(ctx), [ctx])
  const xp = computeXp(log, sessions)
  const earned = ACHIEVEMENTS.filter((a) => status[a.id].earned).length
  const pct = xp.toNext ? Math.round((100 * xp.intoLevel) / xp.toNext) : 100
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })

  const close = () => {
    setOpen(null)
    opener.current?.focus()
  }

  return (
    <main className="medals">
      <h1>メダル</h1>
      <p className="medal-total">
        <b>{earned}</b> / {ACHIEVEMENTS.length}
      </p>
      <div className="lvl">
        <span>Lv {xp.level}</span>
        <div
          className="bar"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="次のレベルまで"
        >
          <i style={{ width: `${pct}%` }} />
        </div>
        <span className="xp">
          {xp.intoLevel}/{xp.toNext} XP
        </span>
      </div>

      {CATEGORIES.map((c) => {
        const items = ACHIEVEMENTS.filter((a) => a.category === c.id)
        if (!items.length) return null
        const sorted = [...items].sort((a, b) => {
          const ea = status[a.id].earned,
            eb = status[b.id].earned
          if (ea !== eb) return ea ? -1 : 1
          if (ea) return (dates[a.id] ?? '').localeCompare(dates[b.id] ?? '')
          const pa = status[a.id].progress,
            pb = status[b.id].progress
          return (pb ? pb.n / pb.of : 0) - (pa ? pa.n / pa.of : 0)
        })
        return (
          <section key={c.id} className="medal-sec" aria-labelledby={`sec-${c.id}`}>
            <h2 id={`sec-${c.id}`}>
              {c.ja}{' '}
              <span>
                {items.filter((a) => status[a.id].earned).length}/{items.length}
              </span>
            </h2>
            <ul>
              {sorted.map((a) => {
                const st = status[a.id]
                const hiddenLocked = a.hidden && !st.earned
                const label = hiddenLocked
                  ? `ひみつのメダル。ヒント: ${a.hint}`
                  : st.earned
                    ? `${a.ja}、${TIER_JA[a.tier]}メダル、${fmt(dates[a.id])}に獲得`
                    : st.progress
                      ? `${a.ja}、ロック中、${st.progress.of}のうち${st.progress.n}`
                      : `${a.ja}、ロック中`
                return (
                  <li key={a.id}>
                    <button
                      type="button"
                      className={`tile ${st.earned ? 'earned' : 'locked'}`}
                      aria-label={label}
                      onClick={(e) => {
                        opener.current = e.currentTarget
                        setOpen(a)
                      }}
                    >
                      <Medal tier={a.tier} locked={!st.earned} hidden={a.hidden} />
                      <span className="nm">{hiddenLocked ? '？？？' : a.ja}</span>
                      <span className="en" lang="en">
                        {hiddenLocked ? '' : a.en}
                      </span>
                      <span className="ds">{hiddenLocked ? a.hint : a.desc}</span>
                      {!st.earned && !hiddenLocked && st.progress && (
                        <span className="prog">
                          <i style={{ width: `${(100 * st.progress.n) / st.progress.of}%` }} />
                          <b>
                            {st.progress.n}/{st.progress.of}
                          </b>
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}

      {open && (
        <div className="sheet-backdrop" onClick={close}>
          <div
            className="sheet medal-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={open.ja}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === 'Escape' && close()}
          >
            <button
              type="button"
              className="icon-btn close"
              onClick={close}
              aria-label="閉じる"
              autoFocus
            >
              <IconClose size={20} />
            </button>
            <Medal
              tier={open.tier}
              locked={!status[open.id].earned}
              hidden={open.hidden}
              size={96}
            />
            <h2>{open.hidden && !status[open.id].earned ? '？？？' : open.ja}</h2>
            {!(open.hidden && !status[open.id].earned) && (
              <p lang="en" className="en">
                {open.en}
              </p>
            )}
            <p>{open.hidden && !status[open.id].earned ? open.hint : open.desc}</p>
            {!(open.hidden && !status[open.id].earned) && (
              <p className="cond">
                <Leaf size={18} filled={status[open.id].earned} /> {open.condition}（
                {TIER_JA[open.tier]}メダル）
              </p>
            )}
            {status[open.id].earned && <p className="when">獲得日: {fmt(dates[open.id])}</p>}
            <p className="reward">ごほうび: ストーリー（もうすぐ解放されるよ）</p>
          </div>
        </div>
      )}
    </main>
  )
}
