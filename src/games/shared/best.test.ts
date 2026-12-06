import { describe, expect, it } from 'vitest'
import { bestPerRound, type PlayedResult } from './best'

const r = (roundIndex: number, score: number, leaves: 1 | 2 | 3): PlayedResult => ({
  gameId: 'leaf-match',
  lessonId: 'c1-l3',
  score,
  leaves,
  durationMs: 0,
  mistakes: [],
  roundIndex,
})

describe('bestPerRound', () => {
  it('keeps the best attempt per round, so retries do not double count', () => {
    const out = bestPerRound([r(0, 60, 1), r(0, 95, 3), r(1, 80, 2), r(0, 70, 2)])
    expect(out.map((x) => [x.roundIndex, x.score])).toEqual([
      [0, 95],
      [1, 80],
    ])
    expect(out.reduce((s, x) => s + x.leaves, 0)).toBe(5)
  })
})
