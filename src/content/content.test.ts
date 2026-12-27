import { describe, expect, it } from 'vitest'
import { LESSONS, getLesson } from './index'
import { EXPLAIN_JA } from './grammar'
import { bestMatch, matchScore } from '../games/sayit/match'
import type { LessonContent } from './types'

// Counts come from lessons.md "Item counts per lesson per game".
const ROUNDS = {
  'c1-l1': 2,
  'c1-l2': 2,
  'c1-l3': 3,
  'c1-l4': 2,
  'c1-l5': 2,
  'c1-l6': 3,
  'c1-l7': 3,
  'c1-l8': 4,
} as const
const SKILLS_BY_LESSON: Record<string, string[]> = {
  'c1-l3': ['rapport'],
  'c1-l4': ['rapport', 'active-listening'],
  'c1-l5': ['rapport', 'active-listening', 'open-question'],
  'c1-l7': ['rapport', 'active-listening', 'open-question', 'empathy'],
  'c1-l8': ['rapport', 'active-listening', 'open-question', 'empathy'],
}

describe('lesson metadata', () => {
  it('has the 8 Chapter 1 lessons in order with the planned round counts', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(Object.keys(ROUNDS))
    for (const l of LESSONS) expect(l.games).toHaveLength(ROUNDS[l.id as keyof typeof ROUNDS])
  })
  it('c1-l8 plays all four games in the finale order', () => {
    expect(LESSONS[7].games).toEqual(['leaf-match', 'say-it', 'session-choices', 'sentence-garden'])
  })
})

const itemIds = (l: LessonContent) =>
  l.rounds.flatMap((r) => {
    if (r.gameId === 'leaf-match') return r.pairs.map((p) => p.id)
    if (r.gameId === 'session-choices') return r.turns.map((t) => t.id)
    return r.items.map((i) => i.id)
  })
const allVocab = new Set(
  LESSONS.map((m) => getLesson(m.id)).flatMap((l) => l?.vocab.map((v) => v.id) ?? []),
)

describe('written lesson content', () => {
  const written = LESSONS.map((l) => getLesson(l.id)).filter((l): l is LessonContent => !!l)
  it('all 8 lessons are written', () => expect(written).toHaveLength(8))

  for (const l of written) {
    describe(l.id, () => {
      const meta = LESSONS.find((m) => m.id === l.id)!
      const own = new Set(l.vocab.map((v) => v.id))

      it('matches its metadata and round order', () => {
        expect(l.titleEn).toBe(meta.titleEn)
        expect(l.rounds.map((r) => r.gameId)).toEqual(meta.games)
      })
      it('vocab ids are v-lemma and unique', () => {
        expect(own.size).toBe(l.vocab.length)
        for (const v of l.vocab) expect(v.id).toMatch(/^v-[a-z]+(-[a-z]+)*$/)
      })
      it('item ids are unique and follow the pattern', () => {
        const ids = itemIds(l)
        expect(new Set(ids).size).toBe(ids.length)
        for (const id of ids) expect(id).toMatch(new RegExp(`^${l.id}-(say|leaf|ses|sg)-\\d{2}$`))
      })
      it('leaf pairs and sentence vocab refer to vocab that exists somewhere in the course', () => {
        for (const r of l.rounds) {
          if (r.gameId === 'leaf-match')
            for (const p of r.pairs) expect(allVocab, p.id).toContain(p.vocabId)
          else if (r.gameId === 'sentence-garden')
            for (const i of r.items)
              for (const v of i.vocabIds ?? []) expect(allVocab, `${i.id} -> ${v}`).toContain(v)
        }
      })
      it('say-it targets are scoreable and 2-12 words', () => {
        for (const r of l.rounds) {
          if (r.gameId !== 'say-it') continue
          expect(r.items.length).toBeGreaterThanOrEqual(3)
          for (const i of r.items) {
            expect(matchScore(i.text, i.text)?.score, i.id).toBe(100)
            for (const a of i.accept ?? [])
              expect(bestMatch([i.text, ...(i.accept ?? [])], [a])?.score, `${i.id} accept`).toBe(
                100,
              )
            const words = i.text
              .replace(/\{\{\w+\}\}/g, '')
              .trim()
              .split(/\s+/).length
            expect(words).toBeGreaterThanOrEqual(2)
            expect(words).toBeLessThanOrEqual(12)
            expect(i.ja.length).toBeGreaterThan(0)
          }
        }
      })
      it('leaf decks have 4-10 pairs with real text', () => {
        for (const r of l.rounds) {
          if (r.gameId !== 'leaf-match') continue
          expect(r.pairs.length).toBeGreaterThanOrEqual(4)
          expect(r.pairs.length).toBeLessThanOrEqual(10)
          for (const p of r.pairs) {
            expect(p.en).toBeTruthy()
            expect(p.ja).toBeTruthy()
          }
        }
      })
      it('sentence-garden items are well formed', () => {
        for (const r of l.rounds) {
          if (r.gameId !== 'sentence-garden') continue
          expect(r.items.length).toBeGreaterThanOrEqual(4)
          for (const i of r.items) {
            expect(i.ja, i.id).toBeTruthy()
            if (i.mode === 'fix') {
              const words = i.sentence.split(' ')
              expect(i.errorIndex, i.id).toBeLessThan(words.length)
              expect(i.fixOptions, i.id).toContain(i.correction)
              expect(words[i.errorIndex].replace(/[.?!,]/g, ''), i.id).not.toBe(i.correction)
            }
            if (i.mode === 'gap') expect(i.options, i.id).toContain(i.answer)
            if (i.mode !== 'order') {
              const options = i.mode === 'gap' ? i.options : i.fixOptions
              expect(new Set(options).size, i.id).toBe(options.length)
            }
            expect(EXPLAIN_JA[i.grammarTag], `${i.id} grammarTag`).toBeTruthy()
          }
        }
      })
      it('session-choices turns have one best, a poor option, and skills inside the ladder scope', () => {
        for (const r of l.rounds) {
          if (r.gameId !== 'session-choices') continue
          expect(r.scoredSkills).toEqual(SKILLS_BY_LESSON[l.id])
          expect(r.turns.length).toBeGreaterThanOrEqual(3)
          for (const t of r.turns) {
            expect(
              t.choices.filter((c) => c.quality === 'best'),
              t.id,
            ).toHaveLength(1)
            expect(
              t.choices.some((c) => c.quality === 'poor'),
              t.id,
            ).toBe(true)
            expect(t.clientLine_ja, t.id).toBeTruthy()
            for (const c of t.choices) {
              expect(c.why_ja, c.id).toBeTruthy()
              for (const s of c.skills) expect(r.scoredSkills, `${c.id} ${s}`).toContain(s)
            }
          }
        }
      })
      it('has no hard-coded companion/town/office defaults in text', () => {
        const all = JSON.stringify(l)
        for (const name of ['Sprout', 'Mossbrook', 'Bloom Career Office'])
          expect(all).not.toContain(name)
      })
    })
  }
})
