import type { LessonContent } from '../types'

export const c5l5: LessonContent = {
  id: 'c5-l5',
  titleEn: 'What If …?',
  titleJa: 'もしも…',
  topicJa: '「もし〜なら」で考える',
  bubbleJa: 'マーロさんが着いたよ！ 火曜日からずっと歩いてたんだって。',
  games: ['sentence-garden', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Marlo the sea turtle arrives on the ridge. He is carrying a folding chair and a jar of pickles.',
      ja: 'ウミガメのマーロが尾根に着いた。折りたたみいすと、つけもののびんを持っている。',
    },
    {
      who: 'client',
      name: 'Marlo',
      en: "The chair is for me. I sit down now! The pickles are from my mother. She thinks you don't eat enough.",
      ja: 'いすは私のです。最近は、ちゃんとすわるんですよ！ つけものは母からです。みなさんがちゃんと食べていないと、母は思っているんです。',
    },
    {
      who: 'player',
      en: "Welcome, Marlo. It's good to see you again. You walked all this way!",
      ja: 'ようこそ、マーロさん。またお会いできてうれしいです。はるばる歩いてきたんですね！',
    },
    {
      who: 'client',
      name: 'Marlo',
      en: 'Skip is having soup with my mother this week. He talks a lot. She likes it.',
      ja: '今週は、スキップが母とスープを飲んでくれています。よくしゃべる子でしてね。母はよろこんでいます。',
    },
    {
      who: 'client',
      name: 'Marlo',
      en: "I needed the time. They want me to run every harbor in the isles. It's a promotion.",
      ja: '考える時間がほしかったんです。諸島の港を全部まかせたいと言われましてね。昇進です。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: "That's wonderful! …Is it wonderful?",
      ja: 'すばらしいです！ …すばらしい、ですか？',
    },
    {
      who: 'client',
      name: 'Marlo',
      en: "The office is two days away by ship. My mother is ninety-one, and she can't travel that far.",
      ja: '職場は、船で二日かかる島にあります。母は九十一歳で、そんなに遠くへは行けません。',
    },
    {
      who: 'narrator',
      en: 'Nobody speaks for a moment. The cloud moves slowly past the window.',
      ja: '少しの間、だれも話さない。雲がゆっくりと窓の外を流れていく。',
    },
    {
      who: 'companion',
      en: 'I like "if" for hard things. If you say yes, what will happen? If you say no, what will happen? Those are real roads.',
      ja: 'むずかしいことには「もし」がいいよ。もし「はい」と言ったら、どうなる？ 「いいえ」なら？ これは本当にある道。',
    },
    {
      who: 'player',
      en: 'And there\'s a second "if", for dreams. If you had two shells, what would you do?',
      ja: 'それから、夢の「もし」もあります。もし甲羅が二つあったら、どうしますか？',
    },
    {
      who: 'client',
      name: 'Marlo',
      en: 'If I had two shells? I would leave one at home, in the kitchen. My mother talks to it anyway.',
      ja: '甲羅が二つあったら？ 一つは家の台所に置いていきますよ。どうせ母は、私の甲羅に話しかけていますから。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'If I had two tails, I would bite one and keep one nice!',
      ja: 'もし、しっぽが二本あったら、一本はかむ用で、一本はきれいにしておきます！',
    },
    {
      who: 'client',
      name: 'Marlo',
      en: "Ha! I haven't laughed since Tuesday.",
      ja: 'ははは！ 笑ったのは火曜日以来です。',
    },
  ],
  vocab: [
    { id: 'v-if', en: 'if', ja: 'もし〜なら' },
    { id: 'v-happen', en: 'happen', ja: '起こる' },
    { id: 'v-situation', en: 'situation', ja: '状況' },
    { id: 'v-move-away', en: 'move away', ja: '引っこして離れる' },
    { id: 'v-chance', en: 'chance', ja: '機会・チャンス' },
    { id: 'v-regret', en: 'regret', ja: '後悔する' },
    { id: 'v-afraid', en: 'afraid', ja: 'こわがっている' },
    { id: 'v-travel', en: 'travel', ja: '旅行する・移動する' },
    { id: 'v-dream', en: 'dream', ja: '夢' },
    { id: 'v-storm', en: 'storm', ja: '嵐' },
  ],
  rounds: [
    {
      gameId: 'sentence-garden',
      lessonId: 'c5-l5',
      items: [
        {
          id: 'c5-l5-sg-01',
          mode: 'gap',
          ja: 'その仕事を受けたら、別の島に引っこします。',
          grammarTag: 'conditional-1',
          before: 'If I take the job, I ',
          after: ' to another island.',
          answer: 'will move',
          options: ['will move', 'moved', 'moving'],
          vocabIds: ['v-if', 'v-job', 'v-island'],
        },
        {
          id: 'c5-l5-sg-02',
          mode: 'gap',
          ja: 'もし遠くに住んでいたら、母のことが心配になるでしょう。',
          grammarTag: 'conditional-2',
          before: 'If I ',
          after: ' far away, I would worry about my mother.',
          answer: 'lived',
          options: ['lived', 'living', 'lives'],
          vocabIds: ['v-if', 'v-worry'],
        },
        {
          id: 'c5-l5-sg-03',
          mode: 'order',
          ja: 'もっと時間があったら、何をしますか？',
          grammarTag: 'conditional-2',
          answer: 'What would you do if you had more time?',
          acceptAlso: ['If you had more time what would you do?'],
          vocabIds: ['v-if', 'v-more'],
        },
        {
          id: 'c5-l5-sg-04',
          mode: 'order',
          ja: '雨がふったら、わたしたちはここに残ります。',
          grammarTag: 'conditional-1',
          answer: 'We will stay here if it rains.',
          acceptAlso: ['If it rains we will stay here.'],
          vocabIds: ['v-if'],
        },
        {
          id: 'c5-l5-sg-05',
          mode: 'fix',
          ja: '母が電話をくれたら、わたしはすぐに家へ帰ります。',
          grammarTag: 'conditional-1',
          sentence: 'If my mother call me, I will go home.',
          errorIndex: 3,
          correction: 'calls',
          fixOptions: ['calls', 'calling', 'to call'],
          vocabIds: ['v-if'],
        },
        {
          id: 'c5-l5-sg-06',
          mode: 'fix',
          ja: 'もしつばさがあったら、毎日母のところへ飛んでいくのに。',
          grammarTag: 'conditional-2',
          sentence: 'If I had wings, I will fly to her every day.',
          errorIndex: 5,
          correction: 'would',
          fixOptions: ['would', 'am', 'have'],
          vocabIds: ['v-if', 'v-every-day'],
        },
        {
          id: 'c5-l5-sg-07',
          mode: 'gap',
          ja: 'もし引っこして離れるとしたら、何がなくてさびしいと思いますか？',
          grammarTag: 'conditional-2',
          before: 'What ',
          after: ' you miss if you moved away?',
          answer: 'would',
          options: ['would', 'will', 'do'],
          vocabIds: ['v-miss', 'v-move-away'],
        },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c5-l5',
      items: [
        {
          id: 'c5-l5-say-01',
          text: 'If I take the job, I will move away.',
          ja: 'その仕事を受けたら、引っこすことになります。',
          contextJa: '本当に起こりそうなことを話すとき',
          tipJa: 'If I は「イファイ」とつなげて。take と move を強く言おう。',
          vocabIds: ['v-if', 'v-job', 'v-move-away'],
        },
        {
          id: 'c5-l5-say-02',
          text: 'What will happen if you say no to the offer?',
          ja: 'そのオファーを断ったら、どうなりますか？',
          contextJa: '現実の結果をいっしょに考えるとき',
          tipJa: 'happen は「ハ」を強く。happen if は「ハプニフ」のようにつながるよ。',
          vocabIds: ['v-happen', 'v-offer'],
        },
        {
          id: 'c5-l5-say-03',
          text: 'If I stayed here, I would miss the chance.',
          ja: 'もしここに残ったら、そのチャンスを逃してしまうでしょう。',
          contextJa: '想像の「もし」で考えるとき',
          tipJa: 'would の l は読まないよ。「ウッド」と短く、口をとがらせて始めてね。',
          vocabIds: ['v-if', 'v-chance'],
        },
        {
          id: 'c5-l5-say-04',
          text: 'What would you do if you were not afraid?',
          ja: 'もしこわくなかったら、どうしますか？',
          contextJa: '本当の望みをたずねるとき',
          tipJa: 'would you は「ウッジュ」とつなげると自然。afraid は後ろの「フレイ」を強く。',
          vocabIds: ['v-afraid'],
        },
        {
          id: 'c5-l5-say-05',
          text: 'Imagine your life in five years. What do you see?',
          ja: '五年後の暮らしを想像してみてください。何が見えますか？',
          contextJa: '未来を思いうかべてもらうとき',
          tipJa:
            'years の前でつまらずに、five years を一息で。see は「シー」でなく、歯のすき間から「スィー」。',
          vocabIds: ['v-life'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c5-l5',
      clientId: 'client-marlo',
      clientName: 'Marlo',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'life-roles',
        'decision-support',
      ],
      closingLine:
        "I walked up here with one big question. I'm going down with two small ones. One is for the harbor office. One is for supper.",
      closingLine_ja:
        '大きな質問を一つかかえて登ってきました。帰りは、小さな質問が二つです。一つは港の本部に。もう一つは、晩ごはんのときに聞きます。',
      turns: [
        {
          id: 'c5-l5-ses-01',
          clientLine: "If I say yes, I'll run every harbor. If I say no, they won't ask me again.",
          clientLine_ja:
            '「はい」と言えば、すべての港をまかされます。「いいえ」と言えば、もう声はかからないでしょう。',
          choices: [
            {
              id: 'c5-l5-ses-01-a',
              text: 'Both answers have a cost. What do you worry about most?',
              quality: 'best',
              skills: ['open-question', 'decision-support'],
              antiPatterns: [],
              why_ja:
                'どちらの道にも失うものがあると受けとめて、いちばんの気がかりを聞いたね。話の中心が見えてくるよ。',
              clientReaction: 'The second bowl. My mother always puts two on the table.',
              clientReaction_ja: '二つ目のおわんです。母はいつも、テーブルに二つならべるんです。',
            },
            {
              id: 'c5-l5-ses-01-b',
              text: "That's a big decision. When do you have to give them an answer?",
              quality: 'good',
              skills: ['decision-support'],
              antiPatterns: ['closed-question'],
              why_ja:
                '期限を知るのは、決断の手伝いに役立つよ。まずは、何が気がかりかを聞けるともっといいね。',
              clientReaction: 'At the end of next month.',
              clientReaction_ja: '来月の終わりまでです。',
            },
            {
              id: 'c5-l5-ses-01-c',
              text: "If they won't ask again, you have to take this chance now.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja: '「今しかない」と急がせると、本人の迷いを話す時間がなくなってしまうよ。',
              clientReaction: 'Everyone at the harbor says the same.',
              clientReaction_ja: '港のみんなも、同じことを言います。',
            },
          ],
        },
        {
          id: 'c5-l5-ses-02',
          clientLine:
            'We eat soup together in the evening. She says she can cook alone. Last week she lost the pot. It was in her bed.',
          clientLine_ja:
            '夕方は、母といっしょにスープを飲みます。母は一人で作れると言いますが、先週は鍋をなくしましてね。ベッドの中にありました。',
          choices: [
            {
              id: 'c5-l5-ses-02-a',
              text: 'If you lived far away, you would think about her every evening.',
              quality: 'best',
              skills: ['empathy', 'life-roles'],
              antiPatterns: [],
              why_ja: '想像の「もし」で、息子としての気持ちをていねいに返せたね。',
              clientReaction: 'Every single one. I would be a harbor master with half a head.',
              clientReaction_ja: '毎晩、かならず。頭が半分お留守の港長になってしまいますよ。',
            },
            {
              id: 'c5-l5-ses-02-b',
              text: 'Is there anyone else in your family who lives near your mother?',
              quality: 'good',
              skills: ['life-roles'],
              antiPatterns: ['closed-question'],
              why_ja:
                '支えてくれる人を確かめる、いい視点。でも、心配な気持ちを受けとめてからのほうが届くよ。',
              clientReaction: 'No. There are only the two of us.',
              clientReaction_ja: 'いいえ。母と私の、二人だけです。',
            },
            {
              id: 'c5-l5-ses-02-c',
              text: 'If she moved to a care home, you would be free to take the job.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '解決を急いで、大きな提案をしてしまったね。「自由になる」という言い方も、息子さんにはつらく聞こえるよ。',
              clientReaction: "(He closes the pickle jar.) That's not what I want.",
              clientReaction_ja:
                '（つけもののびんを閉める）そういうことを望んでいるんじゃないんです。',
            },
          ],
        },
        {
          id: 'c5-l5-ses-03',
          clientLine:
            'I told her about the job. She said, "Go! Don\'t stay for me!" She was smiling. But she held my flipper very hard.',
          clientLine_ja:
            '母に話したんです。「行きなさい！ 私のために残らないで！」と笑っていました。でも、私のひれを、ぎゅっとにぎっていたんです。',
          choices: [
            {
              id: 'c5-l5-ses-03-a',
              text: 'Her words said "go", but her hand said something else.',
              quality: 'best',
              skills: ['active-listening', 'empathy'],
              antiPatterns: [],
              why_ja:
                'マーロさんが言葉にできなかった引っかかりを、そのまま返せたね。静かだけど、とても深い聴き方だよ。',
              clientReaction: "Yes. I haven't asked her about the hand. I think I'm afraid to.",
              clientReaction_ja: 'ええ。あの手のことは、まだ聞いていません。こわいんだと思います。',
            },
            {
              id: 'c5-l5-ses-03-b',
              text: 'She sounds like a very kind and strong mother.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'あたたかいことばだね。ただ、「ひれをにぎっていた」という大事な部分には、まだふれていないよ。',
              clientReaction: 'She is. She once fought a pelican.',
              clientReaction_ja: 'そうなんです。ペリカンとけんかしたこともあります。',
            },
            {
              id: 'c5-l5-ses-03-c',
              text: "If she says you can go, then you don't have to worry.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja: 'ことばだけを受けとって、マーロさんが気づいたサインを通りすぎてしまったね。',
              clientReaction: 'I suppose so. But her hand…',
              clientReaction_ja: 'そうかもしれません。でも、あの手が…。',
            },
          ],
        },
        {
          id: 'c5-l5-ses-04',
          clientLine: 'Can I say something bad? I want the job. I really want it.',
          clientLine_ja:
            'ひどいことを言ってもいいですか？ 私、この仕事がしたいんです。本当に、やりたいんです。',
          choices: [
            {
              id: 'c5-l5-ses-04-a',
              text: "That isn't bad at all. What would you like to do there?",
              quality: 'best',
              skills: ['rapport', 'open-question'],
              antiPatterns: [],
              why_ja:
                '責めずに受けとめて、願いを自由に話せるようにしたね。言いにくい本音ほど、この安心が大事だよ。',
              clientReaction:
                'I would connect the harbors. One storm warning for everybody! I drew it on a napkin.',
              clientReaction_ja:
                '港をつなぎたいんです。嵐の知らせが、みんなに一度で届くように！ ナプキンに図も描きました。',
            },
            {
              id: 'c5-l5-ses-04-b',
              text: "No, of course it isn't bad. Everyone wants things sometimes.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '安心させてあげられたね。「みんなそう」で終わらずに、マーロさんの願いの中身も聞いてみよう。',
              clientReaction: 'Thank you. I feel a little better.',
              clientReaction_ja: 'ありがとう。少し楽になりました。',
            },
            {
              id: 'c5-l5-ses-04-c',
              text: 'Your mother needs you. Have you thought about her feelings?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'やっと言えた本音に、「お母さんは？」と返してしまったね。だれよりも考えてきた人だから、とても苦しくなるよ。',
              clientReaction: '(He looks at the floor.) Every day. Every single day.',
              clientReaction_ja: '（下を向く）毎日です。一日も欠かさず。',
            },
          ],
        },
        {
          id: 'c5-l5-ses-05',
          clientLine: "So I want both. The harbors and the two bowls. It's impossible.",
          clientLine_ja: 'つまり、両方ほしいんです。港も、二つのおわんも。無理な話ですよ。',
          choices: [
            {
              id: 'c5-l5-ses-05-a',
              text: 'If you could change one thing about the offer, what would it be?',
              quality: 'best',
              skills: ['decision-support', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「受けるか断るか」の二択から、外に出られる質問だね。答えは言わずに、想像する場所を作ったよ。',
              clientReaction:
                "The place. Hm. Nobody said the office can't move. But nobody asked, either.",
              clientReaction_ja:
                '場所ですね。ふむ。本部を動かせないとは、だれも言っていない。でも、だれも聞いていないな。',
            },
            {
              id: 'c5-l5-ses-05-b',
              text: 'You want to run the harbors, and you want to be with her.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: [],
              why_ja:
                '二つの願いを、どちらも消さずに返せたね。ここに想像の「もし」をそえると、次の一歩が見えてくるよ。',
              clientReaction: "Yes. That's exactly my problem.",
              clientReaction_ja: 'ええ。まさに、それが悩みなんです。',
            },
            {
              id: 'c5-l5-ses-05-c',
              text: 'Nobody can have everything. Which one is more important to you?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['closed-question'],
              why_ja:
                '現実的に聞こえるけど、まだ本当に無理かどうかはわからないよ。急いで一つにしぼらせないようにしよう。',
              clientReaction: "I can't answer that. That's why I came.",
              clientReaction_ja: '答えられません。だから、ここへ来たんです。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'client',
      name: 'Tansy',
      en: "He didn't choose. But he walked away faster. Well, a little faster.",
      ja: 'マーロさん、決めませんでしたね。でも、帰りは足が速くなってました。まあ、ちょっとだけ。',
    },
    {
      who: 'companion',
      en: 'If I had a mother, I would send her pickles.',
      ja: 'もしぼくにお母さんがいたら、つけものを送るな。',
    },
    {
      who: 'player',
      en: 'You could send some to Aunt Rowan. I think she would like that.',
      ja: 'ローワンおばさんに送ったらどう？ きっとよろこぶよ。',
    },
  ],
}
