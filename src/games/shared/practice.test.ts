import { describe, expect, it } from 'vitest'
import { keepMissed, showGiven } from './practice'

describe('practice helpers', () => {
  const list = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
  it('keeps only missed items in content order', () => {
    const m = [
      { itemId: 'c', kind: 'skipped' as const },
      { itemId: 'a', kind: 'mismatch' as const },
    ]
    expect(keepMissed(list, m).map((x) => x.id)).toEqual(['a', 'c'])
    expect(keepMissed(list, [])).toEqual([])
  })
  it('hides given when identical to expected', () => {
    expect(showGiven({ expected: 'I am Ken.', given: 'i am ken. ' })).toBe(false)
    expect(showGiven({ expected: 'I am Ken.', given: 'I is Ken.' })).toBe(true)
    expect(showGiven({ expected: 'x' })).toBe(false)
  })
})
