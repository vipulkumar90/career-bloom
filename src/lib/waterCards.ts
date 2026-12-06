// progression.md section 5 "Card formats": meaning (leaf-match style), fill-gap in a lesson sentence,
// and optional say-it for phrases. Pure: content is passed in.
import type { Card } from './leitner'

export const WARMUP_LIMIT = 8 // progression.md: warm-up is at most 8 cards
export const SAY_PASS = 70 // games.md: a say-it attempt under 70 is "mispronounced"

export interface GapSource {
  before: string
  after: string
  answer: string
  options: string[]
  ja: string
  vocabIds?: string[]
}
export interface SaySource {
  text: string
  accept?: string[]
  ja: string
  vocabIds?: string[]
}
export interface WaterContent {
  gaps: GapSource[]
  says: SaySource[]
}

export type WaterCard =
  | { kind: 'meaning'; id: string }
  | { kind: 'gap'; id: string; gap: GapSource }
  | { kind: 'say'; id: string; say: SaySource }

/** A gap sentence belongs to a word when it lists the word's id, or the blank is the word itself. */
const gapFor = (id: string, en: string, gaps: GapSource[]) =>
  gaps.find((g) => g.vocabIds?.includes(id) || g.answer.toLowerCase() === en.toLowerCase())

/**
 * Pick a format per card by Leitner box (simplest rule): box 1 = meaning, box 2-3 = gap sentence,
 * box 4-5 = say-it phrase when speech works. Falls back to the next simpler format that has content.
 */
export function buildCards(
  ids: string[],
  cards: Record<string, Card>,
  vocab: Record<string, { en: string }>,
  content: WaterContent,
  speechOk: boolean,
): WaterCard[] {
  return ids.map((id): WaterCard => {
    const box = cards[id]?.box ?? 1
    if (box >= 4 && speechOk) {
      const say = content.says.find((s) => s.vocabIds?.includes(id))
      if (say) return { kind: 'say', id, say }
    }
    if (box >= 2) {
      const gap = gapFor(id, vocab[id]?.en ?? '', content.gaps)
      if (gap) return { kind: 'gap', id, gap }
    }
    return { kind: 'meaning', id }
  })
}

/** Gap answer check: exact match after trimming and lower-casing. */
export const gapCorrect = (gap: GapSource, picked: string) =>
  picked.trim().toLowerCase() === gap.answer.trim().toLowerCase()

/** Warm-up target: only valid lesson ids, and not the very first lesson (nothing to review yet). */
export function warmupLesson(raw: string | null): string | null {
  return raw && /^c[1-6]-l\d+$/.test(raw) && raw !== 'c1-l1' ? raw : null
}
