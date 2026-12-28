import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { idbStorage } from '../lib/idb'
import { enqueue } from '../sync/outbox'
import { chapterOf, LESSONS } from '../content/lessons'
import type { Chapter } from '../content/types'
import { roundVocabIds } from '../content'
import { useVocab } from './vocab'
import type { GameResultEvent } from '../games/shared/score'

export interface RoundBest {
  lessonId: string
  roundIndex: number
  gameId: GameResultEvent['gameId']
  bestLeaves: number
  bestScore: number
  bestSpeechScore: number | null
  firstTryClean: boolean
  plays: number
  firstCompletedAt: string
  lastPlayedAt: string
}
export interface LoggedResult extends GameResultEvent {
  id: string
  roundIndex: number
  at: string
}

type State = {
  rounds: Record<string, RoundBest> // key `${lessonId}#${roundIndex}`
  log: LoggedResult[] // append-only; D4 derives XP, mastery and achievements from it
  record: (e: GameResultEvent, roundIndex: number) => void
  adoptRemote: (rows: RoundBest[]) => void
  adoptLog: (rows: LoggedResult[]) => void
}

const key = (lessonId: string, i: number) => `${lessonId}#${i}`

/** Merge a new result into the stored best: scores only go up (merge = max), first_try_clean is set once. */
export function mergeRound(
  prev: RoundBest | undefined,
  e: GameResultEvent,
  roundIndex: number,
  now: string,
): RoundBest {
  const speech = e.gameId === 'say-it' && e.meta?.inputMode === 'speech' ? e.score : null
  if (!prev)
    return {
      lessonId: e.lessonId,
      roundIndex,
      gameId: e.gameId,
      bestLeaves: e.leaves,
      bestScore: e.score,
      bestSpeechScore: speech,
      firstTryClean: e.mistakes.length === 0,
      plays: 1,
      firstCompletedAt: now,
      lastPlayedAt: now,
    }
  return {
    ...prev,
    bestLeaves: Math.max(prev.bestLeaves, e.leaves),
    bestScore: Math.max(prev.bestScore, e.score),
    bestSpeechScore:
      speech === null ? prev.bestSpeechScore : Math.max(prev.bestSpeechScore ?? 0, speech),
    plays: prev.plays + 1,
    lastPlayedAt: now,
  }
}

/** Combine two bests of the same round (this device and the server): the better value wins. */
const mergeBest = (p: RoundBest | undefined, r: RoundBest): RoundBest =>
  !p
    ? r
    : {
        ...p,
        bestLeaves: Math.max(p.bestLeaves, r.bestLeaves),
        bestScore: Math.max(p.bestScore, r.bestScore),
        bestSpeechScore:
          p.bestSpeechScore === null
            ? r.bestSpeechScore
            : Math.max(p.bestSpeechScore, r.bestSpeechScore ?? 0),
        plays: Math.max(p.plays, r.plays),
        firstTryClean: p.firstTryClean || r.firstTryClean,
      }

const toRow = (r: RoundBest) => ({
  lesson_id: r.lessonId,
  round_index: r.roundIndex,
  game_id: r.gameId,
  best_leaves: r.bestLeaves,
  best_score: r.bestScore,
  best_speech_score: r.bestSpeechScore,
  first_try_clean: r.firstTryClean,
  plays: r.plays,
  first_completed_at: r.firstCompletedAt,
  last_played_at: r.lastPlayedAt,
})

export const logToRow = (r: LoggedResult) => ({
  id: r.id,
  lesson_id: r.lessonId,
  round_index: r.roundIndex,
  game_id: r.gameId,
  score: r.score,
  leaves: r.leaves,
  duration_ms: Math.round(r.durationMs),
  mistakes: r.mistakes,
  meta: r.meta ?? null,
  played_at: r.at,
})

export const useProgress = create<State>()(
  persist(
    (set, get) => ({
      rounds: {},
      log: [],
      record: (e, roundIndex) => {
        const now = new Date().toISOString()
        const k = key(e.lessonId, roundIndex)
        const merged = mergeRound(get().rounds[k], e, roundIndex, now)
        const entry: LoggedResult = { ...e, id: crypto.randomUUID(), roundIndex, at: now }
        set((s) => ({
          rounds: { ...s.rounds, [k]: merged },
          log: [...s.log, entry],
        }))
        void enqueue({ table: 'game_results', row: logToRow(entry) })
        void enqueue({ table: 'progress', row: toRow(merged) })
        useVocab.getState().fromRound(e, roundVocabIds(e.lessonId, roundIndex), now)
      },
      adoptLog: (rows) =>
        set((s) => {
          const have = new Set(s.log.map((l) => l.id))
          const add = rows.filter((r) => !have.has(r.id))
          if (!add.length) return s
          const log = [...s.log, ...add].sort((a, b) => a.at.localeCompare(b.at))
          // The log alone must be enough to unlock lessons on a new device.
          const fromLog: Record<string, RoundBest> = {}
          for (const l of log) {
            const k = key(l.lessonId, l.roundIndex)
            fromLog[k] = mergeRound(fromLog[k], l, l.roundIndex, l.at)
          }
          const rounds = { ...s.rounds }
          for (const [k, r] of Object.entries(fromLog)) rounds[k] = mergeBest(rounds[k], r)
          return { log, rounds }
        }),
      adoptRemote: (rows) =>
        set((s) => {
          const next = { ...s.rounds }
          for (const r of rows) {
            const k = key(r.lessonId, r.roundIndex)
            next[k] = mergeBest(next[k], r)
          }
          return { rounds: next }
        }),
    }),
    { name: 'progress', storage: createJSONStorage(() => idbStorage) },
  ),
)

/** A lesson is complete when every round of it has a stored result. */
export function isLessonComplete(rounds: Record<string, RoundBest>, lessonId: string): boolean {
  const meta = LESSONS.find((l) => l.id === lessonId)
  return !!meta && meta.games.every((_g, i) => !!rounds[key(lessonId, i)])
}

/** Index in LESSONS of the first incomplete lesson (current), or LESSONS.length when all are done. */
export function currentLessonIndex(rounds: Record<string, RoundBest>): number {
  const i = LESSONS.findIndex((l) => !isLessonComplete(rounds, l.id))
  return i === -1 ? LESSONS.length : i
}

/** The chapter being played: that of the current lesson, or the last chapter when all are done. */
export function currentChapter(rounds: Record<string, RoundBest>): Chapter {
  const i = Math.min(currentLessonIndex(rounds), LESSONS.length - 1)
  return chapterOf(LESSONS[i].id)!
}
