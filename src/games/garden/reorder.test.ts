import { describe, expect, it } from 'vitest'
import { insertIndex, placeAt } from './reorder'

const b = (left: number, top = 0) => ({ left, right: left + 40, top, bottom: top + 40 })

describe('placeAt', () => {
  const l = [{ id: 1 }, { id: 2 }, { id: 3 }]
  it('reorders within the list', () => {
    expect(placeAt(l, { id: 1 }, 2).map((x) => x.id)).toEqual([2, 3, 1])
    expect(placeAt(l, { id: 3 }, 0).map((x) => x.id)).toEqual([3, 1, 2])
  })
  it('inserts a new item and clamps', () => {
    expect(placeAt(l, { id: 9 }, 1).map((x) => x.id)).toEqual([1, 9, 2, 3])
    expect(placeAt(l, { id: 9 }, 99).map((x) => x.id)).toEqual([1, 2, 3, 9])
    expect(placeAt(l, { id: 9 }, -4).map((x) => x.id)).toEqual([9, 1, 2, 3])
  })
  it('does not mutate', () => {
    placeAt(l, { id: 1 }, 2)
    expect(l.map((x) => x.id)).toEqual([1, 2, 3])
  })
})

describe('insertIndex', () => {
  const boxes = [b(0), b(50), b(100)]
  it('finds the slot on one line', () => {
    expect(insertIndex(boxes, 5, 20)).toBe(0)
    expect(insertIndex(boxes, 45, 20)).toBe(1)
    expect(insertIndex(boxes, 400, 20)).toBe(3)
  })
  it('handles wrapped lines', () => {
    const w = [b(0), b(50), b(0, 60)]
    expect(insertIndex(w, 500, 20)).toBe(2)
    expect(insertIndex(w, 5, 100)).toBe(2)
    expect(insertIndex(w, 500, 200)).toBe(3)
  })
  it('empty row', () => expect(insertIndex([], 5, 5)).toBe(0))
})
