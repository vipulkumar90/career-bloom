import type { LessonMeta } from './types'

// Order and round counts are locked in lessons.md (rounds: 2/2/3/2/2/3/3/4).
export const LESSONS: LessonMeta[] = [
  {
    id: 'c1-l1',
    titleEn: 'Welcome to the Isles',
    titleJa: 'ようこそ、島へ',
    topicJa: 'あいさつと自己紹介',
    bubbleJa: 'はじめまして！いっしょに英語を始めよう！',
    games: ['say-it', 'leaf-match'],
  },
  {
    id: 'c1-l2',
    titleEn: 'Opening the Office',
    titleJa: '相談室をひらこう',
    topicJa: '場所とものの説明',
    bubbleJa: '机がひとつ、いすがふたつ。相談室の準備だよ！',
    games: ['leaf-match', 'sentence-garden'],
  },
  {
    id: 'c1-l3',
    titleEn: 'First Client',
    titleJa: 'はじめての相談者',
    topicJa: 'ていねいな声かけ',
    bubbleJa: 'はじめてのお客さんだ。どきどきするね！',
    games: ['say-it', 'session-choices', 'leaf-match'],
  },
  {
    id: 'c1-l4',
    titleEn: 'Just Listen',
    titleJa: 'まずは聴こう',
    topicJa: 'あいづちと傾聴',
    bubbleJa: '今日はじっくり聴いてみよう！',
    games: ['say-it', 'session-choices'],
  },
  {
    id: 'c1-l5',
    titleEn: 'Open the Door',
    titleJa: '心のドアをひらく質問',
    topicJa: 'オープンクエスチョン',
    bubbleJa: '今日はオープンクエスチョンだよ!',
    games: ['sentence-garden', 'session-choices'],
  },
  {
    id: 'c1-l6',
    titleEn: 'Feelings Garden',
    titleJa: '気持ちの庭',
    topicJa: '気持ちのことば',
    bubbleJa: '気持ちの庭に、お花がいっぱい咲いてるよ！',
    games: ['leaf-match', 'sentence-garden', 'say-it'],
  },
  {
    id: 'c1-l7',
    titleEn: 'The Robot Who Wants a New Job',
    titleJa: '新しい仕事がほしいロボット',
    topicJa: '仕事の話を聴く',
    bubbleJa: 'ギアウェルさん、新しい仕事を探してるんだって。',
    games: ['sentence-garden', 'leaf-match', 'session-choices'],
  },
  {
    id: 'c1-l8',
    titleEn: 'Session Day',
    titleJa: 'セッションデー（第1章フィナーレ）',
    topicJa: '第1章の総まとめ',
    bubbleJa: 'いよいよセッションデー。ぼく、ちょっと緊張してる…',
    games: ['leaf-match', 'say-it', 'session-choices', 'sentence-garden'],
  },
]

export const lessonMeta = (id: string) => LESSONS.find((l) => l.id === id)
