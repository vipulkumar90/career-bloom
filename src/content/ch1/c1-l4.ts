import type { LessonContent } from '../types'
import { SESSION } from './sessions'

// Generated from lessons.md + storyline.md. Say-it JA, sentence JA and session explanations are planner-written: native read needed.
// Dialogue lines without a storyline gloss show English only. Leaf decks use en-ja (picture and audio modes need art/audio work).
export const c1l4: LessonContent = {
  id: 'c1-l4',
  titleEn: 'Just Listen',
  titleJa: 'まずは聴こう',
  topicJa: 'あいづちと傾聴',
  bubbleJa: '今日はじっくり聴いてみよう！',
  games: ['say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Same afternoon. Rowan has made mint tea. Clover is talking more slowly now.',
      ja: '同じ日の午後。ローワンおばさんがミントティーをいれてくれた。クローバーは、さっきよりゆっくり話している。',
    },
    {
      who: 'client',
      en: 'Yesterday I practiced. I said "Good morning" to a duck. My voice was very small.',
      ja: 'きのう練習したの。アヒルさんに「おはよう」って言った。声がすごく小さかった。',
    },
    { who: 'player', en: 'I see.', ja: 'そうなんですね。' },
    { who: 'client', en: "The duck didn't hear me.", ja: 'アヒルさんには聞こえなかったの。' },
    { who: 'player', en: 'Oh, that sounds hard.', ja: 'ああ、それはつらいですね。' },
    {
      who: 'client',
      en: 'Yes! And then I dropped a bun.',
      ja: 'そう！それから、パンを落としちゃったの。',
    },
    { who: 'player', en: 'Mm-hm. And then?', ja: 'うん、うん。それで？' },
    {
      who: 'companion',
      en: 'You are not giving answers. But she is talking more!',
      ja: '答えを言っていないのに、クローバーがどんどん話してる！',
    },
    { who: 'rowan', en: 'Silence is also listening.', ja: '黙っていることも「聴く」ことなのよ。' },
  ],
  vocab: [
    { id: 'v-listen', en: 'listen', ja: '聴く' },
    { id: 'v-hear', en: 'hear', ja: '聞こえる・聞く' },
    { id: 'v-understand', en: 'understand', ja: '理解する' },
    { id: 'v-story', en: 'story', ja: '話' },
    { id: 'v-hard', en: 'hard', ja: '大変な' },
    { id: 'v-difficult', en: 'difficult', ja: '難しい' },
    { id: 'v-really', en: 'really', ja: '本当に' },
    { id: 'v-nod', en: 'nod', ja: 'うなずく' },
    { id: 'v-smile', en: 'smile', ja: 'ほほえむ' },
    { id: 'v-voice', en: 'voice', ja: '声' },
    { id: 'v-eye-contact', en: 'eye contact', ja: 'アイコンタクト' },
    { id: 'v-rapport', en: 'rapport', ja: 'ラポール（信頼関係）' },
    { id: 'v-active-listening', en: 'active listening', ja: '傾聴' },
  ],
  rounds: [
    {
      gameId: 'say-it',
      lessonId: 'c1-l4',
      items: [
        { id: 'c1-l4-say-01', text: 'I see.', ja: 'なるほど。', contextJa: 'あいづちを打つとき' },
        {
          id: 'c1-l4-say-02',
          text: 'I see. And then?',
          ja: 'なるほど。それで？',
          contextJa: '続きをうながすとき',
        },
        {
          id: 'c1-l4-say-03',
          text: 'That sounds hard.',
          ja: 'それは大変そうですね。',
          contextJa: 'つらい話を聴いたとき',
          accept: ['That sounds difficult.'],
          vocabIds: ['v-hard'],
        },
        {
          id: 'c1-l4-say-04',
          text: 'I understand.',
          ja: 'わかります。',
          contextJa: '理解を伝えるとき',
          vocabIds: ['v-understand'],
        },
        {
          id: 'c1-l4-say-05',
          text: 'Really? Please go on.',
          ja: '本当に？どうぞ続けてください。',
          contextJa: '驚きとともに続きをうながすとき',
          vocabIds: ['v-really'],
        },
        {
          id: 'c1-l4-say-06',
          text: 'Thank you for your story.',
          ja: 'お話しくださってありがとうございます。',
          contextJa: '話を聴き終えたとき',
          vocabIds: ['v-story'],
        },
      ],
    },
    SESSION['c1-l4'],
  ],
}
