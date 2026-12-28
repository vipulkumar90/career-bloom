import type { Chapter } from '../types'
import { c5l1 } from './c5-l1'
import { c5l2 } from './c5-l2'
import { c5l3 } from './c5-l3'
import { c5l4 } from './c5-l4'
import { c5l5 } from './c5-l5'
import { c5l6 } from './c5-l6'
import { c5l7 } from './c5-l7'
import { c5l8 } from './c5-l8'

export const chapter5: Chapter = {
  n: 5,
  island: 'Mistpeak Ridge',
  segmentGoals: [
    '決めるためのことばを、もう一度たしかめよう。',
    '二つの道をいっしょに歩くための質問を、声に出そう。',
    '大切なものを見つける手伝いをして、小さな目標につなげよう。',
    'ヘーゼルさんの相談のまとめを、英語で書こう。',
  ],
  unlocks: [
    'タンジーに自分の机ができた。{{player}}は正式に、研修生のメンターになった。',
    '{{companion}}も先輩として、いっしょにタンジーを支えることになった。',
    '頂上の港、ランタン・ベイへの橋がかかった。',
  ],
  lessons: [c5l1, c5l2, c5l3, c5l4, c5l5, c5l6, c5l7, c5l8],
  bonus: [
    {
      id: 'bonus-c5-a',
      title: "Tansy's First Question",
      titleJa: 'タンジーの最初の質問',
      availableAfter: 'c5-l1',
      lines: [
        {
          who: 'narrator',
          en: 'Evening in the mountain office. Tansy sits on one side of the table. {{companion}} sits on the other side, under a white towel.',
          ja: '山の相談室の夕方。テーブルのこちら側にタンジー。向こう側には、白いタオルをかぶった{{companion}}。',
        },
        {
          who: 'companion',
          en: 'Hello. I am a client. I am a cloud, and I have a worry.',
          ja: 'こんにちは。ぼくは相談者です。雲です。悩みがあります。',
        },
        {
          who: 'client',
          name: 'Tansy',
          en: "Welcome! What's your name? What's your worry? Is it rain? Do you like rain? Have you tried being a smaller cloud?",
          ja: 'ようこそ！ お名前は？ お悩みは？ 雨のことですか？ 雨は好きですか？ 小さい雲になってみたことは？',
        },
        { who: 'companion', en: '…I forgot my worry.', ja: '…悩みを忘れちゃった。' },
        {
          who: 'client',
          name: 'Tansy',
          en: "Oh no. I broke the cloud. I'm terrible at this, {{player}}.",
          ja: 'どうしよう。雲をこわしちゃった。わたし、全然だめです、{{player}}さん。',
        },
        {
          who: 'player',
          en: 'Aunt Rowan always told me one good thing first. So here is yours: you really wanted to know. I could hear it.',
          ja: 'ローワンおばさんは、いつも最初にいいところを一つ言ってくれたの。だから、タンジーのいいところ。本当に知りたいと思ってた。ちゃんと伝わったよ。',
        },
        {
          who: 'player',
          en: 'Now try one question. Only one. Then count to five, and let it be quiet.',
          ja: 'じゃあ、質問を一つだけしてみて。一つだけね。そのあと五つ数えて、静かなままにしておくの。',
        },
        {
          who: 'client',
          name: 'Tansy',
          en: 'What… what is it like to be a cloud?',
          ja: '雲でいるのは…どんな感じですか？',
        },
        {
          who: 'narrator',
          en: 'One. Two. Three. Tansy holds her tail with both paws. Four. Five.',
          ja: '一、二、三。タンジーは両手でしっぽをにぎっている。四、五。',
        },
        {
          who: 'companion',
          en: 'I float over everyone, and I see so many things. Sometimes I want someone to look up and say hello.',
          ja: 'みんなの上にうかんで、いろんなものを見てるんだ。ときどき、だれかに見上げてもらって、「こんにちは」って言ってほしくなる。',
        },
        { who: 'client', name: 'Tansy', en: '…Hello, cloud.', ja: '…こんにちは、雲さん。' },
        {
          who: 'companion',
          en: "{{player}}, that wasn't in my plan. I think it was a real answer.",
          ja: '{{player}}、今の、考えてたせりふじゃないんだ。ほんとの答えだったみたい。',
        },
      ],
    },
    {
      id: 'bonus-c5-b',
      title: 'The Fork in the Cloud Path',
      titleJa: '雲の道の分かれ道',
      availableAfter: 'c4-l8',
      lines: [
        {
          who: 'narrator',
          en: 'Behind a wet rock on Mistpeak, there is a trail which is not on the map. {{player}} and {{companion}} follow it into the cloud.',
          ja: 'ミストピークのぬれた岩のうしろに、地図にない小道がある。{{player}}と{{companion}}は、雲の中へ入っていく。',
        },
        {
          who: 'companion',
          en: 'A fork! And a sign. "Left: fast. Right: beautiful."',
          ja: '分かれ道だ！ 看板もある。「左は、はやい道。右は、きれいな道」',
        },
        {
          who: 'player',
          en: "We're not in a hurry. Let's go right.",
          ja: '急いでないし、右に行こう。',
        },
        {
          who: 'narrator',
          en: 'The path goes through a garden of small white flowers. Then it goes through some deep mud.',
          ja: '道は小さな白い花の庭を通りぬける。それから、深いどろの中も通りぬける。',
        },
        {
          who: 'companion',
          en: "The sign didn't say anything about mud.",
          ja: 'どろのことは、看板に書いてなかったよ。',
        },
        {
          who: 'player',
          en: 'Beautiful things have mud sometimes. Look, another fork.',
          ja: 'きれいなものにも、どろはあるよ。ほら、また分かれ道。',
        },
        {
          who: 'narrator',
          en: 'This sign has no arrows. It only asks, "What would you never give up?"',
          ja: 'この看板には矢印がない。ただ、こう聞いている。「絶対に手放さないものは？」',
        },
        {
          who: 'companion',
          en: 'Speed? No. Being right? …No. I know! Asking "why". If I couldn\'t ask "why", I wouldn\'t be me.',
          ja: 'はやさ？ ちがう。正しいこと？ …ちがう。わかった！ 「なぜ」って聞くこと。それができなかったら、ぼくじゃなくなっちゃう。',
        },
        {
          who: 'player',
          en: 'Mine is the quiet moment after a question, when someone starts to think.',
          ja: 'わたしは、質問のあとの静かな時間かな。相手が考えはじめる、あの瞬間。',
        },
        {
          who: 'narrator',
          en: 'The cloud opens a little. Both paths go to the same high place, and the whole sea is shining below.',
          ja: '雲が少し晴れる。二つの道は、同じ高い場所に続いていた。下には、海がいちめんに光っている。',
        },
        {
          who: 'companion',
          en: "So the sign didn't need our answer?",
          ja: 'じゃあ、看板はぼくたちの答えがいらなかったの？',
        },
        {
          who: 'player',
          en: 'No. I think we did.',
          ja: 'うん。答えが必要だったのは、わたしたちのほうかもね。',
        },
      ],
    },
  ],
}
