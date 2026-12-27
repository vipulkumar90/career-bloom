import { getMany, setMany } from 'idb-keyval'
import { idbGet, key } from '../lib/idb'
import { useProfile } from './profile'
import { useProgress } from './progress'
import { useSeen } from './seen'
import { useVocab } from './vocab'

const STORES = [useProfile, useProgress, useVocab, useSeen]
const OWNER = key('owner')
let chain: Promise<unknown> = Promise.resolve()

/**
 * Makes the local data belong to `uid`. When another account used this device, its data is set
 * aside under its own id (and comes back if it signs in again), so accounts never mix.
 */
export function claimDevice(uid: string): Promise<void> {
  const run = chain.then(async () => {
    const owner = await idbGet<string>(OWNER)
    if (owner === uid) return
    if (!owner) return setMany([[OWNER, uid]]) // first sign-in, or data from before owners were stored
    const names = STORES.map((s) => key(s.persist.getOptions().name!))
    const current = await getMany<string | undefined>(names)
    const saved = await getMany<string | undefined>(names.map((n) => `${n}@${uid}`))
    // One transaction: a crash leaves either the old account or the new one, never a mix.
    await setMany([
      ...names.map((n, i): [string, unknown] => [`${n}@${owner}`, current[i]]),
      ...names.map((n, i): [string, unknown] => [
        n,
        saved[i] ?? JSON.stringify({ state: STORES[i].getInitialState(), version: 0 }),
      ]),
      [OWNER, uid],
    ])
    await reloadStores()
  })
  chain = run.catch(() => undefined)
  return run
}

/** Re-reads all stores from disk, for example after another window of the app wrote to them. */
export const reloadStores = () => Promise.all(STORES.map((s) => s.persist.rehydrate()))
