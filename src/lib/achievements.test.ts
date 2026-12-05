import { describe, expect, it } from 'vitest'
import { ACHIEVEMENTS, earnedDates, evaluate } from './achievements'
import type { LoggedResult } from '../store/progress'

const ev = (
  over: Partial<LoggedResult> & Pick<LoggedResult, 'lessonId' | 'roundIndex' | 'gameId'>,
): LoggedResult => ({
  id: Math.random().toString(),
  score: 95,
  leaves: 3,
  durationMs: 1,
  mistakes: [],
  at: '2026-12-06T01:00:00Z',
  ...over,
})
const ctx = (log: LoggedResult[]) => ({
  log,
  companionName: 'Sprout',
  weeklyGoal: 3,
  now: Date.parse('2026-12-20T01:00:00Z'),
})

describe('achievements', () => {
  it('ids are unique', () =>
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(ACHIEVEMENTS.length))
  it('nothing is earned with an empty log', () => {
    const st = evaluate(ctx([]))
    expect(Object.values(st).some((s) => s.earned)).toBe(false)
    expect(Object.keys(st).sort()).toEqual(ACHIEVEMENTS.map((a) => a.id).sort())
  })
  it('lesson 1 done gives first-step and clean-round; typed input gives no speech medals', () => {
    const st = evaluate(
      ctx([
        ev({ lessonId: 'c1-l1', roundIndex: 0, gameId: 'say-it', meta: { inputMode: 'typed' } }),
        ev({ lessonId: 'c1-l1', roundIndex: 1, gameId: 'leaf-match' }),
      ]),
    )
    expect(st['first-step'].earned).toBe(true)
    expect(st['clean-round'].earned).toBe(true)
    expect(st['perfect-pairs'].earned).toBe(true)
    expect(st['first-words'].earned).toBe(false)
    expect(st['clear-voice'].earned).toBe(false)
  })
  it('speech counts for first-words and clear-voice', () => {
    const st = evaluate(
      ctx([
        ev({ lessonId: 'c1-l1', roundIndex: 0, gameId: 'say-it', meta: { inputMode: 'speech' } }),
      ]),
    )
    expect(st['first-words'].earned && st['clear-voice'].earned).toBe(true)
  })
  it('a closed week with enough study days earns goal-week; the current week does not', () => {
    const days = ['2026-12-07T03:00:00Z', '2026-12-08T03:00:00Z', '2026-12-09T03:00:00Z']
    const log = days.map((at, i) =>
      ev({ lessonId: 'c1-l1', roundIndex: i % 2, gameId: 'say-it', at }),
    )
    expect(
      evaluate({ ...ctx(log), now: Date.parse('2026-12-20T00:00:00Z') })['goal-week'].earned,
    ).toBe(true)
    expect(
      evaluate({ ...ctx(log), now: Date.parse('2026-12-09T05:00:00Z') })['goal-week'].earned,
    ).toBe(false)
  })
  it('name-giver needs a changed companion name', () => {
    expect(evaluate({ ...ctx([]), companionName: 'Pip' })['name-giver'].earned).toBe(true)
  })
  it('earned dates come from the event that earned it', () => {
    const log = [
      ev({ lessonId: 'c1-l1', roundIndex: 0, gameId: 'say-it', at: '2026-12-06T01:00:00Z' }),
      ev({ lessonId: 'c1-l1', roundIndex: 1, gameId: 'leaf-match', at: '2026-12-06T02:00:00Z' }),
    ]
    const d = earnedDates(ctx(log))
    expect(d['first-step']).toBe('2026-12-06T02:00:00Z')
    expect(d['clean-round']).toBe('2026-12-06T01:00:00Z')
  })
})
