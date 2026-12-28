import type { BonusEpisode } from '../types'

export const bonus: BonusEpisode[] = [
  {
    id: 'bonus-c3-a',
    title: "Clover's Little Brothers",
    titleJa: 'クローバーの弟たち',
    availableAfter: 'c3-l5',
    lines: [
      {
        who: 'narrator',
        en: "Six in the evening. The bakery is closed, but it isn't quiet.",
        ja: '夕方の六時。パン屋は閉まっているのに、ちっとも静かじゃない。',
      },
      {
        who: 'client',
        name: 'Clover',
        en: "Basil, homework! Dill, that's not a pillow. That's dough! …Where is Chive?",
        ja: 'バジル、宿題！ ディル、それは枕じゃないの。パン生地！ …チャイブはどこ？',
      },
      {
        who: 'narrator',
        en: 'Small white footprints go across the floor and into the flour sack.',
        ja: '小さな白い足あとが、床を横切って、小麦粉の袋の中へ続いている。',
      },
      {
        who: 'client',
        name: 'Dill',
        en: 'Clover, are you the baker now, or are you our sister?',
        ja: 'お姉ちゃん、今はパン屋さん？ それとも、ぼくたちのお姉ちゃん？',
      },
      {
        who: 'client',
        name: 'Clover',
        en: "Both! That's why the soup is in the oven and the bread is in the pot.",
        ja: '両方よ！ だから、スープがオーブンに入ってて、パンがお鍋に入ってるの。',
      },
      {
        who: 'narrator',
        en: 'Everyone looks at the pot. The pot makes a strange sound.',
        ja: 'みんなが鍋を見る。鍋が、変な音を立てる。',
      },
      {
        who: 'client',
        name: 'Basil',
        en: "There are two hooks by the door. Give me the baker's hat.",
        ja: 'ドアのところに、フックが二つあるよ。パン屋の帽子、貸して。',
      },
      {
        who: 'narrator',
        en: 'He hangs it up. "One hat at a time," he says. "Now you\'re only our sister."',
        ja: 'バジルは帽子をかける。「帽子は、一度に一つだけ。これで、ただのお姉ちゃんだよ。」',
      },
      { who: 'client', name: 'Clover', en: 'For how long?', ja: 'いつまで？' },
      { who: 'client', name: 'Basil', en: 'For one dinner.', ja: '夕ごはんのあいだだけ。' },
      {
        who: 'narrator',
        en: 'The orders are still on the table. Clover looks at them, and then she sits down with her brothers.',
        ja: '注文書は、まだテーブルの上。クローバーはそれを見て、それから弟たちといっしょに座る。',
      },
      {
        who: 'client',
        name: 'Clover',
        en: 'This is the worst soup I have ever made. Who wants more?',
        ja: 'これ、今まで作った中で、いちばんひどいスープね。おかわりする人？',
      },
    ],
  },
  {
    id: 'bonus-c3-b',
    title: 'Night Market at the Harbor',
    titleJa: '港の夜市',
    availableAfter: 'c2-l8',
    lines: [
      {
        who: 'narrator',
        en: 'The new bridge ends in soft lantern light. Tonight there is a night market at Tidepool Harbor.',
        ja: '新しい橋の先に、ちょうちんのやわらかい明かり。今夜、タイドプール・ハーバーでは夜市が開かれている。',
      },
      {
        who: 'companion',
        en: '{{player}}, every shop has lanterns! But that crab has three. Why?',
        ja: '{{player}}、どのお店にもちょうちんがあるよ！ でも、あのカニさんのは三つ。なんで？',
      },
      {
        who: 'client',
        name: 'Crab',
        en: 'The red one is for my shop. The blue one is for my twins. The yellow one is for Tuesday night.',
        ja: '赤いのは、店のちょうちん。青いのは、うちのふたごの。黄色いのは、火曜の夜のです。',
      },
      {
        who: 'player',
        en: 'What do you do on Tuesday night?',
        ja: '火曜の夜は、何をするんですか？',
      },
      { who: 'client', name: 'Crab', en: 'I dance. Sideways!', ja: 'おどるんです。横歩きで！' },
      {
        who: 'narrator',
        en: 'Next door, an old cat fixes a net under one small green lantern.',
        ja: 'となりでは、年をとったネコが、小さな緑のちょうちん一つの下で、網を直している。',
      },
      {
        who: 'client',
        name: 'Cat',
        en: 'I had five, a long time ago. It was very bright, and I was very sleepy.',
        ja: '昔は、五つ持っていたの。とても明るくて、とても眠かったわ。',
      },
      {
        who: 'companion',
        en: 'And now you only have one. Is that sad?',
        ja: '今は一つだけなんだね。それって、さびしい？',
      },
      {
        who: 'client',
        name: 'Cat',
        en: "No. It's a good one. I can see my hands.",
        ja: 'いいえ。いい明かりよ。自分の手が、よく見えるもの。',
      },
      {
        who: 'narrator',
        en: 'On the way home, {{companion}} looks down at the dark water. A small round light looks back.',
        ja: '帰り道、{{companion}}が暗い水をのぞきこむ。小さな丸い光が、こちらを見ている。',
      },
      {
        who: 'companion',
        en: 'Oh! I have a light, too. What is mine for?',
        ja: 'あ！ ぼくにも明かりがある。ぼくのは、何のための明かりかな？',
      },
      {
        who: 'player',
        en: "I don't know yet. Let's walk slowly.",
        ja: 'まだわからない。ゆっくり歩こう。',
      },
    ],
  },
]
