import type { LessonContent } from '../types'

export const c2l4: LessonContent = {
  id: 'c2-l4',
  titleEn: 'Creators and Helpers',
  titleJa: '表現する人、支える人',
  topicJa: '芸術的タイプと社会的タイプ',
  bubbleJa: 'クローバーから荷物だよ。いいにおいがする！',
  games: ['leaf-match', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: "A little boat brings a basket from Seedling Isle. Inside is a bun. It looks like {{companion}}'s leaf.",
      ja: 'シードリング島から、小さな舟がかごを運んでくる。中にはパンが一つ。{{companion}}の葉っぱの形をしている。',
    },
    {
      who: 'player',
      en: 'It\'s from Clover! "I made a new bun for you two. The children here laughed and asked for more."',
      ja: 'クローバーからだ！「お二人のために、新しいパンを作りました。こっちの子どもたちは大笑いして、おかわりをほしがりました。」',
    },
    { who: 'companion', en: "It's me! I'm a bun!", ja: 'ぼくだ！ ぼく、パンになってる！' },
    {
      who: 'companion',
      en: "Clover enjoys making new things. That's A for Artistic. Creators!",
      ja: 'クローバーは新しいものを作るのが楽しいんだね。芸術的タイプの A だ。「表現する人」！',
    },
    {
      who: 'player',
      en: 'She enjoys taking care of people, too.',
      ja: '人のお世話をするのも楽しんでるよね。',
    },
    {
      who: 'companion',
      en: "That's S for Social. Helpers! Wait. Two cards for one rabbit?",
      ja: 'それは社会的タイプの S。「支える人」！ あれ？ ウサギ一ぴきにカードが二枚？',
    },
    {
      who: 'narrator',
      en: 'Outside, Pim the kingfisher is painting a boat. Nine ducklings are "helping."',
      ja: '外では、カワセミのピムが舟に色をぬっている。九羽の子ガモが「お手伝い」中。',
    },
    {
      who: 'client',
      name: 'Pim',
      en: 'I painted it blue. Then I had an idea, and I painted it green. Then I missed the blue!',
      ja: '青くぬったんです。それから思いついて、緑にぬって。そしたら、青が恋しくなっちゃって！',
    },
    {
      who: 'client',
      name: 'Mrs. Plume',
      en: 'And I washed nine blue ducklings. Then nine green ones.',
      ja: 'わたしは青い子ガモを九羽洗いましたよ。そのあと、緑のを九羽ね。',
    },
    { who: 'client', name: 'Pim', en: 'You love it.', ja: 'でも、好きなんでしょう？' },
    {
      who: 'client',
      name: 'Mrs. Plume',
      en: "I do. Don't tell them.",
      ja: 'ええ。あの子たちには内緒ですよ。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: "I painted signs with Pim in March. In April I helped at Mrs. Plume's school.",
      ja: '三月はピムさんと看板をかきました。四月はプルーム先生の学校で手伝いました。',
    },
    { who: 'companion', en: 'Did you enjoy it?', ja: '楽しかった？' },
    { who: 'client', name: 'Ripple', en: '…Can we sit down?', ja: '…座ってもいいですか？' },
  ],
  vocab: [
    { id: 'v-creator', en: 'creator', ja: '表現する人・作り手' },
    { id: 'v-helper', en: 'helper', ja: '支える人・手伝う人' },
    { id: 'v-create', en: 'create', ja: '生み出す・創作する' },
    { id: 'v-draw', en: 'draw', ja: '（線で）描く' },
    { id: 'v-paint', en: 'paint', ja: '（絵の具で）描く・ぬる' },
    { id: 'v-art', en: 'art', ja: '芸術・美術' },
    { id: 'v-design', en: 'design', ja: 'デザイン（する）' },
    { id: 'v-idea', en: 'idea', ja: 'アイデア・考え' },
    { id: 'v-imagine', en: 'imagine', ja: '想像する' },
    { id: 'v-teach', en: 'teach', ja: '教える' },
    { id: 'v-take-care-of', en: 'take care of', ja: '〜の世話をする' },
    { id: 'v-share', en: 'share', ja: '分け合う・共有する' },
    { id: 'v-patient', en: 'patient', ja: 'がまん強い' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c2-l4',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        { id: 'c2-l4-leaf-01', vocabId: 'v-create', en: 'create', ja: '生み出す・創作する' },
        { id: 'c2-l4-leaf-02', vocabId: 'v-draw', en: 'draw', ja: '（線で）描く' },
        { id: 'c2-l4-leaf-03', vocabId: 'v-imagine', en: 'imagine', ja: '想像する' },
        { id: 'c2-l4-leaf-04', vocabId: 'v-teach', en: 'teach', ja: '教える' },
        {
          id: 'c2-l4-leaf-05',
          vocabId: 'v-take-care-of',
          en: 'take care of',
          ja: '〜の世話をする',
        },
        { id: 'c2-l4-leaf-06', vocabId: 'v-patient', en: 'patient', ja: 'がまん強い' },
        { id: 'c2-l4-leaf-07', vocabId: 'v-kind', en: 'kind', ja: 'やさしい' },
        { id: 'c2-l4-leaf-08', vocabId: 'v-collect', en: 'collect', ja: '集める' },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c2-l4',
      items: [
        {
          id: 'c2-l4-say-01',
          text: 'Do you enjoy drawing or painting?',
          ja: '絵を描いたり、色をぬったりするのは楽しいですか？',
          contextJa: '創作への興味をたずねるとき',
          tipJa: 'drawing の dr は「ジュ」に近い音。「ドゥロ」と区切らないでね。',
          vocabIds: ['v-enjoy', 'v-draw', 'v-paint'],
        },
        {
          id: 'c2-l4-say-02',
          text: "I'm good at taking care of people.",
          ja: '人のお世話をするのが得意です。',
          contextJa: '人を支える力を話すとき',
          tipJa: 'care of は「ケアラヴ」。of の v は軽くて大丈夫。',
          vocabIds: ['v-good-at', 'v-take-care-of'],
        },
        {
          id: 'c2-l4-say-03',
          text: 'She teaches children, and she is very patient.',
          ja: '彼女は子どもに教えていて、とてもがまん強いです。',
          contextJa: '人の強みを紹介するとき',
          tipJa: 'patient は「ペイシェント」。最初の「ペイ」を強くね。',
          vocabIds: ['v-teach', 'v-patient'],
        },
        {
          id: 'c2-l4-say-04',
          text: "I had an idea, but I didn't share it.",
          ja: '考えがありましたが、話しませんでした。',
          contextJa: 'できなかったことを話すとき',
          tipJa: 'had an idea は「ハダナイディア」。idea は「ディ」を強く言うよ。',
          vocabIds: ['v-idea', 'v-share'],
        },
        {
          id: 'c2-l4-say-05',
          text: 'What did you create at school?',
          ja: '学校では何を作りましたか？',
          contextJa: '創作の思い出をたずねるとき',
          tipJa: 'create は「クリエイト」の「エイ」を強く。cr のあいだに「ウ」を入れないでね。',
          vocabIds: ['v-create', 'v-school'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c2-l4',
      clientId: 'client-ripple',
      clientName: 'Ripple',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
      ],
      closingLine:
        'I always remember the bad part of a job. Today I found a good part in two of them.',
      closingLine_ja:
        '仕事のことは、いつもいやなところばかり思い出していました。今日は二つの仕事に、いいところを見つけました。',
      turns: [
        {
          id: 'c2-l4-ses-01',
          clientLine:
            'I painted ten signs with Pim. Then I looked at his signs, and I put down my brush.',
          clientLine_ja:
            'ピムさんと看板を十枚かきました。それからピムさんの看板を見て、ぼくは筆を置きました。',
          choices: [
            {
              id: 'c2-l4-ses-01-a',
              text: 'You felt sad because his signs looked so good.',
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '「筆を置いた」の中にある気持ちを、理由といっしょに返せたね。決めつけない静かな言い方もいいよ。',
              clientReaction: 'Yes. He is a real artist. I was only… there.',
              clientReaction_ja: 'はい。ピムさんは本物の芸術家です。ぼくはただ…そこにいただけで。',
            },
            {
              id: 'c2-l4-ses-01-b',
              text: 'I see. So you stopped painting after ten signs.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '話の流れはつかめているよ。「筆を置いた」ときの気持ちにふれると、もっと近づけるね。',
              clientReaction: 'Yes, after ten.',
              clientReaction_ja: 'はい、十枚で。',
            },
            {
              id: 'c2-l4-ses-01-c',
              text: 'Pim is a professional. Of course his are good.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '事実でも、「かなわなくて当然」と聞こえてしまうかも。まずは気持ちを受けとめよう。',
              clientReaction: 'Of course. It was silly of me.',
              clientReaction_ja: 'ですよね。ぼくがばかでした。',
            },
          ],
        },
        {
          id: 'c2-l4-ses-02',
          clientLine: 'But one thing was fun. People stopped and asked me about the pictures.',
          clientLine_ja:
            'でも、一つだけ楽しいことがありました。みんなが足を止めて、絵のことを聞いてくれたんです。',
          choices: [
            {
              id: 'c2-l4-ses-02-a',
              text: 'Oh, they asked you? What did you tell them?',
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '小さな「楽しかった」を見のがさずに広げたね。興味のヒントは、こういうところにかくれているよ。',
              clientReaction: 'I told them about the places! The old bridge, the crooked tree…',
              clientReaction_ja: 'その場所のことを話したんです！ 古い橋とか、曲がった木とか…',
            },
            {
              id: 'c2-l4-ses-02-b',
              text: "That's nice! Did many people stop and ask?",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                '明るく受けとめたね。でも人数よりも、リップルさんが何を楽しんだかを聞いてみたいところ。',
              clientReaction: 'Maybe twenty people.',
              clientReaction_ja: '二十人くらいかな。',
            },
            {
              id: 'c2-l4-ses-02-c',
              text: 'But your job was painting signs, not talking to people.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: '「楽しかった」と話してくれたのに、注意されたように感じてしまうよ。',
              clientReaction: 'Right. Pim said that, too.',
              clientReaction_ja: 'そうですね。ピムさんにも言われました。',
            },
          ],
        },
        {
          id: 'c2-l4-ses-03',
          clientLine:
            'Every place has a story. I talked about the old bridge for an hour. I forgot to paint!',
          clientLine_ja:
            'どの場所にも物語があるんです。古い橋の話を一時間もして、かくのを忘れました！',
          choices: [
            {
              id: 'c2-l4-ses-03-a',
              text: 'So you enjoyed telling the story of each place.',
              quality: 'best',
              skills: ['active-listening', 'self-understanding'],
              antiPatterns: [],
              why_ja: '「看板をかく」仕事の中から、本当に楽しんでいた部分を取り出して返せたね。',
              clientReaction: 'The story… yes. The story was the good part, not the sign.',
              clientReaction_ja: '物語…そうです。よかったのは看板じゃなくて、物語のほうでした。',
            },
            {
              id: 'c2-l4-ses-03-b',
              text: "A whole hour about one bridge! That's a funny story.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'いっしょに笑えたね。そこから「何が楽しかったか」を返すと、自己理解につながるよ。',
              clientReaction: "Ha! It's a very good bridge.",
              clientReaction_ja: 'あはは！ とてもいい橋なんですよ。',
            },
            {
              id: 'c2-l4-ses-03-c',
              text: 'Next time, finish your painting and talk later.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja: '正しいアドバイスでも、今はまだ早いよ。楽しかった理由を聴くほうが先。',
              clientReaction: 'Okay. Sorry.',
              clientReaction_ja: 'はい。すみません。',
            },
          ],
        },
        {
          id: 'c2-l4-ses-04',
          clientLine:
            'And at the school, I showed my river stones to the ducklings. They listened for one hour!',
          clientLine_ja:
            'それに学校では、子ガモたちに川の石を見せたんです。一時間も聴いてくれました！',
          choices: [
            {
              id: 'c2-l4-ses-04-a',
              text: 'One whole hour! How did you feel then?',
              quality: 'best',
              skills: ['open-question', 'empathy'],
              antiPatterns: [],
              why_ja: 'おどろきを分かち合って、気持ちを自由に話せる質問をしたね。',
              clientReaction: 'Warm. And… a little proud.',
              clientReaction_ja: 'あたたかい気持ちでした。それと…ちょっと誇らしかったです。',
            },
            {
              id: 'c2-l4-ses-04-b',
              text: 'One whole hour! Are ducklings usually noisy?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['changing-topic'],
              why_ja:
                '楽しい会話だね。でも主役が子ガモになっているよ。リップルさんに戻してあげよう。',
              clientReaction: 'Oh, very noisy. Always.',
              clientReaction_ja: 'ええ、すごくにぎやかです。いつも。',
            },
            {
              id: 'c2-l4-ses-04-c',
              text: 'You are a Helper type! Be a school teacher.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'タイプは入り口で、答えじゃないよ。一つの思い出で仕事を決めないようにしよう。',
              clientReaction: 'A teacher? No, no. I left that job, remember?',
              clientReaction_ja: '先生？ いやいや、その仕事、やめたんですよ。',
            },
          ],
        },
        {
          id: 'c2-l4-ses-05',
          clientLine:
            "But every Friday I was so tired. I went home and slept. So maybe I didn't like it.",
          clientLine_ja:
            'でも金曜日になると、すごく疲れていて。帰って寝ていました。だから、好きじゃなかったのかも。',
          choices: [
            {
              id: 'c2-l4-ses-05-a',
              text: 'You felt proud, and you felt tired. Both are true.',
              quality: 'best',
              skills: ['empathy', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「誇らしい」と「疲れた」の両方を受けとめたね。気持ちは一つに決めなくていいんだよ。',
              clientReaction: "Both… I didn't know I could keep both.",
              clientReaction_ja: '両方…。両方持っていていいなんて、知りませんでした。',
            },
            {
              id: 'c2-l4-ses-05-b',
              text: 'That sounds hard. Nine little ducklings are a lot of work.',
              quality: 'good',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '大変さに寄りそえたね。さっきの「誇らしい」もいっしょに返せると、もっといいよ。',
              clientReaction: 'It is! They are so fast.',
              clientReaction_ja: 'そうなんです！ すごく速いんですよ。',
            },
            {
              id: 'c2-l4-ses-05-c',
              text: 'You were very tired, so it was the wrong job.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '疲れたことと、合わないことは同じじゃないよ。こちらで答えを決めないでおこう。',
              clientReaction: 'Yes… another wrong job.',
              clientReaction_ja: 'はい…また、合わない仕事だったんですね。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'companion',
      en: 'I had one card ready for Ripple. Now I have four.',
      ja: 'リップルさんのカード、一枚だけ用意してたのに。今は四枚になっちゃった。',
    },
    { who: 'player', en: 'Is that a problem?', ja: 'それって、困ること？' },
    {
      who: 'companion',
      en: "It isn't tidy. …But it sounds like him.",
      ja: 'すっきりしないよ。…でも、リップルさんらしいね。',
    },
  ],
}
