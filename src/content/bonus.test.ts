import { describe, expect, it } from 'vitest'
import { BONUS_EPISODES } from './bonus'
import { LESSONS } from './lessons'

const SPEAKERS = ['rowan', 'companion', 'player', 'client', 'narrator']
const TOKENS = ['player', 'companion', 'town', 'office']

describe('bonus episodes', () => {
  it('has unique ids and real rung lessons', () => {
    expect(new Set(BONUS_EPISODES.map((e) => e.id)).size).toBe(BONUS_EPISODES.length)
    for (const e of BONUS_EPISODES)
      expect(LESSONS.some((l) => l.id === e.availableAfter)).toBe(true)
  })
  it('has 6-12 well-shaped lines with only known tokens', () => {
    for (const e of BONUS_EPISODES) {
      expect(e.lines.length).toBeGreaterThanOrEqual(6)
      expect(e.lines.length).toBeLessThanOrEqual(12)
      const texts = [e.title, e.titleJa]
      for (const l of e.lines) {
        expect(SPEAKERS).toContain(l.who)
        expect(l.en.trim()).not.toBe('')
        expect(l.ja?.trim()).toBeTruthy()
        texts.push(l.en, l.ja ?? '')
      }
      for (const t of texts)
        for (const m of t.matchAll(/\{\{(\w+)\}\}/g)) expect(TOKENS).toContain(m[1])
    }
  })
})
