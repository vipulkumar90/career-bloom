export type Leaves = 1 | 2 | 3

// games.md 2.4: the one leaves rule.
export const leavesFor = (score: number): Leaves => (score >= 90 ? 3 : score >= 70 ? 2 : 1)

export const clampScore = (n: number) => Math.min(100, Math.max(0, Math.round(n)))

// games.md 4.5
export function leafMatchScore(pairs: number, mismatches: number, hintsH2plus: number) {
  return clampScore(100 * (1 - (mismatches + 0.5 * hintsH2plus) / (2 * pairs)))
}

export type GameMistakeKind =
  | 'mispronounced'
  | 'skipped'
  | 'mismatch'
  | 'wrong-choice'
  | 'wrong-order'
  | 'wrong-gap'
  | 'missed-error'
  | 'hint-reveal'

export interface GameMistake {
  itemId: string
  kind: GameMistakeKind
  vocabIds?: string[]
  expected?: string
  given?: string
  skill?: string
  grammarTag?: string
}

export interface GameResultEvent {
  gameId: 'say-it' | 'leaf-match' | 'session-choices' | 'sentence-garden'
  lessonId: string
  score: number
  leaves: Leaves
  durationMs: number
  mistakes: GameMistake[]
  meta?: {
    inputMode?: 'speech' | 'typed' | 'self-rated' | 'mixed'
    hintsUsed?: number
    finaleSegment?: 1 | 2 | 3 | 4
    skillScores?: Record<string, number>
  }
}
