import type { ReactNode } from 'react'

// One stroke style (1.8px round) for every icon. Decorative by default: pass a label to expose one.
function Svg({
  children,
  label,
  size = 24,
}: {
  children: ReactNode
  label?: string
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </svg>
  )
}
type P = { label?: string; size?: number }
export const IconSpeaker = (p: P) => (
  <Svg {...p}>
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" />
    <path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" />
  </Svg>
)
export const IconSlow = (p: P) => (
  <Svg {...p}>
    <path d="M5 15c0-3.5 3-6 7-6s7 2.5 7 6v2H5v-2z" />
    <path d="M9 9V7m6 2V7M3 19h18" />
  </Svg>
)
export const IconMic = (p: P) => (
  <Svg {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3" />
  </Svg>
)
export const IconKeyboard = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="6" width="18" height="12" rx="2.5" />
    <path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10" />
  </Svg>
)
export const IconPause = (p: P) => (
  <Svg {...p}>
    <path d="M9 6v12M15 6v12" />
  </Svg>
)
export const IconRetry = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 12a7.5 7.5 0 107.5-7.5H8M8 2.5L5.5 5 8 7.5" />
  </Svg>
)
export const IconCheck = (p: P) => (
  <Svg {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
)
export const IconClose = (p: P) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)
export const IconHint = (p: P) => (
  <Svg {...p}>
    <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" />
  </Svg>
)
export const IconArrowRight = (p: P) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
)

/** The reward leaf. `filled` leaves are earned; empty ones are drawn as an outline. */
export function Leaf({ filled = true, size = 28 }: { filled?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"
        fill={filled ? '#6cbf4a' : 'none'}
        stroke={filled ? '#2f7d3a' : '#8aa383'}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeDasharray={filled ? undefined : '2.5 2.5'}
      />
      <path
        d="M5 19c4-5 7-8 11-11"
        stroke={filled ? '#2f7d3a' : '#8aa383'}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** A plant in four stages (0 seed, 1 sprout, 2 leafy, 3 flower), authored in one stroke style. */
export function Plant({ stage, size = 96 }: { stage: 0 | 1 | 2 | 3; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M26 66h44l-5 22H31z"
        fill="#c98a5b"
        stroke="#8a5a34"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="22"
        y="60"
        width="52"
        height="9"
        rx="3"
        fill="#d89b6a"
        stroke="#8a5a34"
        strokeWidth="2"
      />
      {stage === 0 && <ellipse cx="48" cy="57" rx="6" ry="4" fill="#8a6a3a" />}
      {stage >= 1 && <path d="M48 60V38" stroke="#2f7d3a" strokeWidth="3" strokeLinecap="round" />}
      {stage >= 1 && (
        <path
          d="M48 44c-9 0-14-5-14-12 8 0 14 4 14 12z"
          fill="#6cbf4a"
          stroke="#2f7d3a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {stage >= 2 && (
        <path
          d="M48 36c9 0 14-5 14-12-8 0-14 4-14 12z"
          fill="#7fd05a"
          stroke="#2f7d3a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {stage >= 2 && (
        <path
          d="M48 52c-8 0-12-4-12-10 7 0 12 3 12 10z"
          fill="#6cbf4a"
          stroke="#2f7d3a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {stage >= 3 && (
        <g>
          <circle cx="48" cy="26" r="5" fill="#f8c21f" stroke="#b8860b" strokeWidth="1.6" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="48"
              cy="15"
              rx="4.5"
              ry="7"
              fill="#fff"
              stroke="#c9d6b8"
              strokeWidth="1.4"
              transform={`rotate(${a} 48 26)`}
            />
          ))}
        </g>
      )}
    </svg>
  )
}
