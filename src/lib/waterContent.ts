import { LESSONS } from '../content'
import { currentLessonIndex, type RoundBest } from '../store/progress'
import type { WaterContent } from './waterCards'

/** Gap sentences, say-it phrases and word ids from the lessons up to and including the current one. */
export function waterContent(
  rounds: Record<string, RoundBest>,
): WaterContent & { vocabIds: string[] } {
  const reached = LESSONS.slice(0, currentLessonIndex(rounds) + 1)
  const gaps: WaterContent['gaps'] = []
  const says: WaterContent['says'] = []
  for (const r of reached.flatMap((l) => l.rounds)) {
    if (r.gameId === 'sentence-garden') {
      for (const i of r.items) if (i.mode === 'gap') gaps.push(i)
    } else if (r.gameId === 'say-it') says.push(...r.items)
  }
  return { gaps, says, vocabIds: [...new Set(reached.flatMap((l) => l.vocab.map((v) => v.id)))] }
}
