import { describe, expect, it } from 'vitest'
import { itemScore, narrowOut } from './hints'

describe('itemScore', () => {
  it('drops per check and stays at 30 after the third', () => {
    expect([1, 2, 3, 4].map((c) => itemScore(c, 0))).toEqual([100, 60, 30, 30])
    expect(itemScore(1, 1)).toBe(100)
  })
  it('caps at 70 after the narrowing hint without raising a lower score', () => {
    expect([1, 2, 3].map((c) => itemScore(c, 2))).toEqual([70, 60, 30])
  })
  it('gives 20 once the answer was shown', () => {
    expect([1, 4].map((c) => itemScore(c, 3))).toEqual([20, 20])
  })
})

describe('narrowOut', () => {
  it('leaves the answer and one wrong option', () => {
    expect(narrowOut(['a', 'b', 'c'], 'b', [])).toEqual(['c'])
  })
  it('removes nothing when only one untried wrong option is left', () => {
    expect(narrowOut(['a', 'b', 'c'], 'b', ['a'])).toEqual([])
  })
})
