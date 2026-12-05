// progression.md section 5: five Leitner boxes. Pure functions; the store wraps them.
import { studyDay } from './xp'

export const INTERVAL_DAYS = [1, 2, 4, 8, 16] as const // index = box - 1
export type Box = 1 | 2 | 3 | 4 | 5

export interface Card {
  box: Box
  dueAt: string
  everMasteredAt?: string
  correct: number
  miss: number
  lastReviewedAt: string
}

const DAY = 86_400_000
const addDays = (iso: string, d: number) => new Date(Date.parse(iso) + d * DAY).toISOString()

export const newCard = (now: string): Card => ({
  box: 1,
  dueAt: addDays(now, 1),
  correct: 0,
  miss: 0,
  lastReviewedAt: now,
})

/** Review result: right moves up one box (box 5 stays), a miss moves down one box (never below 1) and is due tomorrow. */
export function review(card: Card, correct: boolean, now: string): Card {
  if (correct) {
    const box = Math.min(5, card.box + 1) as Box
    return {
      ...card,
      box,
      dueAt: addDays(now, INTERVAL_DAYS[box - 1]),
      correct: card.correct + 1,
      lastReviewedAt: now,
      everMasteredAt: card.everMasteredAt ?? (box === 5 ? now : undefined),
    }
  }
  const box = Math.max(1, card.box - 1) as Box
  return { ...card, box, dueAt: addDays(now, 1), miss: card.miss + 1, lastReviewedAt: now }
}

/** A lesson round touching `vocabIds`: new words enter box 1; a due word not yet reviewed today gets its result counted. */
export function applyRound(
  cards: Record<string, Card>,
  vocabIds: string[],
  missed: Set<string>,
  now: string,
): Record<string, Card> {
  const next = { ...cards }
  const today = studyDay(Date.parse(now))
  for (const id of new Set(vocabIds)) {
    const c = next[id]
    if (!c) next[id] = newCard(now)
    else if (
      Date.parse(c.dueAt) <= Date.parse(now) &&
      studyDay(Date.parse(c.lastReviewedAt)) !== today
    )
      next[id] = review(c, !missed.has(id), now)
  }
  return next
}

/** Due cards, most overdue first then lowest box. */
export function dueQueue(cards: Record<string, Card>, now: number, limit: number): string[] {
  return Object.entries(cards)
    .filter(([, c]) => Date.parse(c.dueAt) <= now)
    .sort(([, a], [, b]) => Date.parse(a.dueAt) - Date.parse(b.dueAt) || a.box - b.box)
    .slice(0, limit)
    .map(([id]) => id)
}

export const masteredCount = (cards: Record<string, Card>) =>
  Object.values(cards).filter((c) => c.everMasteredAt).length
