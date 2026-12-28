import { create } from 'zustand'

/** Account whose saved data has fully arrived in this app load. Until then the local medals are incomplete. */
export const usePulled = create<{ uid: string | null }>(() => ({ uid: null }))
