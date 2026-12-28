import type { BonusEpisode } from '../types'

export const bonus: BonusEpisode[] = [
  {
    id: 'bonus-c2-a',
    title: 'The First Crossing',
    titleJa: 'はじめての橋',
    availableAfter: 'c1-l8',
    lines: [
      {
        who: 'narrator',
        en: 'The new bridge is still a little soft. It smells like fern.',
        ja: '新しい橋は、まだ少しやわらかい。シダのにおいがする。',
      },
      {
        who: 'companion',
        en: 'One step. Two steps. {{player}}, it moves!',
        ja: '一歩。二歩。{{player}}、橋がゆれるよ！',
      },
      { who: 'player', en: "It's OK. We can walk slowly.", ja: '大丈夫。ゆっくり歩こう。' },
      {
        who: 'narrator',
        en: 'At the end of the bridge there is a small boat. It is full of flowers.',
        ja: '橋の終わりに、小さな舟がある。花でいっぱいだ。',
      },
      {
        who: 'companion',
        en: 'Is it for us? Where is the captain?',
        ja: 'ぼくたちの舟？ 船長さんはどこ？',
      },
      {
        who: 'narrator',
        en: 'The flowers move. A sleepy duck looks up. "Riverbend? Sit down, please. Not on the roses."',
        ja: '花が動く。ねむそうなアヒルが顔を上げる。「リバーベンド？ どうぞ座って。バラの上はだめだよ。」',
      },
      {
        who: 'narrator',
        en: 'The boat goes down the river. On the water, the market ducks wave at them.',
        ja: '舟は川を下っていく。水の上で、市場のアヒルたちが手をふっている。',
      },
      {
        who: 'companion',
        en: "They don't know us. Why do they wave?",
        ja: 'ぼくたちのこと、知らないのに。どうして手をふるの？',
      },
      {
        who: 'player',
        en: 'Maybe they want to say, "Welcome."',
        ja: '「ようこそ」って言いたいのかもね。',
      },
      {
        who: 'companion',
        en: 'Then I want to say it, too. Hello! Hello! Hello!',
        ja: 'じゃあ、ぼくも言いたい。こんにちは！ こんにちは！ こんにちは！',
      },
      {
        who: 'narrator',
        en: '{{companion}} waves its leaf all the way to the village.',
        ja: '{{companion}}は村に着くまでずっと、葉っぱをふっていた。',
      },
    ],
  },
  {
    id: 'bonus-c2-b',
    title: 'The Hexagon Picnic',
    titleJa: '六角形のピクニック',
    availableAfter: 'c2-l8',
    lines: [
      {
        who: 'narrator',
        en: 'A sunny day in the Riverbend meadow. There are six blankets on the grass, one for each corner.',
        ja: 'リバーベンドの草原は、いい天気。草の上に、六つの角の数だけ、六枚のしきものが広げてある。',
      },
      {
        who: 'companion',
        en: 'The game is easy! I say something, and you run to your corner. Ready? "You made lunch today!"',
        ja: 'ルールは簡単！ ぼくが何か言うから、自分の角へ走ってね。いくよ？「今日、お昼ごはんを作った人！」',
      },
      {
        who: 'narrator',
        en: 'Pim runs to Artistic. Mrs. Plume runs to Social. Little Duck stops between two blankets.',
        ja: 'ピムは芸術的へ走る。プルーム先生は社会的へ。リトルダックは、二枚のしきものの間で止まる。',
      },
      {
        who: 'client',
        name: 'Little Duck',
        en: 'I made it for everyone, and I made a list, too. Where do I go?',
        ja: 'みんなのために作ったし、リストも作りました。どこへ行けばいいですか？',
      },
      {
        who: 'companion',
        en: 'Hmm. One foot here, and one foot there!',
        ja: 'うーん。片足はこっち、もう片足はあっち！',
      },
      {
        who: 'client',
        name: 'Alder',
        en: 'I fixed the basket, I tested the soup, and I sold my cake to Dr. Reed. I only have two feet!',
        ja: 'わしはかごを直して、スープを味見して、リード先生にケーキを売ったぞ。足は二本しかないんだ！',
      },
      {
        who: 'narrator',
        en: 'Alder lies down across three blankets. The ducklings think this is the best game in the world.',
        ja: 'オルダーは三枚のしきものの上に寝ころぶ。子ガモたちは、世界一おもしろい遊びだと思っている。',
      },
      {
        who: 'player',
        en: 'And you, {{companion}}? Which corner is yours?',
        ja: '{{companion}}は？ どの角にするの？',
      },
      {
        who: 'companion',
        en: 'Before, I was only C. But today I made a game, and I made people laugh…',
        ja: '前は、C だけだったんだ。でも今日は遊びを作って、みんなを笑わせて…',
      },
      {
        who: 'narrator',
        en: '{{companion}} floats up above the middle. From there, it can see all six.',
        ja: '{{companion}}は、まん中の上へふわりと浮かぶ。そこからは、六つ全部が見える。',
      },
      { who: 'companion', en: 'I like this place the best.', ja: 'ぼく、ここがいちばん好き。' },
    ],
  },
  {
    id: 'bonus-c2-c',
    title: 'The Word Market',
    titleJa: 'ことばの市場',
    availableAfter: 'c1-l8',
    lines: [
      {
        who: 'narrator',
        en: 'Early morning on the river. One stall has no fish and no bread. It has only flowers.',
        ja: '朝早くの川の上。魚もパンもない屋台が一つ。花だけが並んでいる。',
      },
      {
        who: 'companion',
        en: '{{player}}, look! There is a word on every flower. "Listen." "Kind." "Together."',
        ja: '{{player}}、見て！ どの花にも、ことばが書いてあるよ。「Listen」「Kind」「Together」。',
      },
      { who: 'player', en: 'I know these words.', ja: 'このことば、知ってる。' },
      {
        who: 'narrator',
        en: 'The duck at the stall smiles. "Of course. They are yours. You grew them."',
        ja: '屋台のアヒルがほほえむ。「そりゃそうさ。きみのだもの。きみが育てたんだよ。」',
      },
      {
        who: 'player',
        en: 'I grew them? But I made so many mistakes.',
        ja: 'わたしが育てた？ でも、たくさんまちがえたのに。',
      },
      {
        who: 'narrator',
        en: '"Yes," says the duck. "That was the water."',
        ja: '「そうだね」とアヒルは言う。「それが、水やりだったんだよ。」',
      },
      { who: 'companion', en: 'How much is one flower?', ja: '花は一本いくら？' },
      {
        who: 'narrator',
        en: '"One word for one word. Give me a word from your home."',
        ja: '「ことば一つと、ことば一つを交換だよ。きみのふるさとのことばを、一つおくれ。」',
      },
      {
        who: 'player',
        en: 'Hmm… "Komorebi." It is the light between the leaves.',
        ja: 'うーん…「木もれ日」。葉っぱの間からさす光のことだよ。',
      },
      {
        who: 'narrator',
        en: 'The duck closes its eyes and says it slowly. Then it gives {{player}} a small yellow flower.',
        ja: 'アヒルは目を閉じて、ゆっくり言ってみる。それから、小さな黄色い花を{{player}}にくれる。',
      },
      {
        who: 'companion',
        en: 'There is no word on this one.',
        ja: 'この花には、ことばが書いてないよ。',
      },
      {
        who: 'player',
        en: 'Not today. Maybe tomorrow.',
        ja: '今日はまだね。明日は、書いてあるかも。',
      },
    ],
  },
  {
    id: 'bonus-c2-d',
    title: "Ripple's Sixth Job",
    titleJa: 'リップルの六つ目の仕事',
    availableAfter: 'c2-l7',
    lines: [
      {
        who: 'narrator',
        en: 'A river boat with ten seats. Ripple has a new hat. It is too big.',
        ja: '十人乗りの川の舟。リップルは新しいぼうしをかぶっている。大きすぎる。',
      },
      {
        who: 'client',
        name: 'Ripple',
        en: "It's only for one day. The guide has a cold. I just read this paper to the visitors.",
        ja: '今日一日だけなんです。ガイドさんが風邪で。お客さんに、この紙を読むだけです。',
      },
      {
        who: 'narrator',
        en: 'The boat starts. A strong wind comes. The paper flies into the river.',
        ja: '舟が出る。強い風がふく。紙は川へ飛んでいく。',
      },
      {
        who: 'client',
        name: 'Ripple',
        en: 'Oh. …Well. Do you see that red stone? Guess its age!',
        ja: 'あっ。…えーと。あの赤い石が見えますか？ 何歳か当ててみてください！',
      },
      {
        who: 'narrator',
        en: 'The visitors guess. They laugh. They ask about the bridge, and the mill, and the crooked tree.',
        ja: 'お客さんたちが答える。笑う。橋のこと、水車のこと、曲がった木のことを聞く。',
      },
      {
        who: 'narrator',
        en: 'Ripple answers everything. Then he asks them questions, and they forget to look at their lunch.',
        ja: 'リップルは全部に答える。それから、今度はリップルが質問する。みんな、お弁当を見るのも忘れている。',
      },
      {
        who: 'client',
        name: 'Ripple',
        en: "Who wants to see the best corner of the river? It isn't on the map!",
        ja: '川でいちばんいい場所を見たい人？ 地図にはのっていませんよ！',
      },
      { who: 'narrator', en: 'Every hand goes up.', ja: '全員の手が上がる。' },
      {
        who: 'companion',
        en: "{{player}}, he helped them, and he led them, too! That's an S and an E!",
        ja: '{{player}}、リップルさん、みんなを助けて、しかも引っぱってたよ！ S と E だ！',
      },
      { who: 'player', en: 'Are you giving him a label?', ja: 'ラベル、はっちゃうの？' },
      {
        who: 'companion',
        en: "No. I'm just clapping with letters.",
        ja: 'ううん。文字で拍手してるだけ。',
      },
      {
        who: 'client',
        name: 'Ripple',
        en: "I didn't look at the clock all day. Is that normal?",
        ja: '今日は一度も時計を見ませんでした。これって、ふつうですか？',
      },
    ],
  },
]
