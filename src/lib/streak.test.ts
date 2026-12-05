import { describe, expect, it } from 'vitest'
import { computeStreak } from './streak'

// Mondays 04:00 JST = Sunday 19:00 UTC. Use Monday 12:00 UTC of these weeks as anchors.
const wk = (n: number, dayOffset = 0) =>
  new Date(Date.parse('2026-11-02T12:00:00Z') + (n * 7 + dayOffset) * 86_400_000).toISOString()
const goodWeek = (n: number) => [wk(n, 0), wk(n, 2), wk(n, 4)]
const NOW = (n: number) => Date.parse(wk(n, 0)) + 3600_000

describe('computeStreak (goal 3)', () => {
  it('counts consecutive closed goal weeks; the current week is not counted', () => {
    const t = [...goodWeek(0), ...goodWeek(1), ...goodWeek(2)]
    expect(computeStreak(t, 3, NOW(3)).streakWeeks).toBe(3)
    expect(computeStreak(t, 3, NOW(2)).streakWeeks).toBe(2)
  })
  it('a missed week uses the starting rest leaf: the count stays but does not grow', () => {
    const t = [...goodWeek(0), ...goodWeek(1), ...goodWeek(3)]
    const s = computeStreak(t, 3, NOW(4))
    expect(s.streakWeeks).toBe(3) // 0,1 good, 2 rested, 3 good
    expect(s.firstRestUsedAt).toBeTruthy()
    expect(s.restLeaves).toBe(1) // used the one at the start, earned one after two good weeks
  })
  it('without a rest leaf the streak resets but the best is kept', () => {
    const t = [...goodWeek(0), ...goodWeek(1), ...goodWeek(4)]
    const s = computeStreak(t, 3, NOW(7))
    expect(s.bestStreak).toBeGreaterThanOrEqual(2)
    expect(s.streakWeeks).toBeLessThan(s.bestStreak + 1)
  })
  it('no activity means no streak', () =>
    expect(computeStreak([], 3, NOW(3))).toMatchObject({ streakWeeks: 0 }))
})
