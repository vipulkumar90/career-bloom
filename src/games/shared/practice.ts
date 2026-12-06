import type { GameMistake } from './score'

/** Items to replay in "Practice mistakes" (games.md 2.3): only the missed ones, in content order. */
export function keepMissed<T extends { id: string }>(list: T[], mistakes: GameMistake[]): T[] {
  const ids = new Set(mistakes.map((m) => m.itemId))
  return list.filter((x) => ids.has(x.id))
}

/** The look-back row shows what was given only when it differs from the model answer. */
export function showGiven(m: Pick<GameMistake, 'expected' | 'given'>): boolean {
  return !!m.given && m.given.trim().toLowerCase() !== (m.expected ?? '').trim().toLowerCase()
}
