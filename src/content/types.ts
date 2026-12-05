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

// session-choices content type arrives next.
export type RoundContent = SayItContent | LeafMatchContent | SentenceGardenContent

export interface LessonMeta {
  id: LessonId
  titleEn: string
  titleJa: string
  topicJa: string // short line for the today card
  bubbleJa: string // companion line on the home map
  games: GameId[] // one entry per round, in order
}

export interface LessonContent extends LessonMeta {
  intro: DialogueLine[]
  vocab: Vocab[]
  rounds: RoundContent[]
  outro?: DialogueLine[]
}
