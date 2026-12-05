import type { LessonContent } from './types'
import { LESSONS } from './lessons'
import { c1l1 } from './ch1/c1-l1'
import { c1l2 } from './ch1/c1-l2'
import { c1l3 } from './ch1/c1-l3'
import { c1l4 } from './ch1/c1-l4'
import { c1l5 } from './ch1/c1-l5'
import { c1l6 } from './ch1/c1-l6'
import { c1l7 } from './ch1/c1-l7'
import { c1l8 } from './ch1/c1-l8'

// Lessons whose content is written. The rest show "coming soon" in the player.
const CONTENT: Record<string, LessonContent> = {
  'c1-l1': c1l1,
  'c1-l2': c1l2,
  'c1-l3': c1l3,
  'c1-l4': c1l4,
  'c1-l5': c1l5,
  'c1-l6': c1l6,
  'c1-l7': c1l7,
  'c1-l8': c1l8,
}

export const getLesson = (id: string): LessonContent | undefined => CONTENT[id]
export { LESSONS, lessonMeta } from './lessons'
export type * from './types'

/** Vocab ids a round practises (from item vocabIds / pair vocabId). */
export function roundVocabIds(lessonId: string, roundIndex: number): string[] {
  const r = getLesson(lessonId)?.rounds[roundIndex]
  if (!r) return []
  switch (r.gameId) {
    case 'leaf-match':
      return r.pairs.map((p) => p.vocabId)
    case 'session-choices':
      return r.turns.flatMap((t) => t.vocabIds ?? [])
    default:
      return r.items.flatMap((i) => i.vocabIds ?? [])
  }
}

/** Every vocab entry in the course, by id. */
export const VOCAB: Record<string, { en: string; ja: string }> = Object.fromEntries(
  LESSONS.flatMap((l) => getLesson(l.id)?.vocab ?? []).map((v) => [v.id, { en: v.en, ja: v.ja }]),
)
