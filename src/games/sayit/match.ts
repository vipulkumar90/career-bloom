// Spec: games.md 3.6. Pure functions, tested in match.test.ts.
const SENTINEL = 'zztokenzz'

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, 'can not'],
  [/\bcannot\b/g, 'can not'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\blet's\b/g, 'let us'],
  [/\bi'm\b/g, 'i am'],
  [/\b(you|we|they)'re\b/g, '$1 are'],
  [/\b(it|that|what|there|here|how|he|she)'s\b/g, '$1 is'],
  [/\b(i|you|we|they)'ve\b/g, '$1 have'],
  [/\b(i|you|he|she|it|we|they)'ll\b/g, '$1 will'],
  [/\b(i|you|he|she|it|we|they)'d\b/g, '$1 would'],
  [/n't\b/g, ' not'],
]

const SPELLING: Record<string, string> = {
  ok: 'okay',
  colour: 'color',
  favourite: 'favorite',
  centre: 'center',
  mr: 'mister',
  mrs: 'missus',
  ms: 'miz',
  dr: 'doctor',
  etc: 'et cetera',
}
const FILLERS = new Set(['um', 'uh', 'er', 'erm', 'ah', 'hmm', 'mm'])

const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
]
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const ORD_IRREG: Record<string, string> = {
  one: 'first',
  two: 'second',
  three: 'third',
  five: 'fifth',
  eight: 'eighth',
  nine: 'ninth',
  twelve: 'twelfth',
}

function below100(n: number): string {
  if (n < 20) return ONES[n]
  const t = TENS[Math.floor(n / 10)]
  return n % 10 ? `${t} ${ONES[n % 10]}` : t
}
export function numberToWords(n: number): string {
  if (n < 100) return below100(n)
  if (n < 1000) {
    const r = n % 100
    return `${ONES[Math.floor(n / 100)]} hundred${r ? ' ' + below100(r) : ''}`
  }
  const r = n % 1000
  return `${below100(Math.floor(n / 1000))} thousand${r ? ' ' + numberToWords(r) : ''}`
}
function ordinal(n: number): string {
  const words = below100(n).split(' ')
  const last = words[words.length - 1]
  words[words.length - 1] =
    ORD_IRREG[last] ?? (last.endsWith('y') ? last.slice(0, -1) + 'ieth' : last + 'th')
  return words.join(' ')
}

function numbersToWords(s: string): string {
  return s
    .replace(/\b(\d{1,2}):(\d{2})\b/g, (_m, h: string, mm: string) =>
      mm === '00'
        ? `${numberToWords(+h)} o'clock`
        : `${numberToWords(+h)} ${mm[0] === '0' ? 'oh ' + numberToWords(+mm[1]) : numberToWords(+mm)}`,
    )
    .replace(/\b(\d{1,2})(st|nd|rd|th)\b/g, (m, d: string) =>
      +d >= 1 && +d <= 31 ? ordinal(+d) : m,
    )
    .replace(/(\d+)\s*%/g, (_m, d: string) => `${numberToWords(+d)} percent`)
    .replace(/\b\d{1,4}\b/g, (d) => numberToWords(+d))
}

/** Normalized tokens. `target` marks {{tokens}} with a sentinel; `heard` drops fillers. */
export function normalize(text: string, kind: 'target' | 'heard'): string[] {
  let s = text
  if (kind === 'target') s = s.replace(/\{\{\w+\}\}/g, ` ${SENTINEL} `)
  s = s.normalize('NFKC').toLowerCase()
  s = s.replace(/[’‘‛´`＇]/g, "'")
  s = s.replace(/[-–—/]/g, ' ')
  for (const [re, rep] of CONTRACTIONS) s = s.replace(re, rep)
  s = numbersToWords(s)
  s = s.replace(/[^a-z0-9' ]/g, ' ').replace(/'/g, '')
  let tokens = s.split(/\s+/).filter(Boolean)
  tokens = tokens.flatMap((t) => (SPELLING[t] ?? t).split(' '))
  if (kind === 'heard') tokens = tokens.filter((t) => !FILLERS.has(t))
  return tokens
}

function lev(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
  return dp[a.length][b.length]
}
const near = (a: string, b: string, threshold: number) =>
  1 - lev(a, b) / Math.max(a.length, b.length) >= threshold

export type WordStatus = 'match' | 'near' | 'miss'
export interface MatchResult {
  score: number
  words: { token: string; status: WordStatus }[]
}

/** Score one target against one heard string. Returns null when nothing was heard. */
export function matchScore(target: string, heard: string, nearThreshold = 0.7): MatchResult | null {
  const rawTarget = normalize(target, 'target')
  const H = normalize(heard, 'heard')
  if (H.length === 0) return null

  // Remove sentinels from T and remember which gaps they leave free for inserted heard words.
  const T: string[] = []
  const gapFree: boolean[] = [false]
  for (const t of rawTarget) {
    if (t === SENTINEL) gapFree[T.length] = true
    else {
      T.push(t)
      gapFree[T.length] = gapFree[T.length] ?? false
    }
  }
  if (T.length === 0) throw new Error(`target has no scoreable words: ${target}`)

  const n = T.length
  const m = H.length
  const dp = Array.from({ length: n + 1 }, () => Array<number>(m + 1).fill(Infinity))
  dp[0][0] = 0
  const subCost = (a: string, b: string) => (a === b ? 0 : near(a, b, nearThreshold) ? 0.5 : 1)
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      if (i > 0) dp[i][j] = Math.min(dp[i][j], dp[i - 1][j] + 1)
      if (j > 0) dp[i][j] = Math.min(dp[i][j], dp[i][j - 1] + (gapFree[i] ? 0 : 0.5))
      if (i > 0 && j > 0)
        dp[i][j] = Math.min(dp[i][j], dp[i - 1][j - 1] + subCost(T[i - 1], H[j - 1]))
    }
  }
  const d = dp[n][m]
  // Backtrace for per-word status.
  const words: MatchResult['words'] = T.map((token) => ({ token, status: 'miss' as WordStatus }))
  let i = n
  let j = m
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + subCost(T[i - 1], H[j - 1])) {
      const c = subCost(T[i - 1], H[j - 1])
      words[i - 1].status = c === 0 ? 'match' : c === 0.5 ? 'near' : 'miss'
      i--
      j--
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) i--
    else j--
  }
  return { score: Math.min(100, Math.max(0, Math.round(100 * (1 - d / n)))), words }
}

/** Best result over every recognizer alternative x every accepted target (games.md 3.6). */
export function bestMatch(
  targets: string[],
  heards: string[],
  nearThreshold = 0.7,
): (MatchResult & { target: string; heard: string }) | null {
  let best: (MatchResult & { target: string; heard: string }) | null = null
  for (const target of targets)
    for (const heard of heards) {
      const r = matchScore(target, heard, nearThreshold)
      if (r && (!best || r.score > best.score)) best = { ...r, target, heard }
    }
  return best
}
