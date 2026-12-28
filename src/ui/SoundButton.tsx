import { useSound } from '../audio'
import { useT } from '../i18n'

/** Mutes or unmutes all music and effects. The English voice is not affected. */
export function SoundButton({ className = '' }: { className?: string }) {
  const t = useT()
  const { muted, set } = useSound()
  return (
    <button
      type="button"
      className={`icon-btn sound-btn ${className}`}
      aria-label={t(muted ? 'sound.unmute' : 'sound.mute')}
      onClick={() => set({ muted: !muted })}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 17.5V6l10-2v11.5" />
        <circle cx="6.5" cy="17.5" r="2.5" />
        <circle cx="16.5" cy="15.5" r="2.5" />
        {muted && <path d="M3 3l18 18" />}
      </svg>
    </button>
  )
}
