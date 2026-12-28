import { describe, expect, it } from 'vitest'
import { ACHIEVEMENTS, earnedDates, evaluate } from './achievements'
import type { LoggedResult } from '../store/progress'
import { CHAPTERS, getLesson, type Chapter } from '../content'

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
  it('welcome-back after a 14 day gap; never-give-up after a speech retry', () => {
    const a = ev({
      lessonId: 'c1-l1',
      roundIndex: 0,
      gameId: 'say-it',
      at: '2026-12-01T01:00:00Z',
      score: 50,
      leaves: 1,
      meta: { inputMode: 'speech' },
    })
    const b = ev({
      lessonId: 'c1-l1',
      roundIndex: 0,
      gameId: 'say-it',
      at: '2026-12-20T01:00:00Z',
      score: 80,
      leaves: 2,
      meta: { inputMode: 'speech' },
    })
    const st = evaluate(ctx([a, b]))
    expect(st['welcome-back'].earned).toBe(true)
    expect(st['never-give-up'].earned).toBe(true)
    expect(evaluate(ctx([a]))['never-give-up'].earned).toBe(false)
  })
  it('three consecutive goal weeks earn streak-3', () => {
    const wk = (w: number, d: number) =>
      new Date(Date.parse('2026-11-02T12:00:00Z') + (w * 7 + d) * 86_400_000).toISOString()
    const log = [0, 1, 2].flatMap((w) =>
      [0, 2, 4].map((d, i) =>
        ev({ lessonId: 'c1-l1', roundIndex: i % 2, gameId: 'say-it', at: wk(w, d) }),
      ),
    )
    expect(evaluate({ ...ctx(log), now: Date.parse(wk(3, 0)) })['streak-3'].earned).toBe(true)
  })
})

describe('chapter medals', () => {
  const play = (lessons: Chapter['lessons'], over: Partial<LoggedResult> = {}) =>
    lessons.flatMap((l) =>
      l.games.map((gameId, roundIndex) =>
        ev({ lessonId: l.id, roundIndex, gameId, meta: { inputMode: 'speech' }, ...over }),
      ),
    )
  const ch1 = CHAPTERS[0].lessons
  const later = CHAPTERS.slice(1).flatMap((c) => c.lessons)

  it('a full Chapter 1 is enough for the Chapter 1 medals, and does not certify', () => {
    expect(later.length).toBeGreaterThan(0)
    const st = evaluate(ctx(play(ch1)))
    for (const id of ['full-bloom-c1', 'steady-voice', 'promotion-day', 'perfect-session-day'])
      expect(st[id].earned, id).toBe(true)
    expect(st['rank-certified'].earned).toBe(false)
  })
  it('later chapters neither add to the Chapter 1 medals nor take them away', () => {
    const only = evaluate(ctx(play(later)))
    expect(only['full-bloom-c1']).toMatchObject({ earned: false, progress: { n: 0 } })
    expect(only['steady-voice']).toMatchObject({ earned: false, progress: { n: 0 } })
    const both = evaluate(ctx([...play(ch1), ...play(later, { score: 40, leaves: 1 })]))
    expect(both['full-bloom-c1'].earned && both['steady-voice'].earned).toBe(true)
  })
  it('rank-certified comes from c6-l8, only once that lesson exists', () => {
    const l = getLesson('c6-l8')
    const log = l ? play([l]) : [ev({ lessonId: 'c6-l8', roundIndex: 0, gameId: 'say-it' })]
    expect(evaluate(ctx(log))['rank-certified'].earned).toBe(!!l)
  })
})

describe('night-owl uses JST, not device time', () => {
  const lesson1 = (at: string) => [
    ev({ lessonId: 'c1-l1', roundIndex: 0, gameId: 'say-it', at }),
    ev({ lessonId: 'c1-l1', roundIndex: 1, gameId: 'leaf-match', at }),
  ]
  it('22:00 JST (13:00 UTC) counts', () =>
    expect(evaluate(ctx(lesson1('2026-12-06T13:00:00Z')))['night-owl'].earned).toBe(true))
  it('03:59 JST (18:59 UTC) counts, 04:00 JST does not', () => {
    expect(evaluate(ctx(lesson1('2026-12-06T18:59:00Z')))['night-owl'].earned).toBe(true)
    expect(evaluate(ctx(lesson1('2026-12-06T19:00:00Z')))['night-owl'].earned).toBe(false)
  })
  it('21:59 JST does not count', () =>
    expect(evaluate(ctx(lesson1('2026-12-06T12:59:00Z')))['night-owl'].earned).toBe(false))
})
