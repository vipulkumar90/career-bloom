import { describe, expect, it } from 'vitest'
import { buildCards, gapCorrect, warmupLesson, type WaterContent } from './waterCards'
import { WATER_CONTENT } from './waterContent'
import { newCard } from './leitner'
import { VOCAB } from '../content'

const gap = {
  before: 'You feel ',
  after: ' now.',
  answer: 'worried',
  options: ['worried', 'worry'],
  ja: 'x',
}
const say = { text: 'I have a desk.', ja: 'x', vocabIds: ['v-desk'] }
const content: WaterContent = { gaps: [gap], says: [say] }
const vocab = { 'v-worried': { en: 'worried' }, 'v-desk': { en: 'desk' } }
const at = (box: number) => ({ ...newCard('2026-12-06T00:00:00Z'), box: box as 1 })

describe('buildCards', () => {
  it('box 1 is always meaning', () => {
    expect(buildCards(['v-worried'], { 'v-worried': at(1) }, vocab, content, true)[0].kind).toBe(
      'meaning',
    )
  })
  it('box 2-3 uses a gap sentence when one exists, else meaning', () => {
    const c = { 'v-worried': at(2), 'v-desk': at(3) }
    expect(buildCards(['v-worried', 'v-desk'], c, vocab, content, true).map((x) => x.kind)).toEqual(
      ['gap', 'meaning'],
    )
  })
  it('box 4-5 uses say-it only when speech works', () => {
    const c = { 'v-desk': at(5) }
    expect(buildCards(['v-desk'], c, vocab, content, true)[0].kind).toBe('say')
    expect(buildCards(['v-desk'], c, vocab, content, false)[0].kind).toBe('meaning')
  })
})

describe('helpers', () => {
  it('gapCorrect ignores case and spaces', () => expect(gapCorrect(gap, ' Worried ')).toBe(true))
  it('warmupLesson accepts later lessons only', () => {
    expect(warmupLesson('c1-l2')).toBe('c1-l2')
    expect(warmupLesson('c1-l1')).toBeNull()
    expect(warmupLesson('../x')).toBeNull()
    expect(warmupLesson(null)).toBeNull()
  })
  it('real content: gap answers are among the options; vocab exists for say-it ids', () => {
    expect(WATER_CONTENT.gaps.length).toBeGreaterThan(0)
    for (const g of WATER_CONTENT.gaps) expect(g.options).toContain(g.answer)
    for (const s of WATER_CONTENT.says)
      for (const v of s.vocabIds ?? []) expect(VOCAB[v]).toBeDefined()
  })
})
