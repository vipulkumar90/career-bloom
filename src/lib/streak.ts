// progression.md section 4: weekly-goal streak with rest leaves. Pure; derived from activity timestamps.
import { studyDay, studyWeek } from './xp'

export interface StreakSummary {
  streakWeeks: number
  bestStreak: number
  restLeaves: number
  /** ISO time (end of that week) when a rest leaf was first used automatically. */
  firstRestUsedAt?: string
}

const WEEK_MS = 7 * 86_400_000

/** `activityTimes`: ISO timestamps of every activity (lesson round, watering of 5+ cards). Only closed weeks count. */
export function computeStreak(activityTimes: string[], goal: number, now: number): StreakSummary {
  const perWeek = new Map<number, Set<number>>()
  for (const at of activityTimes) {
    const t = Date.parse(at)
    const w = studyWeek(t)
    if (!perWeek.has(w)) perWeek.set(w, new Set())
    perWeek.get(w)!.add(studyDay(t))
  }
  const out: StreakSummary = { streakWeeks: 0, bestStreak: 0, restLeaves: 1 }
  if (perWeek.size === 0) return out
  const thisWeek = studyWeek(now)
  let run = 0 // consecutive goal weeks (for earning rest leaves)
  for (let w = Math.min(...perWeek.keys()); w < thisWeek; w += 7) {
    if ((perWeek.get(w)?.size ?? 0) >= goal) {
      out.streakWeeks++
      run++
      if (run % 2 === 0) out.restLeaves = Math.min(2, out.restLeaves + 1)
    } else if (out.restLeaves > 0 && out.streakWeeks > 0) {
      out.restLeaves-- // a rest leaf keeps the count but it does not grow
      run = 0
      out.firstRestUsedAt ??= new Date(studyDay0(w + 7)).toISOString()
    } else {
      out.streakWeeks = 0
      run = 0
    }
    out.bestStreak = Math.max(out.bestStreak, out.streakWeeks)
  }
  return out
}

// Start (ms) of a study day number, in UTC terms: day d begins at d*86400000 - 9h + 4h.
const studyDay0 = (d: number) => d * 86_400_000 - 9 * 3_600_000 + 4 * 3_600_000
export const WEEK = WEEK_MS
