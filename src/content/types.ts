export type GameId = 'say-it' | 'leaf-match' | 'session-choices' | 'sentence-garden'
export type LessonId = `c${1 | 2 | 3 | 4 | 5 | 6}-l${number}`

export interface Vocab {
  id: string // v-<lemma>
  en: string
  ja: string
}

export type Speaker = 'rowan' | 'companion' | 'player' | 'client' | 'narrator'
export interface DialogueLine {
  who: Speaker
  name?: string // shown instead of the generic speaker label, e.g. 'Ripple' or 'Tansy' on a client line
  en: string // may contain {{player}} {{companion}} {{town}} {{office}}
  ja?: string
}

export interface SayItItem {
  id: string
  text: string
  ja: string
  contextJa?: string
  accept?: string[]
  focusWords?: string[]
  vocabIds?: string[]
  tipJa?: string
}
export interface SayItContent {
  gameId: 'say-it'
  lessonId: LessonId
  items: SayItItem[]
  intro?: string
}

export interface LeafMatchPair {
  id: string
  vocabId: string
  en: string
  ja: string
  picture?: string
}
export interface LeafMatchContent {
  gameId: 'leaf-match'
  lessonId: LessonId
  mode: 'en-ja' | 'picture-word' | 'audio-word'
  reveal: 'open' | 'hidden'
  pairs: LeafMatchPair[]
}

export interface SGBase {
  id: string
  ja: string
  grammarTag: string
  vocabIds?: string[]
}
export interface SGOrderItem extends SGBase {
  mode: 'order'
  answer: string
  acceptAlso?: string[]
}
export interface SGGapItem extends SGBase {
  mode: 'gap'
  before: string
  after: string
  answer: string
  options: string[]
}
export interface SGFixItem extends SGBase {
  mode: 'fix'
  sentence: string
  errorIndex: number
  correction: string
  fixOptions: string[]
}
export type SentenceGardenItem = SGOrderItem | SGGapItem | SGFixItem
export interface SentenceGardenContent {
  gameId: 'sentence-garden'
  lessonId: LessonId
  items: SentenceGardenItem[]
}

export type SkillTag =
  | 'rapport'
  | 'active-listening'
  | 'open-question'
  | 'empathy'
  | 'self-understanding' // Ch2: interests and strengths
  | 'life-roles' // Ch3
  | 'work-understanding' // Ch4: job information, trying things
  | 'decision-support' // Ch5: values, options, goals
  | 'action-support' // Ch6: action, chance, follow-up
export interface SessionChoice {
  id: string
  text: string
  quality: 'best' | 'good' | 'poor'
  skills: SkillTag[]
  antiPatterns?: string[]
  why_ja: string
  clientReaction: string
  clientReaction_ja?: string
}
export interface SessionTurn {
  id: string
  clientLine: string
  clientLine_ja: string
  choices: SessionChoice[]
  vocabIds?: string[]
}
export interface SessionChoicesContent {
  gameId: 'session-choices'
  lessonId: LessonId
  clientId: string
  clientName: string
  scoredSkills: SkillTag[]
  closingLine: string
  closingLine_ja: string
  turns: SessionTurn[]
}

export type RoundContent =
  SayItContent | LeafMatchContent | SentenceGardenContent | SessionChoicesContent

export interface LessonMeta {
  id: LessonId
  titleEn: string
  titleJa: string
  topicJa: string // short line for the today card
  bubbleJa: string // companion line on the home map
  games: GameId[] // one entry per round, in order
}

export interface BonusEpisode {
  id: string
  title: string
  titleJa: string
  /** Lesson that must be complete before the episode opens (storyline.md reward rung rule). */
  availableAfter: string
  lines: DialogueLine[]
}

export interface Chapter {
  n: 1 | 2 | 3 | 4 | 5 | 6
  island: string
  /** Goal line of each Session Day part: words, speaking, session, notes. */
  segmentGoals: [string, string, string, string]
  /** Lines on the promotion screen: what changed after this chapter's finale. */
  unlocks: string[]
  /** The 8 lessons in order; the last one is Session Day. */
  lessons: LessonContent[]
  bonus: BonusEpisode[]
}

export interface LessonContent extends LessonMeta {
  intro: DialogueLine[]
  vocab: Vocab[]
  rounds: RoundContent[]
  outro?: DialogueLine[]
}
