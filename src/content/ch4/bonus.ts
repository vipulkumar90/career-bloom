import type { BonusEpisode } from '../types'

export const BONUS: BonusEpisode[] = [
  {
    id: 'bonus-c4-a',
    title: "{{companion}}'s Bad Dream",
    titleJa: '{{companion}}のこわい夢',
    availableAfter: 'c3-l8',
    lines: [
      {
        who: 'narrator',
        en: 'It is late at night. The bridge to Circuit Grove opened a few days ago. In {{office}}, something bumps into the teapot.',
        ja: '夜おそく。サーキット・グローブへの橋が開いてから、数日がたった。{{office}}で、何かがティーポットにぶつかる音がする。',
      },
      {
        who: 'player',
        en: '{{companion}}? Why are you awake?',
        ja: '{{companion}}？ どうして起きてるの？',
      },
      {
        who: 'companion',
        en: "I had a dream. I didn't know that I could dream.",
        ja: '夢を見たんだ。ぼくも夢を見るなんて、知らなかった。',
      },
      {
        who: 'player',
        en: 'Tell me about it.',
        ja: '聞かせて。',
      },
      {
        who: 'companion',
        en: 'I was at the bakery, and I made all the bread. Then I was on the ferry, and I carried everyone. I was very fast.',
        ja: 'ぼくはパン屋さんにいて、パンを全部焼いてた。次は渡し船にいて、みんなを運んでた。すごく速かったんだ。',
      },
      {
        who: 'companion',
        en: 'Then I came here. I sat in your chair. And nobody was in town, because nobody had anything to do.',
        ja: 'それから、ここに来た。{{player}}のいすに座ったんだ。町にはだれもいなかった。だれも、することがなくなっちゃったから。',
      },
      {
        who: 'player',
        en: 'That sounds lonely.',
        ja: 'それは、さびしい夢だったね。',
      },
      {
        who: 'companion',
        en: 'It was so quiet. {{player}}, Circuit Grove is full of machines like me. Is the dream going to come true?',
        ja: 'すごく静かだった。{{player}}、サーキット・グローブには、ぼくみたいな機械がいっぱいいるんでしょ。あの夢、本当になっちゃうのかな？',
      },
      {
        who: 'player',
        en: "I don't know the answer. But you didn't enjoy that town. You missed the people.",
        ja: '答えは、わたしにもわからない。でも、{{companion}}はその町が楽しくなかったんだよね。みんながいなくて、さびしかった。',
      },
      {
        who: 'companion',
        en: "I did. I missed Clover's ears. Can I sit next to you for a while?",
        ja: 'うん。クローバーの耳が見たくなった。しばらく、となりにいてもいい？',
      },
      {
        who: 'narrator',
        en: '{{player}} makes one cup of tea and puts two chairs by the window. They wait for the morning together.',
        ja: '{{player}}はお茶を一杯いれて、窓のそばにいすを二つ並べる。二人はいっしょに朝を待つ。',
      },
    ],
  },
  {
    id: 'bonus-c4-b',
    title: "Gearwell's New Badge",
    titleJa: 'ギアウェルの新しいバッジ',
    availableAfter: 'c4-l8',
    lines: [
      {
        who: 'narrator',
        en: 'Opening day at the branch desk in Circuit Grove. Gearwell has a new badge. It says, "Hello, I am Gearwell."',
        ja: 'サーキット・グローブの支店デスク、開店の日。ギアウェルの胸には新しいバッジ。「こんにちは、ギアウェルです」と書いてある。',
      },
      {
        who: 'client',
        name: 'Gearwell',
        en: 'I have prepared a speech. It is four pages long.',
        ja: 'スピーチを用意しました。四ページあります。',
      },
      {
        who: 'companion',
        en: 'Four pages! Um… how do you feel?',
        ja: '四ページ！ えっと…今、どんな気持ち？',
      },
      {
        who: 'client',
        name: 'Gearwell',
        en: "My gears are shaking. I haven't started a new job for thirty years.",
        ja: '歯車がふるえています。新しい仕事を始めるのは、三十年ぶりですから。',
      },
      {
        who: 'narrator',
        en: 'A young mole stops outside the door. She looks at the sign. She looks at her feet. She does not come in.',
        ja: '若いモグラが、ドアの外で立ち止まる。看板を見る。自分の足を見る。入ってこない。',
      },
      {
        who: 'narrator',
        en: 'Gearwell looks at his four pages. Then he puts them under a flower pot, and he goes outside.',
        ja: 'ギアウェルは四ページの原稿を見る。それを植木ばちの下に置いて、外へ出ていく。',
      },
      {
        who: 'client',
        name: 'Gearwell',
        en: 'Hello. It is a little scary the first time. The chair inside makes a terrible noise, but it is very strong.',
        ja: 'こんにちは。初めてのときは、少し怖いですよね。中のいすは、ひどい音がします。でも、とても丈夫ですよ。',
      },
      {
        who: 'client',
        name: 'Mole',
        en: 'Did you… sit in it, too?',
        ja: 'あなたも…座ったんですか？',
      },
      {
        who: 'client',
        name: 'Gearwell',
        en: 'Yes. I came with one line, and I left with five. Do you like flowers? This one needs water. We can do it together.',
        ja: 'ええ。一行だけ持って来て、帰りは五行になっていました。お花は好きですか？ この子に水をあげたいんです。いっしょにやりましょう。',
      },
      {
        who: 'narrator',
        en: 'The mole holds the pot. Gearwell waters it with his copper hand. Then they walk in, side by side.',
        ja: 'モグラが植木ばちを持つ。ギアウェルが、銅の手で水をやる。それから二人は、並んで中へ入っていく。',
      },
      {
        who: 'player',
        en: "{{companion}}, he's watering again.",
        ja: '{{companion}}、ギアウェルさん、また水をやってるね。',
      },
      {
        who: 'companion',
        en: "Yes. But this time, he's talking. And nobody is bored.",
        ja: 'うん。でも今度は、おしゃべりしながらだよ。それに、だれも退屈してない。',
      },
    ],
  },
]
