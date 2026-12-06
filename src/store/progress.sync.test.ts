import { beforeEach, describe, expect, it } from 'vitest'
import { useProgress, logToRow, type LoggedResult } from './progress'

const r = (id: string, at: string): LoggedResult => ({
  id,
  at,
  lessonId: 'c1-l1',
  roundIndex: 0,
  gameId: 'say-it',
  score: 80,
  leaves: 2,
  durationMs: 1000.4,
  mistakes: [],
})

describe('result log sync', () => {
  beforeEach(() => useProgress.setState({ log: [] }))
  it('adoptLog merges by id and keeps time order', () => {
    useProgress.setState({ log: [r('b', '2026-12-02T00:00:00Z')] })
    useProgress
      .getState()
      .adoptLog([r('a', '2026-12-01T00:00:00Z'), r('b', '2026-12-02T00:00:00Z')])
    expect(useProgress.getState().log.map((l) => l.id)).toEqual(['a', 'b'])
  })
  it('logToRow maps to column names and rounds duration', () => {
    expect(logToRow(r('a', '2026-12-01T00:00:00Z'))).toMatchObject({
      id: 'a',
      played_at: '2026-12-01T00:00:00Z',
      duration_ms: 1000,
      meta: null,
    })
  })
})
