import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { idbStorage } from '../lib/idb'
import { enqueue } from '../sync/outbox'

export const DEFAULT_NAMES = {
  companion: 'Sprout',
  town: 'Mossbrook',
  office: 'Bloom Career Office',
} as const

export type Profile = {
  displayName: string
  companionName: string
  townName: string
  officeName: string
  weeklyGoal: number
  onboarded: boolean
  updatedAt: string
}

type State = Profile & {
  save: (p: Partial<Omit<Profile, 'updatedAt' | 'onboarded'>>) => void
  finishOnboarding: (
    p: Pick<Profile, 'displayName' | 'companionName' | 'townName' | 'officeName'>,
  ) => void
  adopt: (p: Partial<Profile>) => void
}

const clean = (v: string, fallback: string) => v.trim().slice(0, 24) || fallback

export const useProfile = create<State>()(
  persist(
    (set, get) => {
      const push = () => {
        const s = get()
        void enqueue({
          table: 'profiles',
          row: {
            display_name: s.displayName,
            companion_name: s.companionName,
            town_name: s.townName,
            office_name: s.officeName,
            weekly_goal: s.weeklyGoal,
          },
        })
      }
      return {
        displayName: '',
        companionName: DEFAULT_NAMES.companion,
        townName: DEFAULT_NAMES.town,
        officeName: DEFAULT_NAMES.office,
        weeklyGoal: 3,
        onboarded: false,
        updatedAt: new Date(0).toISOString(),
        save: (p) => {
          set({
            ...(p.displayName !== undefined && { displayName: clean(p.displayName, '') }),
            ...(p.companionName !== undefined && {
              companionName: clean(p.companionName, DEFAULT_NAMES.companion),
            }),
            ...(p.townName !== undefined && { townName: clean(p.townName, DEFAULT_NAMES.town) }),
            ...(p.officeName !== undefined && {
              officeName: clean(p.officeName, DEFAULT_NAMES.office),
            }),
            ...(p.weeklyGoal !== undefined && {
              weeklyGoal: Math.min(5, Math.max(1, p.weeklyGoal)),
            }),
            updatedAt: new Date().toISOString(),
          })
          push()
        },
        finishOnboarding: (p) => {
          get().save(p)
          set({ onboarded: true })
        },
        adopt: (p) => set({ ...p, updatedAt: p.updatedAt ?? new Date().toISOString() }),
      }
    },
    { name: 'profile', storage: createJSONStorage(() => idbStorage) },
  ),
)
