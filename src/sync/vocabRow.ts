import type { Card } from '../lib/leitner'

export const cardToRow = (id: string, c: Card) => ({
  item_id: id,
  box: c.box,
  due_at: c.dueAt,
  ever_mastered_at: c.everMasteredAt ?? null,
  correct_count: c.correct,
  miss_count: c.miss,
  last_reviewed_at: c.lastReviewedAt,
})

export const rowToCard = (r: Record<string, unknown>): Card => ({
  box: r.box as Card['box'],
  dueAt: r.due_at as string,
  everMasteredAt: (r.ever_mastered_at as string | null) ?? undefined,
  correct: r.correct_count as number,
  miss: r.miss_count as number,
  lastReviewedAt: r.last_reviewed_at as string,
})

/**
 * Two copies of one word (this device and the server). The copy with more reviews behind it sets the
 * box, so a card made before the first pull never beats real mastery, and a real miss still counts.
 */
export function mergeCard(a: Card, b: Card): Card {
  const more = a.correct + a.miss - (b.correct + b.miss)
  const win =
    more > 0 || (!more && Date.parse(a.lastReviewedAt) >= Date.parse(b.lastReviewedAt)) ? a : b
  const mastered = [a.everMasteredAt, b.everMasteredAt].filter((t) => t !== undefined)
  return {
    ...win,
    correct: Math.max(a.correct, b.correct),
    miss: Math.max(a.miss, b.miss),
    everMasteredAt: mastered.sort((x, y) => Date.parse(x) - Date.parse(y))[0],
  }
}
