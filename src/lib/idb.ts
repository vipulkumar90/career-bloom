import { get, set, del } from 'idb-keyval'
import type { StateStorage } from 'zustand/middleware'

// All keys carry the cb- prefix (shared-origin rule).
export const key = (k: string) => `cb-${k}`

export const idbStorage: StateStorage = {
  getItem: async (name) => (await get<string>(key(name))) ?? null,
  setItem: (name, value) => set(key(name), value),
  removeItem: (name) => del(key(name)),
}

export { get as idbGet, set as idbSet }
