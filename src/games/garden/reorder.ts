export interface Box {
  left: number
  right: number
  top: number
  bottom: number
}

/** Index at which a dragged tile should be inserted, given the other tiles' boxes in reading order. */
export function insertIndex(boxes: Box[], x: number, y: number): number {
  let n = 0
  for (const b of boxes) {
    const before = y > b.bottom || (y >= b.top && x > (b.left + b.right) / 2)
    if (before) n++
    else break
  }
  return n
}

/** Move item `id` to `index` (index counted without the item), adding it if absent. Pure. */
export function placeAt<T extends { id: number }>(list: T[], item: T, index: number): T[] {
  const rest = list.filter((x) => x.id !== item.id)
  const i = Math.max(0, Math.min(index, rest.length))
  return [...rest.slice(0, i), item, ...rest.slice(i)]
}

/**
 * How many leading tiles are planted: the longest prefix where each tile already matches the answer.
 * Tiles after the first wrong one go back to the tray, so planted seeds always sit in their true slots.
 */
export function plantedPrefix(
  row: string[],
  target: string[],
  eq: (a: string, b: string) => boolean,
): number {
  let n = 0
  while (n < row.length && n < target.length && eq(row[n], target[n])) n++
  return n
}
