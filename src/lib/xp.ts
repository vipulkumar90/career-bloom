// progression.md sections 1, 2 and 4: XP, level and the weekly goal, derived from the local result log.
// Review XP (watering) is not built yet, so it is not counted here.
import type { LoggedResult } from '../store/progress'
import { LESSONS } from '../content/lessons'

const JST = 9 * 3600_000
const FOUR_H = 4 * 3600_000
const DAY = 86_400_000

/** Study day = JST calendar day running 04:00 to 03:59. Returns a day number (days since epoch, JST-shifted). */
export const studyDay = (ms: number) => Math.floor((ms + JST - FOUR_H) / DAY)
/** Week = Monday 04:00 JST to next Monday 03:59. Returns the study day of that Monday. */
export const studyWeek = (ms: number) => {
  const d = studyDay(ms)
  const dow = (d + 3) % 7 // day 0 (1970-01-01) was a Thursday: Mon = 0
  return d - dow
}

/** Start (epoch ms) of study day number `d`: 04:00 JST. */
export const studyDayStart = (d: number) => d * DAY - JST + FOUR_H
/** Clock hour (0-23) in JST. */
export const jstHour = (ms: number) => Math.floor(((((ms + JST) % DAY) + DAY) % DAY) / 3600_000)

const ceil5 = (n: number) => Math.ceil(n / 5) * 5

export interface XpSummary {
  xp: number
  level: number
  intoLevel: number
  toNext: number
}

export const levelStep = (n: number) => Math.min(150 * n - 50, 700)
export const xpToReach = (level: number) =>
  level <= 6 ? (level - 1) * (75 * level - 50) : 2000 + 700 * (level - 6)
export function levelFor(xp: number): number {
  let l = 1
  while (l < 30 && xp >= xpToReach(l + 1)) l++
  return l
}

export interface WaterSessionLike {
  at: string
  cards: number
  correct: number
}

export function computeXp(log: LoggedResult[], sessions: WaterSessionLike[] = []): XpSummary {
  const seenRound = new Set<string>()
  const doneRounds: Record<string, Set<number>> = {}
  const completed = new Set<string>()
  const days = new Set<number>()
  let xp = 0
  for (const e of [...log].sort((a, b) => a.at.localeCompare(b.at))) {
    const key = `${e.lessonId}#${e.roundIndex}`
    const first = !seenRound.has(key)
    seenRound.add(key)
    const lessonDone = completed.has(e.lessonId)
    let r = 20 + (e.leaves === 3 ? 10 : e.leaves === 2 ? 5 : 0)
    if (lessonDone || !first)
      r = ceil5(r * 0.5) // replay of a finished lesson or a repeated round
    else if (e.mistakes.length === 0) r += 10
    xp += r
    const day = studyDay(Date.parse(e.at))
    if (!days.has(day)) {
      days.add(day)
      xp += 15
    }
    const set = (doneRounds[e.lessonId] ??= new Set())
    set.add(e.roundIndex)
    const meta = LESSONS.find((l) => l.id === e.lessonId)
    if (meta && !lessonDone && set.size >= meta.games.length) {
      completed.add(e.lessonId)
      xp += e.lessonId === LESSONS[LESSONS.length - 1].id ? 100 : 50
    }
  }
  // Watering: +3 per right card, +1 per missed, capped at 40 XP per study day; a session of 5+ cards is an activity.
  const reviewByDay = new Map<number, number>()
  for (const ss of sessions) {
    const day = studyDay(Date.parse(ss.at))
    reviewByDay.set(day, (reviewByDay.get(day) ?? 0) + 3 * ss.correct + (ss.cards - ss.correct))
    if (ss.cards >= 5 && !days.has(day)) {
      days.add(day)
      xp += 15
    }
  }
  for (const v of reviewByDay.values()) xp += Math.min(40, v)
  const level = levelFor(xp)
  const base = xpToReach(level)
  return { xp, level, intoLevel: xp - base, toNext: level >= 30 ? 0 : xpToReach(level + 1) - base }
}

/** Study days in the week containing `now`. */
export function weekDays(
  log: LoggedResult[],
  now = Date.now(),
  sessions: WaterSessionLike[] = [],
): number {
  const w = studyWeek(now)
  const days = new Set<number>()
  for (const e of log) {
    const d = studyDay(Date.parse(e.at))
    if (studyWeek(Date.parse(e.at)) === w) days.add(d)
  }
  for (const ss of sessions) {
    const t = Date.parse(ss.at)
    if (ss.cards >= 5 && studyWeek(t) === w) days.add(studyDay(t))
  }
  return days.size
}
