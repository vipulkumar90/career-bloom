import type { LessonContent } from '../types'

export const c2l2: LessonContent = {
  id: 'c2-l2',
  titleEn: 'When I Was Little',
  titleJa: '小さかったころ',
  topicJa: '子どものころの「好き」を聴く',
  bubbleJa: 'リップルさんが来るよ。小さいころ、何が好きだったのかな。',
  games: ['say-it', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Rain on the mill window. Ripple comes in wet and happy. Then he remembers why he is here.',
      ja: '水車小屋の窓に雨。リップルはぬれて、ごきげんで入ってくる。それから、ここに来た理由を思い出す。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'I made a list for you. Five jobs. I crossed them all out.',
      ja: 'リストを作ってきました。仕事が五つ。全部、線で消しました。',
    },
    {
      who: 'companion',
      en: 'A list! I love lists! Can we put it in order?',
      ja: 'リスト！ ぼくリスト大好き！ 順番に並べてもいい？',
    },
    {
      who: 'player',
      en: "Thank you, Ripple. Let's put the list under the teapot for now.",
      ja: 'ありがとうございます、リップルさん。リストは今は、ティーポットの下に置いておきましょう。',
    },
    {
      who: 'player',
      en: 'What did you like as a child?',
      ja: '子どものころは、何が好きでしたか？',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'As a child? Um… stones. I collected river stones.',
      ja: '子どものころですか？ えっと…石です。川の石を集めていました。',
    },
    { who: 'companion', en: 'How many?', ja: '何個くらい？' },
    {
      who: 'client',
      name: 'Ripple',
      en: 'Forty-three. They were under my bed. My mother was not happy.',
      ja: '四十三個。ベッドの下にありました。母はうれしくなさそうでした。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'Every stone came from a different place. I always asked them, "Where did you come from?"',
      ja: 'どの石も、ちがう場所から来たんです。いつも石に「どこから来たの？」って聞いていました。',
    },
    { who: 'companion', en: 'Did they answer?', ja: '石は答えてくれた？' },
    {
      who: 'client',
      name: 'Ripple',
      en: 'No. So I built little walls in the river, and I watched the water. I wanted to know.',
      ja: 'いいえ。だから川に小さな壁を作って、水を見ていました。知りたかったんです。',
    },
    {
      who: 'narrator',
      en: 'He is talking with both paws now. He forgot the list.',
      ja: 'リップルは両手を動かして話している。リストのことは、もう忘れている。',
    },
    {
      who: 'companion',
      en: '{{player}}! That is not "nothing"!',
      ja: '{{player}}！ これ、「好きなものがない」じゃないよ！',
    },
    {
      who: 'player',
      en: "Shh. I know. Let's listen a little more.",
      ja: 'しーっ。そうだね。もう少し聴いてみよう。',
    },
  ],
  vocab: [
    { id: 'v-childhood', en: 'childhood', ja: '子ども時代' },
    { id: 'v-as-a-child', en: 'as a child', ja: '子どものころ' },
    { id: 'v-remember', en: 'remember', ja: 'おぼえている・思い出す' },
    { id: 'v-collect', en: 'collect', ja: '集める' },
    { id: 'v-stone', en: 'stone', ja: '石' },
    { id: 'v-build', en: 'build', ja: '作る・建てる' },
    { id: 'v-play', en: 'play', ja: '遊ぶ' },
    { id: 'v-outside', en: 'outside', ja: '外で' },
    { id: 'v-hobby', en: 'hobby', ja: '趣味' },
    { id: 'v-school', en: 'school', ja: '学校' },
    { id: 'v-science', en: 'science', ja: '理科・科学' },
    { id: 'v-music', en: 'music', ja: '音楽' },
    { id: 'v-favorite', en: 'favorite', ja: 'いちばん好きな' },
    { id: 'v-grow-up', en: 'grow up', ja: '大人になる・育つ' },
  ],
  rounds: [
    {
      gameId: 'say-it',
      lessonId: 'c2-l2',
      items: [
        {
          id: 'c2-l2-say-01',
          text: 'What did you like as a child?',
          ja: '子どものころは、何が好きでしたか？',
          contextJa: '子ども時代の「好き」をたずねるとき',
          tipJa: 'like as a は「ライカザ」とつなげて言ってみよう。',
          vocabIds: ['v-as-a-child'],
        },
        {
          id: 'c2-l2-say-02',
          text: 'I collected stones when I was little.',
          ja: '小さいころ、石を集めていました。',
          contextJa: '子どものころの趣味を話すとき',
          tipJa: 'collected は「レ」を強く。最後の ed は「イド」だよ。',
          vocabIds: ['v-collect', 'v-stone'],
        },
        {
          id: 'c2-l2-say-03',
          text: 'Did you play outside after school?',
          ja: '放課後は外で遊びましたか？',
          contextJa: '子どものころの過ごし方をたずねるとき',
          tipJa: 'play の l は、舌先を上の歯のうらにつけて。pray に聞こえないようにね。',
          vocabIds: ['v-play', 'v-outside', 'v-school'],
        },
        {
          id: 'c2-l2-say-04',
          text: "I liked science, but I didn't like music.",
          ja: '理科は好きでしたが、音楽は好きではありませんでした。',
          contextJa: '好きだったものとそうでないものを比べるとき',
          tipJa: "didn't の最後の t は、ほとんど聞こえなくて大丈夫だよ。",
          vocabIds: ['v-science', 'v-music'],
        },
        {
          id: 'c2-l2-say-05',
          text: 'What do you remember about your childhood?',
          ja: '子ども時代のことで、何をおぼえていますか？',
          contextJa: '思い出を広くたずねるとき',
          tipJa: 'childhood は「チャイルド」を強く、hood は軽く「フッド」。',
          vocabIds: ['v-remember', 'v-childhood'],
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c2-l2',
      items: [
        {
          id: 'c2-l2-sg-01',
          mode: 'order',
          ja: '子どものころは、何が好きでしたか？',
          grammarTag: 'past-simple',
          vocabIds: ['v-as-a-child'],
          answer: 'What did you like as a child?',
          acceptAlso: ['As a child what did you like?'],
        },
        {
          id: 'c2-l2-sg-02',
          mode: 'gap',
          ja: '小さいころ、毎日外で遊んでいました。',
          grammarTag: 'past-simple',
          vocabIds: ['v-play', 'v-outside'],
          before: 'When I was little, I ',
          after: ' outside every day.',
          answer: 'played',
          options: ['played', 'play', 'playing'],
        },
        {
          id: 'c2-l2-sg-03',
          mode: 'gap',
          ja: '子どものころ、何を集めていましたか？',
          grammarTag: 'past-simple',
          vocabIds: ['v-collect', 'v-as-a-child'],
          before: 'What ',
          after: ' you collect as a child?',
          answer: 'did',
          options: ['did', 'were', 'was'],
        },
        {
          id: 'c2-l2-sg-04',
          mode: 'order',
          ja: '小さいころ、石を集めていました。',
          grammarTag: 'past-simple',
          vocabIds: ['v-collect', 'v-stone'],
          answer: 'I collected stones when I was little.',
          acceptAlso: ['When I was little I collected stones.'],
        },
        {
          id: 'c2-l2-sg-05',
          mode: 'fix',
          ja: '子どものころ、理科は好きではありませんでした。',
          grammarTag: 'past-simple',
          vocabIds: ['v-science', 'v-as-a-child'],
          sentence: "I didn't liked science as a child.",
          errorIndex: 2,
          correction: 'like',
          fixOptions: ['like', 'likes', 'liking'],
        },
        {
          id: 'c2-l2-sg-06',
          mode: 'fix',
          ja: '彼女は小さいころ、小さな舟を作りました。',
          grammarTag: 'past-simple',
          vocabIds: ['v-build', 'v-boat'],
          sentence: 'She build small boats when she was little.',
          errorIndex: 1,
          correction: 'built',
          fixOptions: ['built', 'builds', 'building'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c2-l2',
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
        "I came here with five jobs on a list. I'm going home with one stone. It feels better.",
      closingLine_ja:
        '仕事が五つ書かれたリストを持って来たのに、帰りは石が一つ。でも、そのほうが気分がいいです。',
      turns: [
        {
          id: 'c2-l2-ses-01',
          clientLine: "I kept one stone from my childhood. Look. It's a little silly, right?",
          clientLine_ja: '子どものころの石を、一つだけ取ってあるんです。ほら。ちょっと変ですよね？',
          choices: [
            {
              id: 'c2-l2-ses-01-a',
              text: "It isn't silly to me. What do you remember about it?",
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「変じゃない」と受けとめてから、思い出を自由に話せる質問をしたね。好きなことの入り口になるよ。',
              clientReaction: 'Really? Well… I found it on a Sunday. I remember the cold water.',
              clientReaction_ja:
                '本当ですか？ えっと…日曜日に見つけたんです。水が冷たかったのをおぼえています。',
            },
            {
              id: 'c2-l2-ses-01-b',
              text: "It's a really nice stone. Did you find it somewhere near here?",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                'やさしい一言だね。ただ「はい」で終わる質問だから、思い出までは出てきにくいよ。',
              clientReaction: 'Yes, near here.',
              clientReaction_ja: 'はい、この近くです。',
            },
            {
              id: 'c2-l2-ses-01-c',
              text: "Let's go back to your list of five jobs now.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['changing-topic'],
              why_ja:
                'せっかく大事な石を見せてくれたところ。ここで仕事の話に戻ると、気持ちを閉じてしまうかも。',
              clientReaction: 'Oh. Yes. The list. (He hides the stone.)',
              clientReaction_ja: 'あ、はい。リストですね。（石をかくす）',
            },
          ],
        },
        {
          id: 'c2-l2-ses-02',
          clientLine:
            'My grandfather and I walked by the river every Sunday. He knew the name of every stone.',
          clientLine_ja:
            '毎週日曜日、祖父と川ぞいを歩いたんです。祖父は、どの石の名前も知っていました。',
          choices: [
            {
              id: 'c2-l2-ses-02-a',
              text: 'Every Sunday! What did you like about those walks?',
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「散歩のどこが好きだったか」を聞いたね。「何をしたか」の奥にある興味が見えてくるよ。',
              clientReaction: 'The questions! I asked a hundred questions, and he liked every one.',
              clientReaction_ja:
                '質問です！ 百個くらい質問して、祖父はどれもよろこんでくれました。',
            },
            {
              id: 'c2-l2-ses-02-b',
              text: 'That sounds nice. Was he a science teacher?',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['closed-question'],
              why_ja:
                'よく聴いているのは伝わるよ。でも話の中心が、リップルさんからおじいさんに移ってしまうね。',
              clientReaction: 'No, he was a baker. He just liked stones.',
              clientReaction_ja: 'いえ、パン職人でした。石が好きだっただけです。',
            },
            {
              id: 'c2-l2-ses-02-c',
              text: 'My grandfather liked fishing. We went every summer.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['talking-about-self'],
              why_ja:
                '共感のつもりでも、自分の話になっているよ。今はリップルさんの思い出の時間にしよう。',
              clientReaction: "Oh, that's… nice.",
              clientReaction_ja: 'ああ、それは…いいですね。',
            },
          ],
        },
        {
          id: 'c2-l2-ses-03',
          clientLine:
            'Then he moved to another island. I walked alone one time, and then I stopped.',
          clientLine_ja:
            'それから、祖父は別の島へ引っこしました。一度だけ一人で歩いて、それからやめました。',
          choices: [
            {
              id: 'c2-l2-ses-03-a',
              text: "You felt lonely because he wasn't there.",
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '言葉になっていなかった「さびしさ」を、理由といっしょに返せたね。気持ちが届いたよ。',
              clientReaction: 'Yes. The river was too quiet without him.',
              clientReaction_ja: 'はい。祖父がいないと、川が静かすぎました。',
            },
            {
              id: 'c2-l2-ses-03-b',
              text: 'I see. You walked alone, and then you stopped.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '出来事は正しく受けとめているよ。そこにある気持ちにもふれられると、もっといいね。',
              clientReaction: "Yes. That's what happened.",
              clientReaction_ja: 'はい、そういうことです。',
            },
            {
              id: 'c2-l2-ses-03-c',
              text: "That was a long time ago. Don't be sad.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                'はげますつもりでも、「悲しまないで」は気持ちにふたをする言葉になりやすいよ。',
              clientReaction: "No, you're right. It's nothing.",
              clientReaction_ja: 'そうですよね。なんでもないです。',
            },
          ],
        },
        {
          id: 'c2-l2-ses-04',
          clientLine: 'After that, I asked my questions at school. The other kids laughed.',
          clientLine_ja:
            'そのあとは、学校で質問するようになりました。でも、ほかの子たちに笑われました。',
          choices: [
            {
              id: 'c2-l2-ses-04-a',
              text: 'They laughed at your questions. What did you do then?',
              quality: 'best',
              skills: ['active-listening', 'open-question'],
              antiPatterns: [],
              why_ja: '話を受けとめて、そのまま続きを聞いたね。リップルさんのペースで話が進むよ。',
              clientReaction: 'I closed my mouth. I was quiet for a long time.',
              clientReaction_ja: '口を閉じました。長いあいだ、静かにしていました。',
            },
            {
              id: 'c2-l2-ses-04-b',
              text: 'That sounds hard. Did you tell your teacher or your mother?',
              quality: 'good',
              skills: ['empathy'],
              antiPatterns: ['closed-question'],
              why_ja:
                '気持ちを受けとめたのは◎。でも質問が「先生に言ったかどうか」にしぼられてしまうね。',
              clientReaction: "No. I didn't tell anyone.",
              clientReaction_ja: 'いいえ。だれにも言いませんでした。',
            },
            {
              id: 'c2-l2-ses-04-c',
              text: "Kids laugh at everyone. It's very normal.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: '「よくあること」と言われると、自分の痛みが小さく扱われたように感じるかも。',
              clientReaction: 'I know. Maybe I was too sensitive.',
              clientReaction_ja: 'そうですよね。ぼくが気にしすぎたのかもしれません。',
            },
          ],
        },
        {
          id: 'c2-l2-ses-05',
          clientLine:
            'But this morning I looked at this stone, and I had ten questions again! Where did it start? Why is it red?',
          clientLine_ja:
            'でも今朝この石を見たら、また質問が十個もうかんだんです！ どこから来たんだろう？ なんで赤いんだろう？',
          choices: [
            {
              id: 'c2-l2-ses-05-a',
              text: 'Ten questions! So you still like asking "why".',
              quality: 'best',
              skills: ['self-understanding'],
              antiPatterns: [],
              why_ja:
                '話の中にある「好き」を見つけて、言葉にして返せたね。これが自己理解のお手伝いだよ。',
              clientReaction: 'I… I do. I like asking why. I didn\'t know that was a "like".',
              clientReaction_ja:
                'あ…はい。「なぜ」と聞くのが好きです。それも「好き」に入るなんて、知りませんでした。',
            },
            {
              id: 'c2-l2-ses-05-b',
              text: "That's wonderful! You look very happy today.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'いっしょによろこべたね。「何が」うれしそうだったかを返すと、自分の「好き」に気づけるよ。',
              clientReaction: 'Do I? Thank you!',
              clientReaction_ja: 'そうですか？ ありがとうございます！',
            },
            {
              id: 'c2-l2-ses-05-c',
              text: 'Good. Study stones at school and get a science job.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'やっと「好き」が見えはじめたところ。仕事を決めるのはまだ早いよ。もう少し味わおう。',
              clientReaction: 'A science job? Um… I only have one stone.',
              clientReaction_ja: '科学の仕事？ えっと…石、一つしか持ってないんですけど。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'Ripple leaves. The rain stopped, but he walks in every puddle.',
      ja: 'リップルが帰っていく。雨はやんだのに、水たまりを全部ふんで歩いている。',
    },
    {
      who: 'companion',
      en: 'He forgot his list. It is still under the teapot.',
      ja: 'リスト、忘れていったよ。まだティーポットの下にある。',
    },
    {
      who: 'player',
      en: "Let's keep it. I think there is more in it.",
      ja: 'とっておこう。あのリストには、まだ何かありそう。',
    },
  ],
}
