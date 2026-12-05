import { describe, expect, it } from 'vitest'
import { LESSONS, getLesson } from './index'
import { EXPLAIN_JA } from './grammar'
import { bestMatch, matchScore } from '../games/sayit/match'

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

describe('lesson metadata', () => {
  it('has the 8 Chapter 1 lessons in order with the planned round counts', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(Object.keys(ROUNDS))
    for (const l of LESSONS) expect(l.games).toHaveLength(ROUNDS[l.id as keyof typeof ROUNDS])
  })
  it('c1-l8 plays all four games in the finale order', () => {
    expect(LESSONS[7].games).toEqual(['leaf-match', 'say-it', 'session-choices', 'sentence-garden'])
  })
})

describe('written lesson content', () => {
  const written = LESSONS.map((l) => getLesson(l.id)).filter((l) => !!l)
  it('at least lesson 1 is written', () => expect(written.length).toBeGreaterThan(0))

  for (const lesson of written) {
    describe(lesson!.id, () => {
      const l = lesson!
      const meta = LESSONS.find((m) => m.id === l.id)!
      const vocabIds = new Set(l.vocab.map((v) => v.id))

      it('matches its metadata and round order', () => {
        expect(l.titleEn).toBe(meta.titleEn)
        expect(l.rounds.map((r) => r.gameId)).toEqual(meta.games)
      })
      it('vocab ids are v-lemma and unique', () => {
        expect(vocabIds.size).toBe(l.vocab.length)
        for (const v of l.vocab) expect(v.id).toMatch(/^v-[a-z]+(-[a-z]+)*$/)
      })
      it('item ids are unique and follow the pattern', () => {
        const ids = l.rounds.flatMap((r) =>
          r.gameId === 'leaf-match' ? r.pairs.map((p) => p.id) : r.items.map((i) => i.id),
        )
        expect(new Set(ids).size).toBe(ids.length)
        for (const id of ids) expect(id).toMatch(new RegExp(`^${l.id}-(say|leaf|ses|sg)-\\d{2}$`))
      })
      it('every referenced vocab id exists in the lesson vocab', () => {
        for (const r of l.rounds) {
          if (r.gameId === 'say-it')
            for (const i of r.items)
              for (const v of i.vocabIds ?? []) expect(vocabIds, `${i.id} -> ${v}`).toContain(v)
          else if (r.gameId === 'leaf-match')
            for (const p of r.pairs)
              expect(vocabIds, `${p.id} -> ${p.vocabId}`).toContain(p.vocabId)
          else
            for (const i of r.items)
              for (const v of i.vocabIds ?? []) expect(vocabIds, `${i.id} -> ${v}`).toContain(v)
        }
      })
      it('say-it targets are scoreable and 2-12 words; leaf decks have 4-10 pairs', () => {
        for (const r of l.rounds) {
          if (r.gameId === 'say-it') {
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
          } else if (r.gameId === 'leaf-match') {
            expect(r.pairs.length).toBeGreaterThanOrEqual(4)
            expect(r.pairs.length).toBeLessThanOrEqual(10)
          } else {
            expect(r.items.length).toBeGreaterThanOrEqual(4)
            for (const i of r.items) {
              if (i.mode === 'fix') {
                const words = i.sentence.split(' ')
                expect(i.errorIndex, i.id).toBeLessThan(words.length)
                expect(i.fixOptions, i.id).toContain(i.correction)
                expect(words[i.errorIndex], i.id).not.toBe(i.correction)
              }
              if (i.mode === 'gap') expect(i.options, i.id).toContain(i.answer)
              expect(EXPLAIN_JA[i.grammarTag], `${i.id} grammarTag`).toBeTruthy()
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
