import type { DialogueLine } from '../content/types'
import { useNames } from '../lib/names'
import { speak, ttsSupported } from '../speech'
import { IconSpeaker } from './icons'

export function Dialogue({ lines }: { lines: DialogueLine[] }) {
  const { fill, names } = useNames()
  const who = (w: DialogueLine['who']) =>
    ({
      rowan: 'ローワン',
      companion: names.companion,
      player: names.player,
      client: 'お客さん',
      narrator: '',
    })[w]
  return (
    <ol className="dialogue">
      {lines.map((l, i) => (
        <li key={i} className={`line ${l.who}`}>
          {(l.name ?? who(l.who)) && <span className="who">{l.name ?? who(l.who)}</span>}
          <span className="en" lang="en">
            {fill(l.en)}
          </span>
          {l.ja && <span className="ja">{fill(l.ja)}</span>}
          {ttsSupported && l.who !== 'narrator' && (
            <button
              type="button"
              className="icon-btn"
              aria-label="英語を聞く"
              onClick={() => void speak(fill(l.en))}
            >
              <IconSpeaker size={18} />
            </button>
          )}
        </li>
      ))}
    </ol>
  )
}
