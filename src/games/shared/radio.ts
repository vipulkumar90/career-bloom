import type { KeyboardEvent } from 'react'

const STEP: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

/** onKeyDown for a `radiogroup` of buttons: arrows select the next enabled option, as native radios do. */
export function radioKeys(e: KeyboardEvent<HTMLElement>) {
  const step = STEP[e.key]
  if (!step || e.altKey || e.ctrlKey || e.metaKey) return
  const radios = [...e.currentTarget.querySelectorAll<HTMLElement>('[role=radio]:not(:disabled)')]
  const i = radios.indexOf(e.target as HTMLElement)
  if (i < 0) return // another button inside the group
  e.preventDefault()
  const next = radios[(i + step + radios.length) % radios.length]
  next.focus()
  next.click()
}
