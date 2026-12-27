import { describe, expect, it } from 'vitest'
import { CHAPTERS, LESSONS } from './index'
import { EXPLAIN_JA } from './grammar'
import { bestMatch, matchScore } from '../games/sayit/match'
import type { LessonContent } from './types'

// Counts come from lessons.md "Item counts per lesson per game".
const CH1_ROUNDS = [2, 2, 3, 2, 2, 3, 3, 4]
const BASE = ['rapport', 'active-listening', 'open-question', 'empathy'] as const
const CH1_SKILLS: Record<string, readonly string[]> = {
  'c1-l3': BASE.slice(0, 1),
  'c1-l4': BASE.slice(0, 2),
  'c1-l5': BASE.slice(0, 3),
  'c1-l7': BASE,
  'c1-l8': BASE,
}
// Skill added by each later chapter; a lesson may score the base skills and any skill up to its chapter.
const ADDED = [
  'self-understanding',
  'life-roles',
  'work-understanding',
  'decision-support',
  'action-support',
]
const FINALE = ['leaf-match', 'say-it', 'session-choices', 'sentence-garden']

describe('chapters', () => {
  it('have 8 lessons in order and end with a four-game Session Day', () => {
    for (const c of CHAPTERS) {
      expect(c.lessons.map((l) => l.id)).toEqual(
        Array.from({ length: 8 }, (_, i) => `c${c.n}-l${i + 1}`),
      )
      expect(c.lessons[7].games).toEqual(FINALE)
      for (const l of c.lessons) expect(l.rounds.length, l.id).toBeGreaterThanOrEqual(2)
      expect(c.segmentGoals.every(Boolean)).toBe(true)
      expect(c.unlocks.length).toBeGreaterThan(0)
    }
    expect(CHAPTERS[0].lessons.map((l) => l.games.length)).toEqual(CH1_ROUNDS)
  })
  it('give one vocab id the same meaning everywhere', () => {
    const seen = new Map<string, string>()
    for (const l of LESSONS)
      for (const v of l.vocab) {
        expect(seen.get(v.id) ?? v.en, `${l.id} ${v.id}`).toBe(v.en)
        seen.set(v.id, v.en)
      }
  })
})

const itemIds = (l: LessonContent) =>
  l.rounds.flatMap((r) => {
    if (r.gameId === 'leaf-match') return r.pairs.map((p) => p.id)
    if (r.gameId === 'session-choices') return r.turns.map((t) => t.id)
    return r.items.map((i) => i.id)
  })
const allVocab = new Set(LESSONS.flatMap((l) => l.vocab.map((v) => v.id)))

describe('written lesson content', () => {
  for (const l of LESSONS) {
    describe(l.id, () => {
      const chapter = Number(l.id[1])
      const own = new Set(l.vocab.map((v) => v.id))

      it('matches its metadata and round order', () => {
        expect(l.rounds.map((r) => r.gameId)).toEqual(l.games)
        for (const r of l.rounds) expect(r.lessonId).toBe(l.id)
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
      it('say-it targets are scoreable and 2-16 words', () => {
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
            expect(words).toBeLessThanOrEqual(chapter === 1 ? 12 : 16)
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
          if (chapter === 1) expect(r.scoredSkills).toEqual(CH1_SKILLS[l.id])
          else {
            const allowed: string[] = [...BASE, ...ADDED.slice(0, chapter - 1)]
            for (const k of r.scoredSkills) expect(allowed).toContain(k)
            expect(r.scoredSkills).toContain(ADDED[chapter - 2])
          }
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
