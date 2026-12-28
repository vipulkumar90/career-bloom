import type { BonusEpisode } from './types'
import { chapter2 } from './ch2'
import { chapter3 } from './ch3'
import { chapter4 } from './ch4'
import { chapter5 } from './ch5'
import { chapter6 } from './ch6'

export const BONUS_EPISODES: BonusEpisode[] = [
  {
    id: 'bonus-c1',
    title: "Clover's First Morning",
    titleJa: 'クローバーのはじめての朝',
    availableAfter: 'c1-l8',
    lines: [
      {
        who: 'narrator',
        en: 'Early morning at the bakery. The oven is warm. Clover holds her apron with both paws.',
        ja: '朝のパン屋さん。オーブンはあたたかい。クローバーは両手でエプロンをにぎっている。',
      },
      {
        who: 'client',
        en: 'Okay, Clover. Today is the day. Be brave.',
        ja: 'よし、クローバー。今日がその日。勇気を出して。',
      },
      {
        who: 'narrator',
        en: 'The door opens. A duck walks in. It is the duck from the park.',
        ja: 'ドアが開く。アヒルが入ってきた。公園で会ったあのアヒルだ。',
      },
      {
        who: 'client',
        en: 'Good morning! Welcome to the bakery.',
        ja: 'おはようございます！ パン屋さんへようこそ。',
      },
      {
        who: 'narrator',
        en: 'The duck smiles. "Good morning! I like your voice."',
        ja: 'アヒルはにっこり。「おはよう！ いい声だね。」',
      },
      {
        who: 'client',
        en: 'Thank you. How can I help you today?',
        ja: 'ありがとうございます。今日は何にしますか？',
      },
      {
        who: 'narrator',
        en: 'The duck buys two warm rolls. Clover says, "Have a nice day!" Her ears are up.',
        ja: 'アヒルはあたたかいパンを二つ買う。クローバーは「すてきな一日を！」と言う。耳は、ぴんと立っている。',
      },
      {
        who: 'client',
        en: 'I did it! I really did it. I want to say thank you.',
        ja: 'できた！ ほんとうにできた。お礼を言いたいな。',
      },
      {
        who: 'narrator',
        en: 'Clover bakes a small bun. She sends it to {{office}} in {{town}}.',
        ja: 'クローバーは小さなパンを焼いて、{{town}}の{{office}}におくる。',
      },
      {
        who: 'companion',
        en: 'A thank-you bun from Clover! It is still warm, {{player}}.',
        ja: 'クローバーからお礼のパンだよ！ まだあたたかいよ、{{player}}。',
      },
      {
        who: 'player',
        en: 'It smells so good. Thank you, Clover.',
        ja: 'いいにおい。ありがとう、クローバー。',
      },
    ],
  },
  {
    id: 'bonus-c1-a',
    title: 'How {{companion}} Woke Up',
    titleJa: '{{companion}}が目をさました日',
    availableAfter: 'c1-l3',
    lines: [
      {
        who: 'narrator',
        en: 'A quiet evening in the greenhouse. {{companion}} sits by the tomato plants. Aunt Rowan pours tea.',
        ja: '温室の静かな夕方。{{companion}}はトマトのそばにいる。ローワンおばさんがお茶をいれる。',
      },
      {
        who: 'companion',
        en: 'Aunt Rowan, how did I wake up?',
        ja: 'ローワンおばさん、ぼくはどうやって目をさましたの？',
      },
      {
        who: 'rowan',
        en: 'It was a spring night. The moon was big. I was in the greenhouse.',
        ja: '春の夜だったよ。月が大きかった。わたしは温室にいたの。',
      },
      {
        who: 'rowan',
        en: 'I heard a small sound. Hmm, hmm, hmm. It was under the roots.',
        ja: '小さな音が聞こえたの。ふんふんふん。根っこの下から。',
      },
      {
        who: 'companion',
        en: 'A sound? What was it?',
        ja: '音？ なんだったの？',
      },
      {
        who: 'rowan',
        en: 'A seed-pod. It was humming. It was warm, like a small sun.',
        ja: 'たねのさや。ハミングしていたの。小さな太陽みたいに、あたたかかった。',
      },
      {
        who: 'companion',
        en: 'Was I afraid?',
        ja: 'ぼく、こわがっていた？',
      },
      {
        who: 'rowan',
        en: 'No. You were curious. You opened one eye and said, "Hello?"',
        ja: 'ううん。好奇心いっぱいだった。片目を開けて「こんにちは？」って言ったの。',
      },
      {
        who: 'companion',
        en: 'That was my first word!',
        ja: 'それが、ぼくの最初のことばなんだ！',
      },
      {
        who: 'rowan',
        en: 'Yes. And then you asked, "Who are you?" Good questions start every story.',
        ja: 'そう。それから「あなたはだれ？」ってきいたの。いい質問から、どんな物語もはじまるのよ。',
      },
    ],
  },
  ...[chapter2, chapter3, chapter4, chapter5, chapter6].flatMap((c) => c.bonus),
]

export const getBonus = (id: string) => BONUS_EPISODES.find((e) => e.id === id)

/** Chapter an episode belongs to, from its id (availableAfter can be the previous chapter's finale). */
export const episodeChapter = (id: string) => Number(/^bonus-c(\d)/.exec(id)?.[1])
