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
  /** Sends every field, for a server that has no profile yet. */
  pushAll: () => void
}

const COLUMNS = {
  displayName: 'display_name',
  companionName: 'companion_name',
  townName: 'town_name',
  officeName: 'office_name',
  weeklyGoal: 'weekly_goal',
} as const
const FIELDS = Object.keys(COLUMNS) as (keyof typeof COLUMNS)[]

const toRow = (p: Partial<Profile>) =>
  Object.fromEntries(FIELDS.filter((f) => p[f] !== undefined).map((f) => [COLUMNS[f], p[f]]))

const clean = (v: string, fallback: string) => v.trim().slice(0, 24) || fallback

export const useProfile = create<State>()(
  persist(
    (set, get) => {
      const push = (p: Partial<Profile>) => void enqueue({ table: 'profiles', row: toRow(p) })
      return {
        displayName: '',
        companionName: DEFAULT_NAMES.companion,
        townName: DEFAULT_NAMES.town,
        officeName: DEFAULT_NAMES.office,
        weeklyGoal: 3,
        onboarded: false,
        updatedAt: new Date(0).toISOString(),
        save: (p) => {
          const now = get()
          const next = {
            // An empty name keeps the old one.
            ...(p.displayName !== undefined && {
              displayName: clean(p.displayName, now.displayName),
            }),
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
          }
          // Only real changes are sent, so this device never pushes its old names back.
          const changed = Object.fromEntries(
            Object.entries(next).filter(([k, v]) => v !== now[k as keyof typeof next]),
          )
          if (!Object.keys(changed).length) return
          set({ ...changed, updatedAt: new Date().toISOString() })
          push(changed)
        },
        finishOnboarding: (p) => {
          get().save(p)
          set({ onboarded: true })
          get().pushAll()
        },
        pushAll: () => push(get()),
        adopt: (p) => set({ ...p, updatedAt: p.updatedAt ?? new Date().toISOString() }),
      }
    },
    { name: 'profile', storage: createJSONStorage(() => idbStorage) },
  ),
)
