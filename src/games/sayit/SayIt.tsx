import { useMemo, useRef, useState } from 'react'
import type { SayItContent } from '../../content/types'
import { play as playEffect } from '../../audio'
import GameShell from '../shell/GameShell'
import Results from '../shell/Results'
import { keepMissed } from '../shared/practice'
import { useActiveTimer } from '../shell/useActiveTimer'
import { bestMatch, type MatchResult } from './match'
import { leavesFor, type GameMistake, type GameResultEvent } from '../shared/score'
import {
  listen,
  speak,
  speechSupported,
  ttsSupported,
  stopSpeaking,
  abortListening,
  stopListening,
  type ListenError,
} from '../../speech'
import { useNames } from '../../lib/names'
import {
  Plant,
  IconKeyboard,
  IconMic,
  IconSlow,
  IconSpeaker,
  IconCheck,
  IconArrowRight,
} from '../../ui/icons'

type Mode = 'speech' | 'typed' | 'self'
const SELF = { good: 80, ok: 60, hard: 40 } as const
const PREF = 'cb-mic-pref'
const ERR_JA: Partial<Record<ListenError, string>> = {
  'no-speech': '聞こえなかったよ。もう少し大きな声で、スマホに近づいてね。',
  network: 'ネットにつながってないみたい。書いて答えてみてね。',
  'not-allowed':
    'マイクが使えないよ。ブラウザの設定でマイクを許可してね。書いて答えることもできるよ。',
  'no-mic': 'マイクが見つからないよ。書いて答えてね。',
  other: 'うまく聞き取れなかったよ。もう一回やってみてね。',
}
const WORD_GLYPH = { match: '✓', near: '△', miss: '○' } as const

interface Props {
  content: SayItContent
  onDone: (e: GameResultEvent) => void
  onExit: () => void
  /** Called once per finished attempt, as soon as its score shows, so closing the app cannot lose it. */
  onAttempt?: (e: GameResultEvent) => void
  /** Practice-mistakes replay: unscored, emits no event. */
  practice?: boolean
}

export default function SayIt({ content, onDone, onExit, onAttempt, practice }: Props) {
  const { fill, names } = useNames()
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [key, setKey] = useState(0) // bump to restart
  const [mode, setMode] = useState<Mode>(() =>
    speechSupported && navigator.onLine ? 'speech' : 'typed',
  )
  const [askMic, setAskMic] = useState(() => speechSupported && !localStorage.getItem(PREF))
  const [busy, setBusy] = useState<'idle' | 'listening' | 'thinking'>('idle')
  const [interim, setInterim] = useState('')
  const [typed, setTyped] = useState('')
  const [msg, setMsg] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [last, setLast] = useState<(MatchResult & { heard: string }) | null>(null)
  const [best, setBest] = useState<({ score: number; heard: string } | undefined)[]>([]) // no entry = skipped
  const [inputModes, setInputModes] = useState<Set<Mode>>(new Set())
  const [hints, setHints] = useState(0)
  const [done, setDone] = useState<GameResultEvent | null>(null)
  const nulls = useRef(0)
  const turn = useRef(0) // bumped on leaving an item, so a late recognition is ignored
  const [elapsed, resetTimer] = useActiveTimer(paused || !!done)
  const [replay, setReplay] = useState<SayItContent | null>(null)

  const items = content.items
  const item = items[idx]
  const targets = useMemo(
    () => [item?.text, ...(item?.accept ?? [])].filter(Boolean) as string[],
    [item],
  )
  const shown = item ? fill(item.text) : ''
  const finishedItem = !!best[idx]

  const stopAudio = () => {
    turn.current += 1
    abortListening()
    stopSpeaking()
    setBusy('idle')
    setInterim('')
  }

  const restart = () => {
    resetTimer()
    stopAudio()
    setIdx(0)
    setBest([])
    setAttempts(0)
    setLast(null)
    setMsg('')
    setTyped('')
    setHints(0)
    nulls.current = 0
    setInputModes(new Set())
    setDone(null)
    setPaused(false)
    setKey((k) => k + 1)
  }

  const play = (rate: number) => void speak(fill(item.text), rate)

  const submit = (heards: string[], via: Mode) => {
    const r = bestMatch(targets, heards)
    if (!r) {
      nulls.current += 1
      setMsg(
        nulls.current >= 3
          ? '何回か聞こえなかったね。書いて答えるか、自分で評価もできるよ。'
          : via === 'typed'
            ? '英語の単語で書いてね。'
            : ERR_JA['no-speech']!,
      )
      return
    }
    nulls.current = 0
    if (r.score >= 70) playEffect(r.score >= 90 ? 'three' : 'two')
    else if (r.score < 40) playEffect('tap')
    setInputModes((s) => new Set(s).add(via))
    setLast(r)
    setAttempts((a) => a + 1)
    setMsg(/[぀-ヿ一-鿿]/.test(heards[0]) ? '英語で話してみてね。' : '')
    setBest((b) => {
      const n = [...b]
      const prev = n[idx]
      if (!prev || r.score > prev.score) n[idx] = { score: r.score, heard: r.heard }
      return n
    })
  }

  const startMic = async () => {
    if (busy === 'listening') return stopListening()
    if (busy !== 'idle') return
    localStorage.setItem(PREF, 'granted-once')
    setAskMic(false)
    setMsg('')
    setInterim('')
    setBusy('listening')
    const mine = turn.current
    try {
      const alts = await listen((t) => mine === turn.current && setInterim(t))
      if (mine !== turn.current) return
      setBusy('thinking')
      submit(alts, 'speech')
    } catch (e) {
      if (mine !== turn.current) return
      const code = (e as Error).message as ListenError
      if (code === 'aborted') return
      if (code === 'not-allowed' || code === 'no-mic' || code === 'network') setMode('typed')
      if (code === 'not-allowed') localStorage.setItem(PREF, 'denied')
      setMsg(ERR_JA[code] ?? ERR_JA.other!)
      if (code === 'no-speech') nulls.current += 1
    } finally {
      if (mine === turn.current) {
        setBusy('idle')
        setInterim('')
      }
    }
  }

  const selfRate = (kind: keyof typeof SELF) => {
    setInputModes((s) => new Set(s).add('self'))
    setLast(null)
    setAttempts((a) => a + 1)
    setBest((b) => {
      const n = [...b]
      n[idx] = { score: Math.max(n[idx]?.score ?? 0, SELF[kind]), heard: '' }
      return n
    })
  }

  const next = () => {
    stopAudio()
    if (idx + 1 < items.length) {
      setIdx(idx + 1)
      setAttempts(0)
      setLast(null)
      setMsg('')
      setTyped('')
      nulls.current = 0
      return
    }
    const mistakes: GameMistake[] = items.flatMap((it, i): GameMistake[] => {
      const b = best[i]
      if (!b) return [{ itemId: it.id, kind: 'skipped', expected: it.text, vocabIds: it.vocabIds }]
      return b.score < 70
        ? [
            {
              itemId: it.id,
              kind: 'mispronounced',
              expected: it.text,
              given: b.heard,
              vocabIds: it.vocabIds,
            },
          ]
        : []
    })
    const score = Math.round(
      items.reduce((s, _it, i) => s + (best[i]?.score ?? 0), 0) / items.length,
    )
    // Everything skipped: no input mode to report.
    const m = inputModes.size > 1 ? 'mixed' : [...inputModes][0]
    const result: GameResultEvent = {
      gameId: 'say-it',
      lessonId: content.lessonId,
      score,
      leaves: leavesFor(score),
      durationMs: elapsed(),
      mistakes,
      meta: {
        inputMode: m === 'self' ? 'self-rated' : m,
        hintsUsed: hints,
      },
    }
    setDone(result)
    if (!practice) onAttempt?.(result)
  }

  if (replay)
    return <SayIt content={replay} practice onDone={() => setReplay(null)} onExit={onExit} />

  if (done)
    return (
      <div className="game">
        <Results
          score={done.score}
          mistakes={done.mistakes}
          companionName={names.companion}
          onContinue={() => onDone(done)}
          onRetry={restart}
          onPractice={
            practice
              ? undefined
              : () => setReplay({ ...content, items: keepMissed(content.items, done.mistakes) })
          }
          explain={() => '声に出してもう一度言ってみよう。'}
        />
      </div>
    )

  const stars = items.slice(0, idx + (finishedItem ? 1 : 0)).map((_it, i) => {
    const b = best[i]
    return !b ? 0 : b.score >= 90 ? 3 : b.score >= 70 ? 2 : 1
  })
  const mood =
    busy === 'listening'
      ? 'listening'
      : busy === 'thinking'
        ? 'thinking'
        : last
          ? last.score >= 70
            ? 'happy'
            : 'try-again'
          : 'idle'
  const canRetry = attempts > 0 && (best[idx]?.score ?? 0) < 100 && attempts < 3
  const stage =
    !last && !finishedItem
      ? 0
      : (best[idx]?.score ?? 0) >= 90
        ? 3
        : (best[idx]?.score ?? 0) >= 70
          ? 2
          : (best[idx]?.score ?? 0) >= 40
            ? 1
            : 0

  return (
    <GameShell
      key={key}
      title="声に出して育てよう"
      total={items.length}
      index={idx}
      stars={stars}
      paused={paused}
      onPause={() => setPaused(true)}
      onResume={() => setPaused(false)}
      onRestart={restart}
      onExit={onExit}
      companionMood={mood}
      companionLine={msg || undefined}
      onHint={() => {
        setHints((h) => h + 1)
        setMsg(item.tipJa ?? 'ゆっくり聞いてみよう。')
        play(0.7)
      }}
    >
      <div className="sayit">
        {askMic ? (
          <div className="card" role="group" aria-label="マイクについて">
            <p>
              {names.companion}
              があなたの声を聞いて植物を育てます。声は文字にするために使われ、アプリには保存されません。ChromeがGoogleの音声認識サービスに音声を送ることがあります。
            </p>
            <div className="actions">
              <button
                type="button"
                className="primary"
                onClick={() => {
                  setAskMic(false)
                  void startMic()
                }}
              >
                マイクを使う
              </button>
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  localStorage.setItem(PREF, 'declined')
                  setAskMic(false)
                  setMode('typed')
                }}
              >
                マイクなしで遊ぶ
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="context-ja">{item.contextJa}</p>
            <p className="phrase" lang="en" aria-label={shown}>
              {last
                ? last.words.map((w, i) => (
                    <span key={i} className={`w ${w.status}`}>
                      <span className="g" aria-hidden="true">
                        {WORD_GLYPH[w.status]}
                      </span>
                      {w.token}{' '}
                    </span>
                  ))
                : shown}
            </p>
            <p className="ja">{item.ja}</p>
            <div className="listen-row">
              <button
                type="button"
                className="chip"
                onClick={() => play(0.95)}
                disabled={!ttsSupported}
              >
                <IconSpeaker size={20} /> ふつう
              </button>
              <button
                type="button"
                className="chip"
                onClick={() => play(0.7)}
                disabled={!ttsSupported}
              >
                <IconSlow size={20} /> ゆっくり
              </button>
            </div>
            <div className="plant-pot">
              <Plant stage={stage as 0 | 1 | 2 | 3} size={88} />
            </div>
            {last && (
              <p className="heard" aria-live="polite">
                {mode === 'speech' ? '聞こえた英語' : 'あなたの英語'}:{' '}
                <span lang="en">{last.heard}</span>{' '}
                {last.words.filter((w) => w.status === 'match').length}/{last.words.length}
                語一致。スコア{last.score}。
                {last.words.some((w) => w.status !== 'match') && (
                  <>
                    ここを見直そう:{' '}
                    <b lang="en">
                      {last.words
                        .filter((w) => w.status !== 'match')
                        .map((w) => w.token)
                        .join(', ')}
                    </b>
                  </>
                )}
              </p>
            )}

            {!finishedItem || canRetry ? (
              <>
                {mode === 'speech' && (
                  <button
                    type="button"
                    className={`mic ${busy}`}
                    onClick={() => void startMic()}
                    aria-pressed={busy === 'listening'}
                    aria-label={
                      busy === 'listening' ? '録音中。タップで停止' : '話す（タップで録音開始）'
                    }
                    disabled={busy === 'thinking'}
                  >
                    <IconMic size={32} />
                  </button>
                )}
                {mode === 'speech' && busy === 'listening' && (
                  <p className="interim" lang="en">
                    聞いています… {interim}
                  </p>
                )}
                {mode === 'typed' && (
                  <form
                    className="typed"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (typed.trim()) {
                        submit([typed], 'typed')
                        setTyped('')
                      }
                    }}
                  >
                    <input
                      value={typed}
                      onChange={(e) => setTyped(e.target.value)}
                      lang="en"
                      autoCapitalize="off"
                      autoComplete="off"
                      spellCheck={false}
                      placeholder="英語で書いてね"
                      aria-label="英語で答えを書く"
                    />
                    <button type="submit" className="primary" disabled={!typed.trim()}>
                      送る
                    </button>
                  </form>
                )}
                {mode === 'self' && (
                  <div className="self" role="group" aria-label="自分で評価">
                    <p>声に出して言ってみて、どうだった？</p>
                    <button type="button" className="chip" onClick={() => selfRate('good')}>
                      言えた!
                    </button>
                    <button type="button" className="chip" onClick={() => selfRate('ok')}>
                      まあまあ
                    </button>
                    <button type="button" className="chip" onClick={() => selfRate('hard')}>
                      むずかしい
                    </button>
                  </div>
                )}
                <div className="mode-row">
                  {speechSupported && mode !== 'speech' && (
                    <button type="button" className="link" onClick={() => setMode('speech')}>
                      <IconMic size={16} /> マイクを試す
                    </button>
                  )}
                  {mode !== 'typed' && (
                    <button type="button" className="link" onClick={() => setMode('typed')}>
                      <IconKeyboard size={16} /> 書いて答える
                    </button>
                  )}
                  {mode !== 'self' && (
                    <button type="button" className="link" onClick={() => setMode('self')}>
                      <IconCheck size={16} /> 聞いて自分で評価
                    </button>
                  )}
                  {!finishedItem && (
                    <button type="button" className="link" onClick={next}>
                      <IconArrowRight size={16} /> 今回はとばす
                    </button>
                  )}
                </div>
              </>
            ) : null}

            {finishedItem && (
              <div className="actions">
                {canRetry && (
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => {
                      setLast(null)
                      setMsg('')
                    }}
                  >
                    もう一回
                  </button>
                )}
                <button type="button" className="primary" onClick={next} autoFocus>
                  {idx + 1 < items.length ? 'つぎへ' : 'けっかを見る'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </GameShell>
  )
}
