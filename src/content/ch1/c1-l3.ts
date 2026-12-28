import type { LessonContent } from '../types'
import { SESSION } from './sessions'

// Generated from lessons.md + storyline.md. Say-it JA, sentence JA and session explanations are planner-written: native read needed.
// Dialogue lines without a storyline gloss show English only. Leaf decks use en-ja (picture and audio modes need art/audio work).
export const c1l3: LessonContent = {
  id: 'c1-l3',
  titleEn: 'First Client',
  titleJa: 'はじめての相談者',
  topicJa: 'ていねいな声かけ',
  bubbleJa: 'はじめてのお客さんだ。どきどきするね！',
  games: ['say-it', 'session-choices', 'leaf-match'],
  intro: [
    {
      who: 'narrator',
      en: 'Clover peeks in, holding a paper bag of flour. Her ears are down.',
      ja: 'クローバーが、小麦粉の紙ぶくろを抱えて、そっとのぞきこむ。耳が下がっている。',
    },
    {
      who: 'player',
      en: "Hello! Welcome to {{office}}. I'm {{player}}.",
      ja: 'こんにちは！ {{office}}へようこそ。{{player}}です。',
    },
    { who: 'client', en: "H-hello. I'm Clover.", ja: 'こ、こんにちは。クローバーです。' },
    {
      who: 'player',
      en: 'Nice to meet you, Clover. Please have a seat. How can I help you today?',
      ja: 'はじめまして、クローバーさん。どうぞ、おかけください。今日はどうされましたか？',
    },
    {
      who: 'client',
      en: "I'm fine. Really, I'm fine.",
      ja: 'だいじょうぶです。本当に、だいじょうぶ。',
    },
    {
      who: 'client',
      en: 'Um… I start work at the bakery next week.',
      ja: '来週からパン屋で働き始めるんです。',
    },
    { who: 'player', en: 'Could you tell me a little more?', ja: 'もう少し教えてもらえますか？' },
    {
      who: 'client',
      en: "I like baking. But I'm shy. Talking to customers is scary.",
      ja: 'パンを焼くのは好きです。でも、はずかしがりやで。お客さんと話すのがこわいんです。',
    },
    {
      who: 'companion',
      en: 'Why is talking scary? Talking is just words.',
      ja: '話すのが、どうしてこわいの？ 話すって、ただのことばだよ。',
    },
    {
      who: 'player',
      en: "For some people, it's hard. That's OK.",
      ja: 'むずかしいと感じる人もいるんだよ。それでいいの。',
    },
  ],
  vocab: [
    { id: 'v-client', en: 'client', ja: '相談者・クライアント' },
    { id: 'v-help', en: 'help', ja: '助ける・手伝う' },
    { id: 'v-worry', en: 'worry', ja: '心配ごと' },
    { id: 'v-problem', en: 'problem', ja: '問題' },
    { id: 'v-question', en: 'question', ja: '質問' },
    { id: 'v-ask', en: 'ask', ja: 'たずねる' },
    { id: 'v-tell', en: 'tell', ja: '話す・伝える' },
    { id: 'v-seat', en: 'seat', ja: '座席（have a seat = お座りください）' },
    { id: 'v-shy', en: 'shy', ja: '恥ずかしがりの' },
    { id: 'v-polite', en: 'polite', ja: 'ていねいな' },
    { id: 'v-kind', en: 'kind', ja: 'やさしい' },
    { id: 'v-first-time', en: 'first time', ja: '初めて' },
  ],
  rounds: [
    {
      gameId: 'say-it',
      lessonId: 'c1-l3',
      items: [
        {
          id: 'c1-l3-say-01',
          text: 'Hello. Please come in.',
          ja: 'こんにちは。どうぞお入りください。',
          contextJa: 'お客さんを迎えるとき',
          vocabIds: ['v-hello'],
        },
        {
          id: 'c1-l3-say-02',
          text: 'Please have a seat.',
          ja: 'どうぞお座りください。',
          contextJa: '席をすすめるとき',
          vocabIds: ['v-seat'],
        },
        {
          id: 'c1-l3-say-03',
          text: 'How can I help you today?',
          ja: '今日はどうされましたか？',
          contextJa: '相談を始めるとき',
          vocabIds: ['v-help', 'v-today'],
        },
        {
          id: 'c1-l3-say-04',
          text: 'Is this your first time here?',
          ja: 'ここは初めてですか？',
          contextJa: '初めての人にたずねるとき',
          vocabIds: ['v-first-time'],
        },
        {
          id: 'c1-l3-say-05',
          text: 'Could you tell me a little more?',
          ja: 'もう少し教えてもらえますか？',
          contextJa: '話をもっと聞きたいとき',
          accept: ['Can you tell me a little more?'],
          vocabIds: ['v-tell', 'v-more'],
        },
        {
          id: 'c1-l3-say-06',
          text: 'Take your time.',
          ja: 'ゆっくりで大丈夫ですよ。',
          contextJa: '緊張している人に',
        },
      ],
    },
    SESSION['c1-l3'],
    {
      gameId: 'leaf-match',
      lessonId: 'c1-l3',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        { id: 'c1-l3-leaf-01', vocabId: 'v-client', en: 'client', ja: '相談者・クライアント' },
        { id: 'c1-l3-leaf-02', vocabId: 'v-help', en: 'help', ja: '助ける・手伝う' },
        { id: 'c1-l3-leaf-03', vocabId: 'v-worry', en: 'worry', ja: '心配ごと' },
        { id: 'c1-l3-leaf-04', vocabId: 'v-problem', en: 'problem', ja: '問題' },
        { id: 'c1-l3-leaf-05', vocabId: 'v-question', en: 'question', ja: '質問' },
        { id: 'c1-l3-leaf-06', vocabId: 'v-shy', en: 'shy', ja: '恥ずかしがりの' },
      ],
    },
  ],
}
