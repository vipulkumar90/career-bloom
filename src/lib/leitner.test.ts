import { describe, expect, it } from 'vitest'
import { applyRound, dueQueue, masteredCount, newCard, review } from './leitner'

const T0 = '2026-12-06T01:00:00Z'
const day = (n: number) => new Date(Date.parse(T0) + n * 86_400_000).toISOString()

describe('leitner', () => {
  it('a new word enters box 1, due tomorrow', () => {
    expect(newCard(T0)).toMatchObject({ box: 1, dueAt: day(1) })
  })
  it('right goes up and sets the new interval; reaching box 5 marks mastered once', () => {
    let c = newCard(T0)
    for (let i = 0; i < 4; i++) c = review(c, true, day(i + 1))
    expect(c.box).toBe(5)
    expect(c.everMasteredAt).toBe(day(4))
    expect(Date.parse(c.dueAt) - Date.parse(day(4))).toBe(16 * 86_400_000)
    expect(review(c, true, day(30)).everMasteredAt).toBe(day(4))
  })
  it('a miss goes down one box, never below 1, due tomorrow; mastered stays counted', () => {
    let c = newCard(T0)
    expect(review(c, false, day(1)).box).toBe(1)
    for (let i = 0; i < 4; i++) c = review(c, true, day(i + 1))
    const m = review(c, false, day(10))
    expect(m.box).toBe(4)
    expect(m.everMasteredAt).toBeTruthy()
    expect(masteredCount({ a: m })).toBe(1)
  })
  it('lesson rounds: new words enter, due words are reviewed at most once a study day', () => {
    let cards = applyRound({}, ['v-a', 'v-b'], new Set(), T0)
    expect(Object.keys(cards)).toHaveLength(2)
    cards = applyRound(cards, ['v-a', 'v-b'], new Set(['v-b']), day(1))
    expect(cards['v-a'].box).toBe(2)
    expect(cards['v-b'].box).toBe(1)
    const again = applyRound(cards, ['v-a'], new Set(), day(1))
    expect(again['v-a'].box).toBe(2) // already reviewed today
  })
  it('queue: due only, most overdue first, then lowest box, limited', () => {
    const cards = {
      a: { ...newCard(T0), dueAt: day(2) },
      b: { ...newCard(T0), dueAt: day(1) },
      c: { ...newCard(T0), dueAt: day(9) },
    }
    expect(dueQueue(cards, Date.parse(day(3)), 5)).toEqual(['b', 'a'])
    expect(dueQueue(cards, Date.parse(day(3)), 1)).toEqual(['b'])
  })
})
