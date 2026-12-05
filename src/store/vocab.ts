import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { idbStorage } from '../lib/idb'
import { enqueue } from '../sync/outbox'
import { applyRound, review, newCard, type Card } from '../lib/leitner'
import type { GameResultEvent } from '../games/shared/score'

export interface WaterSession {
  at: string
  cards: number
  correct: number
}
type State = {
  cards: Record<string, Card>
  sessions: WaterSession[]
  fromRound: (e: GameResultEvent, vocabIds: string[], at: string) => void
  reviewCard: (id: string, correct: boolean, at: string) => void
  endSession: (s: WaterSession) => void
  adoptRemote: (rows: Record<string, Card>) => void
}

const row = (id: string, c: Card) => ({
  item_id: id,
  box: c.box,
  due_at: c.dueAt,
  ever_mastered_at: c.everMasteredAt ?? null,
  correct_count: c.correct,
  miss_count: c.miss,
  last_reviewed_at: c.lastReviewedAt,
})

export const useVocab = create<State>()(
  persist(
    (set, get) => ({
      cards: {},
      sessions: [],
      fromRound: (e, vocabIds, at) => {
        const missed = new Set(e.mistakes.flatMap((m) => m.vocabIds ?? []))
        const before = get().cards
        const next = applyRound(before, vocabIds, missed, at)
        set({ cards: next })
        for (const id of Object.keys(next))
          if (next[id] !== before[id])
            void enqueue({ table: 'vocab_mastery', row: row(id, next[id]) })
      },
      reviewCard: (id, correct, at) => {
        const c = review(get().cards[id] ?? newCard(at), correct, at)
        set((s) => ({ cards: { ...s.cards, [id]: c } }))
        void enqueue({ table: 'vocab_mastery', row: row(id, c) })
      },
      endSession: (s) => set((st) => ({ sessions: [...st.sessions, s] })),
      adoptRemote: (rows) =>
        set((s) => {
          const next = { ...s.cards }
          for (const [id, r] of Object.entries(rows)) {
            const p = next[id]
            if (!p || Date.parse(r.lastReviewedAt) > Date.parse(p.lastReviewedAt))
              next[id] = { ...r, everMasteredAt: p?.everMasteredAt ?? r.everMasteredAt }
          }
          return { cards: next }
        }),
    }),
    { name: 'vocab', storage: createJSONStorage(() => idbStorage) },
  ),
)
