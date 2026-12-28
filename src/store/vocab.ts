import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { idbStorage } from '../lib/idb'
import { enqueue } from '../sync/outbox'
import { applyRound, review, newCard, type Card } from '../lib/leitner'
import { studyDay } from '../lib/xp'
import { cardToRow, mergeCard } from '../sync/vocabRow'
import type { GameResultEvent } from '../games/shared/score'

export interface WaterSession {
  /** Made on this device when it is stored. Sessions from before syncing get one at the next pull. */
  id?: string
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
  adoptSessions: (rows: WaterSession[]) => void
}

/** A watering session as an xp_events row: `ref` holds right/total, and created_at is when it ended. */
export const sessionToRow = (s: WaterSession) => ({
  id: s.id,
  source: 'watering',
  ref: `${s.correct}/${s.cards}`,
  amount: 3 * s.correct + (s.cards - s.correct),
  study_day: new Date(studyDay(Date.parse(s.at)) * 86_400_000).toISOString().slice(0, 10),
  created_at: s.at,
})

export function rowToSession(r: Record<string, unknown>): WaterSession[] {
  const m = /^(\d+)\/(\d+)$/.exec(String(r.ref))
  if (!m) return []
  const at = new Date(r.created_at as string).toISOString()
  return [{ id: r.id as string, at, cards: Number(m[2]), correct: Number(m[1]) }]
}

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
            void enqueue({ table: 'vocab_mastery', row: cardToRow(id, next[id]) })
      },
      reviewCard: (id, correct, at) => {
        const c = review(get().cards[id] ?? newCard(at), correct, at)
        set((s) => ({ cards: { ...s.cards, [id]: c } }))
        void enqueue({ table: 'vocab_mastery', row: cardToRow(id, c) })
      },
      endSession: (s) => {
        const own = { ...s, id: crypto.randomUUID() }
        set((st) => ({ sessions: [...st.sessions, own] }))
        void enqueue({ table: 'xp_events', row: sessionToRow(own) })
      },
      adoptRemote: (rows) =>
        set((s) => {
          const next = { ...s.cards }
          for (const [id, r] of Object.entries(rows)) {
            next[id] = next[id] ? mergeCard(next[id], r) : r
          }
          return { cards: next }
        }),
      adoptSessions: (rows) =>
        set((s) => {
          // One person cannot end two sessions in the same millisecond, so the time identifies one.
          const all = new Map(rows.map((r) => [r.at, r]))
          for (const own of s.sessions)
            if (!all.has(own.at))
              all.set(own.at, own.id ? own : { ...own, id: crypto.randomUUID() })
          return { sessions: [...all.values()].sort((a, b) => a.at.localeCompare(b.at)) }
        }),
    }),
    { name: 'vocab', storage: createJSONStorage(() => idbStorage) },
  ),
)
