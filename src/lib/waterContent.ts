import { LESSONS, getLesson } from '../content'
import type { WaterContent } from './waterCards'

/** Gap sentences and say-it phrases from every written lesson. */
export const WATER_CONTENT: WaterContent = (() => {
  const gaps: WaterContent['gaps'] = []
  const says: WaterContent['says'] = []
  for (const l of LESSONS) {
    for (const r of getLesson(l.id)?.rounds ?? []) {
      if (r.gameId === 'sentence-garden') {
        for (const i of r.items) if (i.mode === 'gap') gaps.push(i)
      } else if (r.gameId === 'say-it') {
        for (const i of r.items) says.push({ ...i, text: i.text })
      }
    }
  }
  return { gaps, says }
})()
