import type { Tier } from '../lib/achievements'

const RIM: Record<Tier, [string, string]> = {
  bronze: ['#b87333', '#f1d2b0'],
  silver: ['#8d99a3', '#e8edf1'],
  gold: ['#c99a1b', '#fbe9a6'],
}

export function Medal({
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
