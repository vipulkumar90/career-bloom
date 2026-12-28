import { describe, expect, it } from 'vitest'
import {
  currentChapter,
  currentLessonIndex,
  isLessonComplete,
  mergeRound,
  type RoundBest,
} from './progress'
import { CHAPTERS, LESSONS } from '../content/lessons'
import type { GameResultEvent } from '../games/shared/score'

const ev = (score: number, over: Partial<GameResultEvent> = {}): GameResultEvent => ({
  gameId: 'say-it',
  lessonId: 'c1-l1',
  score,
  leaves: score >= 90 ? 3 : score >= 70 ? 2 : 1,
  durationMs: 1000,
  mistakes: [],
  ...over,
})

describe('mergeRound (merge = max, never lowers a best)', () => {
  it('first play records the event and first_try_clean', () => {
    const r = mergeRound(undefined, ev(80), 0, 't1')
    expect(r).toMatchObject({ bestScore: 80, bestLeaves: 2, plays: 1, firstTryClean: true })
  })
  it('a worse replay keeps the best but counts the play', () => {
    const first = mergeRound(undefined, ev(90), 0, 't1')
    const again = mergeRound(first, ev(40), 0, 't2')
    expect(again).toMatchObject({ bestScore: 90, bestLeaves: 3, plays: 2, lastPlayedAt: 't2' })
  })
  it('first_try_clean is set once and not changed by later plays', () => {
    const first = mergeRound(
      undefined,
      ev(60, { mistakes: [{ itemId: 'a', kind: 'mispronounced' }] }),
      0,
      't1',
    )
    expect(first.firstTryClean).toBe(false)
    expect(mergeRound(first, ev(100), 0, 't2').firstTryClean).toBe(false)
  })
  it('speech score only counts speech input', () => {
    const typed = mergeRound(undefined, ev(95, { meta: { inputMode: 'typed' } }), 0, 't1')
    expect(typed.bestSpeechScore).toBeNull()
    const spoken = mergeRound(typed, ev(70, { meta: { inputMode: 'speech' } }), 0, 't2')
    expect(spoken.bestSpeechScore).toBe(70)
    expect(
      mergeRound(spoken, ev(50, { meta: { inputMode: 'speech' } }), 0, 't3').bestSpeechScore,
    ).toBe(70)
  })
})

describe('lesson completion', () => {
  const round = (lessonId: string, roundIndex: number): RoundBest => ({
    lessonId,
    roundIndex,
    gameId: 'say-it',
    bestLeaves: 1,
    bestScore: 50,
    bestSpeechScore: null,
    firstTryClean: false,
    plays: 1,
    firstCompletedAt: 't',
    lastPlayedAt: 't',
  })
  it('is complete only when every round has a result', () => {
    const one = { 'c1-l1#0': round('c1-l1', 0) }
    expect(isLessonComplete(one, 'c1-l1')).toBe(false)
    const both = { ...one, 'c1-l1#1': round('c1-l1', 1) }
    expect(isLessonComplete(both, 'c1-l1')).toBe(true)
  })
  it('current lesson is the first incomplete one', () => {
    expect(currentLessonIndex({})).toBe(0)
    expect(currentLessonIndex({ 'c1-l1#0': round('c1-l1', 0), 'c1-l1#1': round('c1-l1', 1) })).toBe(
      1,
    )
  })
  it('current chapter moves on after a finale and stays on the last one at the end', () => {
    const all = (n: number) =>
      Object.fromEntries(
        LESSONS.slice(0, n).flatMap((l) =>
          l.games.map((_g, i) => [`${l.id}#${i}`, round(l.id, i)] as const),
        ),
      )
    expect(currentChapter({}).n).toBe(1)
    expect(currentChapter(all(8)).n).toBe(CHAPTERS[1]?.n ?? 1)
    expect(currentChapter(all(LESSONS.length))).toBe(CHAPTERS.at(-1))
  })
})
