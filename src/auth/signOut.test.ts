import { expect, test, vi } from 'vitest'

vi.mock('../supabase', () => ({
  getSupabase: async () => ({ auth: { signOut: () => new Promise(() => {}) } }),
}))
import { signOut } from './signOut'
import { AUTH_KEY } from './stored'

test('signs out within 2 s when the server never answers', async () => {
  vi.useFakeTimers()
  localStorage.setItem(AUTH_KEY, '{}')
  const leave = vi.fn()
  void signOut(leave)
  await vi.advanceTimersByTimeAsync(2000)
  expect(localStorage.getItem(AUTH_KEY)).toBeNull()
  expect(leave).toHaveBeenCalledOnce()
  vi.useRealTimers()
})
