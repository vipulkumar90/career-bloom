import { useEffect, useRef, type ReactNode } from 'react'
import { IconPause, IconHint } from '../../ui/icons'
import { SoundButton } from '../../ui/SoundButton'
import sproutImg from '../../assets/plates/sprout.webp'
import { stopSpeaking, abortListening } from '../../speech'

export interface GameShellProps {
  title: string
  total: number
  index: number // 0-based current item
  stars: (0 | 1 | 2 | 3)[] // per finished item: size of the sprout
  paused: boolean
  onPause: () => void
  onResume: () => void
  onRestart: () => void
  onExit: () => void
  companionMood?: 'idle' | 'listening' | 'thinking' | 'happy' | 'try-again'
  companionLine?: string
  onHint?: () => void
  children: ReactNode
}

const MOOD_JA: Record<string, string> = {
  idle: '待ってるよ',
  listening: '聞いてるよ',
  thinking: '考え中',
  happy: 'やったね',
  'try-again': 'もう一回やってみよう',
}

export default function GameShell(p: GameShellProps) {
  const resumeRef = useRef<HTMLButtonElement>(null)

  // Pause on Escape and when the page is hidden (call, app switch); silence audio while paused.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) =>
      e.key === 'Escape' && (p.paused ? p.onResume() : p.onPause())
    const onVis = () => document.hidden && p.onPause()
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [p])
  useEffect(() => {
    if (p.paused) {
      stopSpeaking()
      abortListening()
      resumeRef.current?.focus()
    }
  }, [p.paused])

  return (
    <div className="game" data-paused={p.paused || undefined}>
      <header className="game-top">
        <button type="button" className="icon-btn" onClick={p.onPause} aria-label="一時停止">
          <IconPause />
        </button>
        <ol className="seeds" aria-label={`進行状況: ${p.total}問中${p.stars.length}問完了`}>
          {Array.from({ length: p.total }, (_, i) => (
            <li
              key={i}
              className={`seed ${i < p.stars.length ? 'done s' + p.stars[i] : i === p.index ? 'now' : ''}`}
              aria-hidden="true"
            />
          ))}
        </ol>
        <span className="counter" aria-hidden="true">
          {Math.min(p.index + 1, p.total)}/{p.total}
        </span>
      </header>
      <h1 className="game-title">{p.title}</h1>
      <div className="game-stage" inert={p.paused || undefined}>
        {p.children}
      </div>
      <footer className="companion" inert={p.paused || undefined}>
        <button
          type="button"
          className="companion-btn"
          onClick={p.onHint}
          disabled={!p.onHint}
          aria-label="ヒントをもらう"
        >
          <img src={sproutImg} alt="" className={`mood-${p.companionMood ?? 'idle'}`} />
          <span className="hint-badge">
            <IconHint size={16} />
          </span>
        </button>
        <p className="companion-line" role="status" aria-live="polite">
          {p.companionLine ?? MOOD_JA[p.companionMood ?? 'idle']}
        </p>
      </footer>

      {p.paused && (
        <div className="sheet-backdrop">
          <div className="sheet" role="dialog" aria-modal="true" aria-label="一時停止">
            <SoundButton className="sheet-sound" />
            <h2>一時停止中</h2>
            <button type="button" className="primary" ref={resumeRef} onClick={p.onResume}>
              つづける
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => window.confirm('最初からやり直す？') && p.onRestart()}
            >
              最初からやり直す
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() =>
                window.confirm('レッスンを出る？ 今のゲームの途中の結果は保存されないよ。') &&
                p.onExit()
              }
            >
              レッスンを出る
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
