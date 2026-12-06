import { useCallback, useEffect, useRef } from 'react'

/** Counts only the time the game is active: stops while paused or while a flagged phase is open. */
export function useActiveTimer(paused: boolean) {
  const total = useRef(0)
  const since = useRef<number | null>(null)
  useEffect(() => {
    if (!paused) since.current = performance.now()
    return () => {
      if (since.current !== null) total.current += performance.now() - since.current
      since.current = null
    }
  }, [paused])
  const elapsed = useCallback(
    () =>
      Math.round(total.current + (since.current !== null ? performance.now() - since.current : 0)),
    [],
  )
  /** Start counting from zero again (restart / retry). */
  const reset = useCallback(() => {
    total.current = 0
    if (since.current !== null) since.current = performance.now()
  }, [])
  return [elapsed, reset] as const
}
