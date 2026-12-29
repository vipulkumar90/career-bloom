import { afterEach, expect, test, vi } from 'vitest'
import { ping } from './index'

afterEach(() => vi.unstubAllGlobals())

test('a failed ping is reported as a failed run', async () => {
  vi.stubGlobal('fetch', async () => new Response('[]'))
  await expect(ping()).resolves.toBeUndefined()
  vi.stubGlobal('fetch', async () => new Response('paused', { status: 540 }))
  await expect(ping()).rejects.toThrow('540')
})
