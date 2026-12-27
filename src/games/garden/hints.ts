/** Hints used on one item: 0 none, 1 nudge, 2 narrow, 3 answer shown (games.md 6.8). */
export type HintLevel = 0 | 1 | 2 | 3

/** games.md 6.5: points for an item solved on check number `checks` (1-based). */
export function itemScore(checks: number, hint: HintLevel): number {
  if (hint === 3) return 20
  const base = [100, 60, 30][checks - 1] ?? 30
  return hint === 2 ? Math.min(base, 70) : base
}

/** Options the narrowing hint removes, so the answer and at most one untried wrong option remain. */
export function narrowOut(options: string[], answer: string, tried: string[]): string[] {
  return options.filter((o) => o !== answer && !tried.includes(o)).slice(1)
}
