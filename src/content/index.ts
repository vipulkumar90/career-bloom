import { LESSONS, lessonMeta } from './lessons'

export const getLesson = lessonMeta
export { CHAPTERS, LESSONS, chapterOf, isFinale, lessonMeta } from './lessons'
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
  LESSONS.flatMap((l) => l.vocab).map((v) => [v.id, { en: v.en, ja: v.ja }]),
)
