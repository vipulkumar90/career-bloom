import type { GameResultEvent } from './score'

export type PlayedResult = GameResultEvent & { roundIndex: number }

/** One result per round index: the best score (later attempt wins ties). Used by the lesson end screen. */
export function bestPerRound(results: PlayedResult[]): PlayedResult[] {
  const by = new Map<number, PlayedResult>()
  for (const r of results) {
    const cur = by.get(r.roundIndex)
    if (!cur || r.score >= cur.score) by.set(r.roundIndex, r)
  }
  return [...by.values()].sort((a, b) => a.roundIndex - b.roundIndex)
}
