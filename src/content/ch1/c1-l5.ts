import type { LessonContent } from '../types'
import { SESSION } from './sessions'

// Generated from lessons.md + storyline.md. Say-it JA, sentence JA and session explanations are planner-written: native read needed.
// Dialogue lines without a storyline gloss show English only. Leaf decks use en-ja (picture and audio modes need art/audio work).
export const c1l5: LessonContent = {
  id: 'c1-l5',
  titleEn: 'Open the Door',
  titleJa: '心のドアをひらく質問',
  topicJa: 'オープンクエスチョン',
  bubbleJa: '今日はオープンクエスチョンだよ!',
  games: ['sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: '{{companion}} draws two doors on the greenhouse glass with its antenna: a small one that says YES/NO and a big round one that says WHAT/HOW.',
      ja: '{{companion}}がアンテナで、温室のガラスに二つのドアを描く。YES/NOと書いた小さなドアと、WHAT/HOWと書いた大きな丸いドアだ。',
    },
    {
      who: 'companion',
      en: 'Question one: "Do you like baking?" She can say only yes or no. Small door.',
      ja: '質問その一。「パンを焼くのは好きですか？」 答えは「はい」か「いいえ」だけ。小さなドアだね。',
    },
    { who: 'player', en: "That's a closed question.", ja: 'それは「閉じた質問」だね。' },
    { who: 'companion', en: 'Question two?', ja: 'じゃあ、質問その二は？' },
    {
      who: 'player',
      en: '"What do you like about baking?"',
      ja: '「パンを焼くことの、どんなところが好きですか？」',
    },
    {
      who: 'client',
      en: 'Oh! I like the smell in the morning. And when bread rises, I feel calm.',
      ja: 'ああ！ 朝のにおいが好きです。それに、パンがふくらむと、気持ちが落ち着きます。',
    },
    {
      who: 'player',
      en: 'Tell me more about the morning.',
      ja: '朝のことを、もっと聞かせてください。',
    },
    {
      who: 'client',
      en: 'The bakery is quiet before customers come…',
      ja: 'お客さんが来る前のパン屋は静かで…。',
    },
    {
      who: 'companion',
      en: 'Big door! Many words came out!',
      ja: '大きなドア！言葉がたくさん出てきた！',
    },
    {
      who: 'rowan',
      en: 'Closed questions check facts. Open questions invite stories.',
      ja: '閉じた質問は事実の確認、開いた質問は話を引き出すのよ。',
    },
  ],
  vocab: [
    { id: 'v-open-question', en: 'open question', ja: '開かれた質問' },
    { id: 'v-closed-question', en: 'closed question', ja: '閉ざされた質問' },
    { id: 'v-answer', en: 'answer', ja: '答え・答える' },
    { id: 'v-more', en: 'more', ja: 'もっと' },
    { id: 'v-example', en: 'example', ja: '例' },
    { id: 'v-detail', en: 'detail', ja: '詳しいこと' },
    { id: 'v-usually', en: 'usually', ja: 'ふだん' },
    { id: 'v-often', en: 'often', ja: 'よく' },
    { id: 'v-sometimes', en: 'sometimes', ja: 'ときどき' },
    { id: 'v-every-day', en: 'every day', ja: '毎日' },
    { id: 'v-weekend', en: 'weekend', ja: '週末' },
    { id: 'v-free-time', en: 'free time', ja: '自由な時間' },
  ],
  rounds: [
    {
      gameId: 'sentence-garden',
      lessonId: 'c1-l5',
      items: [
        {
          id: 'c1-l5-sg-01',
          mode: 'order',
          ja: '週末はふだん何をしますか？',
          grammarTag: 'frequency-adverb',
          answer: 'What do you usually do on weekends?',
          acceptAlso: ['On weekends what do you usually do?'],
        },
        {
          id: 'c1-l5-sg-02',
          mode: 'order',
          ja: 'それについてどう感じますか？',
          grammarTag: 'wh-question',
          answer: 'How do you feel about that?',
        },
        {
          id: 'c1-l5-sg-03',
          mode: 'order',
          ja: 'それについてもっと教えてください。',
          grammarTag: 'imperative',
          answer: 'Tell me more about that.',
        },
        {
          id: 'c1-l5-sg-04',
          mode: 'fix',
          ja: '仕事は好きですか？',
          grammarTag: 'yes-no-question',
          sentence: 'Do you likes your work?',
          errorIndex: 2,
          correction: 'like',
          fixOptions: ['like', 'to like', 'liked'],
        },
        {
          id: 'c1-l5-sg-05',
          mode: 'fix',
          ja: '週末は何をしますか？',
          grammarTag: 'wh-question',
          sentence: 'What does you do on weekends?',
          errorIndex: 1,
          correction: 'do',
          fixOptions: ['do', 'is', 'are'],
        },
        {
          id: 'c1-l5-sg-06',
          mode: 'fix',
          ja: 'パン作りは好きですか？',
          grammarTag: 'yes-no-question',
          sentence: 'Are you like baking?',
          errorIndex: 0,
          correction: 'Do',
          fixOptions: ['Do', 'Is', 'Can'],
        },
      ],
    },
    SESSION['c1-l5'],
  ],
}
