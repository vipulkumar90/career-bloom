import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { idbStorage } from '../lib/idb'

// Medals the player has already been shown a celebration for. Local only; a new device re-baselines silently.
type State = {
  seen: string[]
  baselined: boolean
  markSeen: (ids: string[]) => void
  baseline: (ids: string[]) => void
}
export const useSeen = create<State>()(
  persist(
    (set) => ({
      seen: [],
      baselined: false,
      markSeen: (ids) => set((s) => ({ seen: [...new Set([...s.seen, ...ids])] })),
      baseline: (ids) => set((s) => ({ seen: [...new Set([...s.seen, ...ids])], baselined: true })),
    }),
    { name: 'medals-seen', storage: createJSONStorage(() => idbStorage) },
  ),
)
