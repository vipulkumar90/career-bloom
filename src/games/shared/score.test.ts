import { describe, expect, it } from 'vitest'
import { leafMatchScore, leavesFor } from './score'

describe('leaves rule (games.md 2.4)', () => {
  it('thresholds', () => {
    expect([0, 69, 70, 89, 90, 100].map(leavesFor)).toEqual([1, 1, 2, 2, 3, 3])
  })
})
describe('leaf-match score (games.md 4.5, P = 6)', () => {
  it('table', () => {
    expect([0, 1, 2, 4, 12, 20].map((m) => leafMatchScore(6, m, 0))).toEqual([
      100, 92, 83, 67, 0, 0,
    ])
  })
  it('hints at H2+ cost half a mismatch', () => expect(leafMatchScore(6, 0, 2)).toBe(92))
})
