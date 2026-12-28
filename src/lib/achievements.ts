// achievements.md: the medals that can be derived from the local result log today.
// Not built yet (need watering, streak weeks, rest leaves or a 14-day gap): first-watering, watering-100,
// first-mastered, mastered-10, mastered-50, streak-3, streak-8, rest-well, welcome-back, never-give-up,
// rowan-memory. Rewards (story unlocks) are not wired yet.
import type { LoggedResult } from '../store/progress'
import { CHAPTERS, LESSONS } from '../content/lessons'
import { getLesson } from '../content'
import { computeXp, jstHour, studyDay, studyWeek } from './xp'
import { computeStreak } from './streak'

export type Tier = 'bronze' | 'silver' | 'gold'
export type Category =
  'lessons' | 'levels' | 'speaking' | 'perfect' | 'vocab' | 'games' | 'streaks' | 'hidden'

export interface Achievement {
  id: string
  ja: string
  en: string
  desc: string
  condition: string
  tier: Tier
  category: Category
  hidden?: boolean
  hint?: string
}

export const CATEGORIES: { id: Category; ja: string }[] = [
  { id: 'lessons', ja: 'レッスンと章' },
  { id: 'levels', ja: 'レベル' },
  { id: 'streaks', ja: 'つづけて学ぶ' },
  { id: 'speaking', ja: 'スピーキング' },
  { id: 'perfect', ja: 'パーフェクト' },
  { id: 'vocab', ja: 'ことば' },
  { id: 'games', ja: 'ゲーム' },
  { id: 'hidden', ja: 'ひみつ' },
]

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    ja: '最初の一歩',
    en: 'First Step',
    desc: 'シードリング島に到着したよ。',
    condition: '第1章のレッスン1をクリア',
    tier: 'bronze',
    category: 'lessons',
  },
  {
    id: 'first-client',
    ja: 'はじめての相談',
    en: 'First Client',
    desc: 'はじめての相談者を助けたよ。',
    condition: '第1章のレッスン3をクリア',
    tier: 'bronze',
    category: 'lessons',
  },
  {
    id: 'promotion-day',
    ja: '昇進の日',
    en: 'Promotion Day',
    desc: 'アシスタントコンサルタントになったよ。',
    condition: '第1章のレッスン8（セッションデー）をクリア',
    tier: 'gold',
    category: 'lessons',
  },
  {
    id: 'full-bloom-c1',
    ja: '満開のシードリング島',
    en: 'Seedling Isle in Full Bloom',
    desc: '島のすべてのステップが花ひらいたよ。',
    condition: '第1章の全ラウンドで葉っぱ3枚',
    tier: 'gold',
    category: 'lessons',
  },
  {
    id: 'level-3',
    ja: '小さな芽',
    en: 'Little Seedling',
    desc: '成長中だよ。',
    condition: 'レベル3に到達',
    tier: 'bronze',
    category: 'levels',
  },
  {
    id: 'level-4',
    ja: 'ぐんぐん成長',
    en: 'Growing Fast',
    desc: '第1島の半分まで来たよ。',
    condition: 'レベル4に到達',
    tier: 'silver',
    category: 'levels',
  },
  {
    id: 'level-5',
    ja: '枝を広げて',
    en: 'Branching Out',
    desc: '次の島へ行く準備ができたよ。',
    condition: 'レベル5に到達',
    tier: 'silver',
    category: 'levels',
  },
  {
    id: 'level-10',
    ja: '大きな木',
    en: 'Tall Tree',
    desc: 'どっしり安定した大きな木。',
    condition: 'レベル10に到達',
    tier: 'gold',
    category: 'levels',
  },
  {
    id: 'rank-certified',
    ja: 'キャリアコンサルタント誕生',
    en: 'Certified!',
    desc: '見習いから、いちばん上のランクまでのぼったよ。',
    condition: '第6章のセッションデーをクリア',
    tier: 'gold',
    category: 'levels',
  },
  {
    id: 'goal-week',
    ja: '今週もよくできました',
    en: 'Goal Week',
    desc: '週の目標を達成したよ。',
    condition: '終わった週で、目標の日数だけ学習',
    tier: 'bronze',
    category: 'streaks',
  },
  {
    id: 'first-words',
    ja: 'はじめての声',
    en: 'First Words',
    desc: 'ここでの最初の英語スピーキング。',
    condition: 'マイクで話すラウンドを1回クリア',
    tier: 'bronze',
    category: 'speaking',
  },
  {
    id: 'clear-voice',
    ja: 'はっきり届いた',
    en: 'Clear Voice',
    desc: 'とてもクリアに届いたよ。',
    condition: 'マイクで話して葉っぱ3枚',
    tier: 'silver',
    category: 'speaking',
  },
  {
    id: 'perfect-echo',
    ja: 'ぴったりエコー',
    en: 'Perfect Echo',
    desc: 'クリアな声を3回。',
    condition: '話すラウンドで90点以上を3回',
    tier: 'silver',
    category: 'speaking',
  },
  {
    id: 'steady-voice',
    ja: '安定した声',
    en: 'Steady Voice',
    desc: '第1章をとおして安定したスピーキング。',
    condition: '第1章の5つのスピーキングで、すべて70点以上、平均80点以上',
    tier: 'gold',
    category: 'speaking',
  },
  {
    id: 'clean-round',
    ja: 'ノーミス',
    en: 'Clean Round',
    desc: '全部、一回で正解。',
    condition: '最初のプレイでミスなしのラウンド',
    tier: 'bronze',
    category: 'perfect',
  },
  {
    id: 'perfect-lesson',
    ja: '満点レッスン',
    en: 'Perfect Lesson',
    desc: '完璧なレッスン。',
    condition: '1つのレッスンの全ラウンドで葉っぱ3枚',
    tier: 'silver',
    category: 'perfect',
  },
  {
    id: 'perfect-session-day',
    ja: '完璧なセッション',
    en: 'Perfect Session Day',
    desc: '完璧な相談セッション。',
    condition: '第1章のセッションデーの4ラウンドすべてで葉っぱ3枚',
    tier: 'gold',
    category: 'perfect',
  },
  {
    id: 'first-watering',
    ja: 'はじめての水やり',
    en: 'First Watering',
    desc: 'ことばが、はじめての水をもらったよ。',
    condition: '5枚以上のカードで水やり',
    tier: 'bronze',
    category: 'vocab',
  },
  {
    id: 'watering-100',
    ja: 'じょうろ名人',
    en: 'Watering Pro',
    desc: '100枚のカードを復習したよ。',
    condition: '水やりカードを合計100枚',
    tier: 'silver',
    category: 'vocab',
  },
  {
    id: 'first-mastered',
    ja: 'はじめてのマスター',
    en: 'First Mastered',
    desc: '根づいたことばができたよ。',
    condition: 'ことばを1つマスター',
    tier: 'silver',
    category: 'vocab',
  },
  {
    id: 'mastered-10',
    ja: '言葉の花壇',
    en: 'Word Flowerbed',
    desc: '10個のことばが満開だよ。',
    condition: 'ことばを10個マスター',
    tier: 'silver',
    category: 'vocab',
  },
  {
    id: 'mastered-50',
    ja: '言葉の森',
    en: 'Word Forest',
    desc: 'ことばの森ができたよ。',
    condition: 'ことばを50個マスター',
    tier: 'gold',
    category: 'vocab',
  },
  {
    id: 'all-four',
    ja: '四つの道',
    en: 'All Four Paths',
    desc: 'すべての種類の練習を試したよ。',
    condition: '4種類のゲームをそれぞれ1回クリア',
    tier: 'bronze',
    category: 'games',
  },
  {
    id: 'perfect-pairs',
    ja: 'ぴったりペア',
    en: 'Perfect Pairs',
    desc: 'まちがいなしでペアをそろえた。',
    condition: '葉っぱマッチでまちがいゼロ',
    tier: 'bronze',
    category: 'games',
  },
  {
    id: 'right-words',
    ja: 'ぴったりの一言',
    en: 'The Right Words',
    desc: 'やさしくて役立つ返事を選べたよ。',
    condition: '相談ゲームで、1回目にベストを15回選ぶ',
    tier: 'silver',
    category: 'games',
  },
  {
    id: 'mistake-finder',
    ja: 'まちがい探し名人',
    en: 'Mistake Finder',
    desc: '文法のまちがいを見つける目。',
    condition: '文の庭の「まちがい探し」を1回目で5回正解',
    tier: 'silver',
    category: 'games',
  },
  {
    id: 'streak-3',
    ja: '3週つづいた',
    en: 'Three Good Weeks',
    desc: '3週連続で目標を達成したよ。',
    condition: '週の目標を3週つづける',
    tier: 'silver',
    category: 'streaks',
  },
  {
    id: 'streak-8',
    ja: '8週の森',
    en: 'Eight-Week Grove',
    desc: '2か月、コツコツ育てたよ。',
    condition: '週の目標を8週つづける',
    tier: 'gold',
    category: 'streaks',
  },
  {
    id: 'never-give-up',
    ja: 'あきらめない',
    en: 'Never Give Up',
    desc: 'もう一度やって、できたよ。',
    condition: '話すラウンドをやり直して70点以上',
    tier: 'bronze',
    category: 'hidden',
    hidden: true,
    hint: '3回目の正直。',
  },
  {
    id: 'rest-well',
    ja: '休むのも大事',
    en: 'Rest Is Part of It',
    desc: 'お休みの週は、葉っぱが守ってくれたよ。',
    condition: 'おやすみの葉がはじめて使われる',
    tier: 'bronze',
    category: 'hidden',
    hidden: true,
    hint: '庭だって休むよ。',
  },
  {
    id: 'rowan-memory',
    ja: '思い出のはじめて',
    en: 'Remember the First Time',
    desc: 'はじめての相談者を、もう一度。',
    condition: '第1章のセッションデーのあと、第1章のレッスン3をもう一度全部クリア',
    tier: 'bronze',
    category: 'hidden',
    hidden: true,
    hint: '昔の思い出が、また咲く…',
  },
  {
    id: 'welcome-back',
    ja: 'おかえり',
    en: 'Welcome Back',
    desc: 'またいつでも来てね。',
    condition: '14日以上あいたあと、また学習',
    tier: 'bronze',
    category: 'hidden',
    hidden: true,
    hint: 'いつでも帰っておいで。',
  },
  {
    id: 'name-giver',
    ja: '名付け親',
    en: 'Name Giver',
    desc: '名前をつけたよ。',
    condition: '相棒の名前を変える',
    tier: 'bronze',
    category: 'hidden',
    hidden: true,
    hint: '名前って大事…',
  },
  {
    id: 'night-owl',
    ja: '夜ふかしフクロウ',
    en: 'Night Owl',
    desc: '星空の下で勉強したよ。',
    condition: '22:00〜3:59にレッスンをクリア',
    tier: 'bronze',
    category: 'hidden',
    hidden: true,
    hint: '星の下で勉強するのはだれ？',
  },
]

export interface Ctx {
  log: LoggedResult[]
  companionName: string
  weeklyGoal: number
  now: number
  sessions?: { at: string; cards: number; correct: number }[]
  cards?: Record<string, { everMasteredAt?: string }>
}
export interface Status {
  earned: boolean
  progress?: { n: number; of: number }
}

const lessonIds = LESSONS.map((l) => l.id)
const roundCount = (id: string) => LESSONS.find((l) => l.id === id)?.games.length ?? 0
// full-bloom-c1 and steady-voice are Chapter 1 medals: later chapters must not change them.
const CH1_ROUNDS = CHAPTERS.find((c) => c.n === 1)!.lessons.flatMap((l) =>
  l.games.map((game, i) => ({ game, key: `${l.id}#${i}` })),
)

function bestPerRound(log: LoggedResult[]) {
  const m = new Map<string, { leaves: number; speech: number | null }>()
  for (const e of log) {
    const k = `${e.lessonId}#${e.roundIndex}`
    const p = m.get(k) ?? { leaves: 0, speech: null }
    const sp = e.gameId === 'say-it' && e.meta?.inputMode === 'speech' ? e.score : null
    m.set(k, {
      leaves: Math.max(p.leaves, e.leaves),
      speech: sp === null ? p.speech : Math.max(p.speech ?? 0, sp),
    })
  }
  return m
}
// A lesson that is not written yet has 0 rounds, and every() on an empty list is true.
const lessonDone = (best: ReturnType<typeof bestPerRound>, id: string) =>
  roundCount(id) > 0 &&
  Array.from({ length: roundCount(id) }, (_, i) => best.has(`${id}#${i}`)).every(Boolean)
const lessonAll3 = (best: ReturnType<typeof bestPerRound>, id: string) =>
  roundCount(id) > 0 &&
  Array.from({ length: roundCount(id) }, (_, i) => best.get(`${id}#${i}`)?.leaves === 3).every(
    Boolean,
  )

const fixCount = (lessonId: string, itemIds: Set<string>) => {
  const l = getLesson(lessonId)
  let n = 0
  for (const r of l?.rounds ?? [])
    if (r.gameId === 'sentence-garden')
      for (const i of r.items) if (i.mode === 'fix' && itemIds.has(i.id)) n++
  return n
}

/** Evaluate every achievement against the log as it stands. */
export function evaluate(ctx: Ctx): Record<string, Status> {
  const { log } = ctx
  const best = bestPerRound(log)
  const out: Record<string, Status> = {}
  const set = (id: string, earned: boolean, progress?: { n: number; of: number }) =>
    (out[id] = { earned, progress: earned ? undefined : progress })

  set('first-step', lessonDone(best, 'c1-l1'))
  set('first-client', lessonDone(best, 'c1-l3'))
  set('promotion-day', lessonDone(best, 'c1-l8'))
  const threes = CH1_ROUNDS.filter((r) => best.get(r.key)?.leaves === 3).length
  set('full-bloom-c1', threes === CH1_ROUNDS.length, { n: threes, of: CH1_ROUNDS.length })
  set('rank-certified', lessonDone(best, 'c6-l8'))

  const { xp, level } = computeXp(log, ctx.sessions)
  for (const [id, lv] of [
    ['level-3', 3],
    ['level-4', 4],
    ['level-5', 5],
    ['level-10', 10],
  ] as const)
    set(id, level >= lv, { n: Math.min(level, lv), of: lv })
  void xp

  // weeks that already closed
  const thisWeek = studyWeek(ctx.now)
  const perWeek = new Map<number, Set<number>>()
  for (const e of log) {
    const t = Date.parse(e.at)
    const w = studyWeek(t)
    ;(perWeek.get(w) ?? perWeek.set(w, new Set()).get(w)!).add(studyDay(t))
  }
  set(
    'goal-week',
    [...perWeek].some(([w, d]) => w < thisWeek && d.size >= ctx.weeklyGoal),
  )

  const speech = log.filter((e) => e.gameId === 'say-it' && e.meta?.inputMode === 'speech')
  set('first-words', speech.length > 0)
  set(
    'clear-voice',
    speech.some((e) => e.leaves === 3),
  )
  const s90 = speech.filter((e) => e.score >= 90).length
  set('perfect-echo', s90 >= 3, { n: s90, of: 3 })
  const sayRounds = CH1_ROUNDS.filter((r) => r.game === 'say-it')
  const sp = sayRounds.map((r) => best.get(r.key)?.speech ?? null)
  const have = sp.filter((v): v is number => v !== null)
  set(
    'steady-voice',
    have.length === sayRounds.length &&
      have.every((v) => v >= 70) &&
      have.reduce((a, b) => a + b, 0) / have.length >= 80,
    { n: have.length, of: sayRounds.length },
  )

  const seen = new Set<string>()
  let clean = false
  for (const e of [...log].sort((a, b) => a.at.localeCompare(b.at))) {
    const k = `${e.lessonId}#${e.roundIndex}`
    if (!seen.has(k) && e.mistakes.length === 0) clean = true
    seen.add(k)
  }
  set('clean-round', clean)
  set(
    'perfect-lesson',
    lessonIds.some((id) => lessonAll3(best, id)),
  )
  set('perfect-session-day', lessonAll3(best, 'c1-l8'))

  const kinds = new Set(log.map((e) => e.gameId))
  set('all-four', kinds.size >= 4, { n: kinds.size, of: 4 })
  set(
    'perfect-pairs',
    log.some((e) => e.gameId === 'leaf-match' && !e.mistakes.some((m) => m.kind === 'mismatch')),
  )

  let firstTryTurns = 0
  let fixFirstTry = 0
  for (const e of log) {
    if (e.gameId === 'session-choices') {
      const turns =
        (
          getLesson(e.lessonId)?.rounds.find((r) => r.gameId === 'session-choices') as
            { turns: unknown[] } | undefined
        )?.turns.length ?? 0
      firstTryTurns += Math.max(0, turns - e.mistakes.length)
    }
    if (e.gameId === 'sentence-garden') {
      const ids = new Set<string>()
      for (const r of getLesson(e.lessonId)?.rounds ?? [])
        if (r.gameId === 'sentence-garden') for (const i of r.items) ids.add(i.id)
      const wrong = new Set(e.mistakes.map((m) => m.itemId))
      fixFirstTry += fixCount(e.lessonId, new Set([...ids].filter((id) => !wrong.has(id))))
    }
  }
  set('right-words', firstTryTurns >= 15, { n: Math.min(firstTryTurns, 15), of: 15 })
  set('mistake-finder', fixFirstTry >= 5, { n: Math.min(fixFirstTry, 5), of: 5 })

  const sessions = (ctx.sessions ?? []).filter((x) => x.cards >= 5)
  set('first-watering', sessions.length > 0)
  const waterCards = (ctx.sessions ?? []).reduce((a, x) => a + x.cards, 0)
  set('watering-100', waterCards >= 100, { n: Math.min(waterCards, 100), of: 100 })
  const mastered = Object.values(ctx.cards ?? {}).filter((c) => c.everMasteredAt).length
  set('first-mastered', mastered >= 1)
  set('mastered-10', mastered >= 10, { n: Math.min(mastered, 10), of: 10 })
  set('mastered-50', mastered >= 50, { n: Math.min(mastered, 50), of: 50 })

  const acts = [
    ...log.map((e) => e.at),
    ...(ctx.sessions ?? []).filter((x) => x.cards >= 5).map((x) => x.at),
  ]
  const streak = computeStreak(acts, ctx.weeklyGoal, ctx.now)
  set('streak-3', streak.bestStreak >= 3, { n: Math.min(streak.bestStreak, 3), of: 3 })
  set('streak-8', streak.bestStreak >= 8, { n: Math.min(streak.bestStreak, 8), of: 8 })
  set('rest-well', !!streak.firstRestUsedAt)
  const times = acts.map((a) => Date.parse(a)).sort((a, b) => a - b)
  set(
    'welcome-back',
    times.some((t, i) => i > 0 && t - times[i - 1] >= 14 * 86_400_000),
  )
  // Never give up: a speech result >= 70 on a round whose earlier best speech score was < 70.
  const bestSp = new Map<string, number>()
  let retried = false
  for (const e of [...log].sort((a, b) => a.at.localeCompare(b.at))) {
    if (e.gameId !== 'say-it' || e.meta?.inputMode !== 'speech') continue
    const k = `${e.lessonId}#${e.roundIndex}`
    const prev = bestSp.get(k)
    if (prev !== undefined && prev < 70 && e.score >= 70) retried = true
    bestSp.set(k, Math.max(prev ?? 0, e.score))
  }
  set('never-give-up', retried)
  // Rowan's memory: after the finale is complete, every round of lesson 3 is played again.
  const sortedLog = [...log].sort((a, b) => a.at.localeCompare(b.at))
  const fin = new Set<number>()
  let finishedAt: string | null = null
  for (const e of sortedLog) {
    if (e.lessonId === 'c1-l8') fin.add(e.roundIndex)
    if (!finishedAt && fin.size >= roundCount('c1-l8')) finishedAt = e.at
  }
  const again = new Set(
    sortedLog
      .filter((e) => finishedAt && e.at > finishedAt && e.lessonId === 'c1-l3')
      .map((e) => e.roundIndex),
  )
  set('rowan-memory', !!finishedAt && again.size >= roundCount('c1-l3'))

  set('name-giver', ctx.companionName.trim() !== '' && ctx.companionName !== 'Sprout')
  // Night owl: a lesson-completing event between 22:00 and 03:59 JST.
  const done = new Set<string>()
  const doneRounds: Record<string, Set<number>> = {}
  let owl = false
  for (const e of [...log].sort((a, b) => a.at.localeCompare(b.at))) {
    const s = (doneRounds[e.lessonId] ??= new Set())
    s.add(e.roundIndex)
    if (!done.has(e.lessonId) && s.size >= roundCount(e.lessonId)) {
      done.add(e.lessonId)
      const h = jstHour(Date.parse(e.at))
      if (h >= 22 || h < 4) owl = true
    }
  }
  set('night-owl', owl)
  return out
}

/** Date each medal was first earned, by replaying the log one event at a time. */
export function earnedDates(ctx: Ctx): Record<string, string> {
  const sorted = [...ctx.log].sort((a, b) => a.at.localeCompare(b.at))
  const dates: Record<string, string> = {}
  for (let i = 1; i <= sorted.length; i++) {
    const st = evaluate({ ...ctx, log: sorted.slice(0, i), now: Date.parse(sorted[i - 1].at) })
    for (const [id, s] of Object.entries(st))
      if (s.earned && !dates[id]) dates[id] = sorted[i - 1].at
  }
  const sess = [...(ctx.sessions ?? [])].sort((a, b) => a.at.localeCompare(b.at))
  const firstW = sess.find((x) => x.cards >= 5)
  if (firstW) dates['first-watering'] = firstW.at
  let total = 0
  for (const x of sess) {
    total += x.cards
    if (total >= 100 && !dates['watering-100']) dates['watering-100'] = x.at
  }
  const md = Object.values(ctx.cards ?? {})
    .flatMap((c) => (c.everMasteredAt ? [c.everMasteredAt] : []))
    .sort()
  if (md[0]) dates['first-mastered'] = md[0]
  if (md[9]) dates['mastered-10'] = md[9]
  if (md[49]) dates['mastered-50'] = md[49]
  const now = evaluate(ctx)
  for (const [id, s] of Object.entries(now))
    if (s.earned && !dates[id]) dates[id] = new Date(ctx.now).toISOString()
  return dates
}
