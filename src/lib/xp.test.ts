import { describe, expect, it } from 'vitest'
import { computeXp, levelFor, studyDay, studyWeek, weekDays, xpToReach } from './xp'
import type { LoggedResult } from '../store/progress'

const ev = (
  lessonId: string,
  roundIndex: number,
  leaves: 1 | 2 | 3,
  mistakes: number,
  at: string,
): LoggedResult => ({
  id: lessonId + roundIndex + at,
  gameId: 'say-it',
  lessonId,
  score: 80,
  leaves,
  durationMs: 1,
  roundIndex,
  at,
  mistakes: Array.from({ length: mistakes }, () => ({ itemId: 'x', kind: 'mismatch' as const })),
})

describe('level curve (progression.md section 2)', () => {
  it('matches the table', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 10, 20, 30].map(xpToReach)).toEqual([
      0, 100, 350, 750, 1300, 2000, 2700, 4800, 11800, 18800,
    ])
    expect([0, 99, 100, 349, 350, 1300, 1999, 2000].map(levelFor)).toEqual([1, 1, 2, 2, 3, 5, 5, 6])
  })
})

describe('study day and week (JST, 04:00 rollover)', () => {
  it('03:59 JST belongs to the previous day, 04:00 starts the next', () => {
    const a = Date.parse('2026-12-06T18:59:00Z') // 03:59 JST on 12-07
    const b = Date.parse('2026-12-06T19:00:00Z') // 04:00 JST on 12-07
    expect(studyDay(b) - studyDay(a)).toBe(1)
  })
  it('weeks start Monday 04:00 JST', () => {
    const sunLate = Date.parse('2026-12-06T18:59:00Z') // Mon 12-07 03:59 JST: still previous week
    const mon = Date.parse('2026-12-06T19:00:00Z')
    expect(studyWeek(mon) - studyWeek(sunLate)).toBe(7)
  })
})

describe('computeXp (progression.md section 1)', () => {
  it('first round: 20 + leaves + first-try + daily; lesson 1 totals match 2a (125 for two 2-leaf rounds, 1 clean)', () => {
    const t = '2026-12-06T01:00:00Z'
    const r = computeXp([ev('c1-l1', 0, 2, 0, t), ev('c1-l1', 1, 2, 1, t)])
    // round1: 20+5+10, round2: 20+5, daily 15, lesson complete 50 = 125
    expect(r.xp).toBe(125)
    expect(r.level).toBe(2)
  })
  it('a replay earns half rounded up to 5 and no bonuses', () => {
    const t = '2026-12-06T01:00:00Z'
    const base = computeXp([ev('c1-l1', 0, 3, 0, t), ev('c1-l1', 1, 3, 0, t)]).xp
    const again = computeXp([
      ev('c1-l1', 0, 3, 0, t),
      ev('c1-l1', 1, 3, 0, t),
      ev('c1-l1', 0, 3, 0, t),
    ]).xp
    expect(again - base).toBe(15) // (20+10)*0.5 = 15
  })
  it('a retry of the same round within one run earns the replay rate, not the first-play rate', () => {
    const t = '2026-12-06T01:00:00Z'
    const first = computeXp([ev('c1-l1', 0, 1, 2, t)]).xp // 20 + 15 daily
    const withRetry = computeXp([
      ev('c1-l1', 0, 1, 2, t),
      ev('c1-l1', 0, 3, 0, '2026-12-06T01:05:00Z'),
    ])
    expect(withRetry.xp - first).toBe(15) // (20+10)*0.5, no clean-round bonus
  })
  it('a second study day adds the daily bonus once', () => {
    const one = computeXp([ev('c1-l1', 0, 1, 1, '2026-12-06T01:00:00Z')]).xp
    const two = computeXp([
      ev('c1-l1', 0, 1, 1, '2026-12-06T01:00:00Z'),
      ev('c1-l1', 1, 1, 1, '2026-12-07T01:00:00Z'),
    ]).xp
    expect(two - one).toBe(20 + 15 + 50)
  })
})

describe('weekDays', () => {
  it('counts distinct study days in the current week', () => {
    const now = Date.parse('2026-12-09T03:00:00Z') // Wed
    const log = [
      ev('c1-l1', 0, 1, 0, '2026-12-07T03:00:00Z'),
      ev('c1-l1', 1, 1, 0, '2026-12-07T05:00:00Z'),
      ev('c1-l2', 0, 1, 0, '2026-12-08T03:00:00Z'),
      ev('c1-l2', 1, 1, 0, '2026-11-30T03:00:00Z'),
    ]
    expect(weekDays(log, now)).toBe(2)
  })
})

describe('watering XP', () => {
  it('+3 right, +1 missed, capped at 40 a day, 15 daily bonus only if no lesson that day', () => {
    const at = '2026-12-06T01:00:00Z'
    expect(computeXp([], [{ at, cards: 10, correct: 8 }]).xp).toBe(15 + 26)
    expect(computeXp([], [{ at, cards: 20, correct: 20 }]).xp).toBe(15 + 40)
    expect(computeXp([], [{ at, cards: 4, correct: 4 }]).xp).toBe(12)
    const withLesson = computeXp([ev('c1-l1', 0, 1, 1, at)], []).xp
    expect(
      computeXp([ev('c1-l1', 0, 1, 1, at)], [{ at, cards: 5, correct: 5 }]).xp - withLesson,
    ).toBe(15)
  })
})
