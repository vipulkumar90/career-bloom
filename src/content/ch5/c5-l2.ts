import type { LessonContent } from '../types'

export const c5l2: LessonContent = {
  id: 'c5-l2',
  titleEn: 'Eight Anchors I',
  titleJa: '八つのアンカー（前編）',
  topicJa: '専門・管理・自律・安定',
  bubbleJa: 'ブランブルさんが来るよ。ずいぶん立派になったみたい！',
  games: ['leaf-match', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'A hedgehog walks out of the cloud. He is taller now. His mail bag finally fits him.',
      ja: '雲の中から、ハリネズミが歩いてくる。背がのびた。郵便かばんも、やっとぴったりになった。',
    },
    {
      who: 'client',
      name: 'Bramble',
      en: '{{player}}! {{companion}}! I counted the steps up here. Two thousand and six.',
      ja: '{{player}}さん！ {{companion}}さん！ ここまでの階段、数えました。二千六段です。',
    },
    {
      who: 'companion',
      en: 'Bramble! You still know every house in {{town}}?',
      ja: 'ブランブルさん！ 今も{{town}}の家を全部知ってるの？',
    },
    {
      who: 'client',
      name: 'Bramble',
      en: "Every house, and every dog. That's the problem. Now two teams want me.",
      ja: '家は全部。犬も全部。それで困っているんです。二つのチームから声がかかって。',
    },
    {
      who: 'client',
      name: 'Bramble',
      en: 'I can lead the mail team at home. Or I can join a project in Circuit Grove. They deliver letters with drones.',
      ja: '地元で郵便チームのリーダーになるか。サーキット・グローブのプロジェクトに入るか。ドローンで手紙を届けるんです。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'Two offers! What do we do? Do we flip a coin? I have a coin!',
      ja: '二つも！ どうしましょう？ コインで決めますか？ コインならあります！',
    },
    {
      who: 'player',
      en: "Let's keep the coin. A boat has an anchor, and it stays in place when the sea moves. People have one too.",
      ja: 'コインはしまっておこう。船には錨があって、海がゆれても流されないよね。人にも、そういうものがあるの。',
    },
    {
      who: 'companion',
      en: "Edgar Schein called it a career anchor. It's the thing you don't want to give up. There are eight kinds!",
      ja: 'エドガー・シャインはそれを「キャリア・アンカー」と呼んだよ。手放したくないもののこと。ぜんぶで八種類！',
    },
    {
      who: 'companion',
      en: 'Here are four. Some people want to be an expert in one field. Some want to manage a team and be responsible for the results.',
      ja: 'まず四つ。一つの分野の専門家になりたい人は「専門・職能的コンピタンス」。チームをまとめて、結果に責任を持ちたい人は「全般管理コンピタンス」。',
    },
    {
      who: 'companion',
      en: 'Some want autonomy. They are independent, and they work their own way. And some want security: a safe, stable job.',
      ja: '自立して、自分のやり方で働きたい人は「自律・独立」。安全で安定した仕事がほしい人は「保障・安定」だよ。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: "Oh! I know which one Bramble is! He's a…",
      ja: 'あっ！ ブランブルさんがどれか、わかりました！ ブランブルさんは…',
    },
    {
      who: 'player',
      en: 'Tansy. What did your first notebook say?',
      ja: 'タンジー。一冊目のノートに、何て書いてあった？',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: '"Listen first." …I\'m listening.',
      ja: '「まず聴く」。…聴きます。',
    },
  ],
  vocab: [
    { id: 'v-anchor', en: 'anchor', ja: '錨・アンカー' },
    { id: 'v-career-anchor', en: 'career anchor', ja: 'キャリア・アンカー' },
    { id: 'v-give-up', en: 'give up', ja: '手放す・あきらめる' },
    { id: 'v-expert', en: 'expert', ja: '専門家' },
    { id: 'v-field', en: 'field', ja: '分野' },
    { id: 'v-manage', en: 'manage', ja: '管理する・まとめる' },
    { id: 'v-responsible', en: 'responsible', ja: '責任がある' },
    { id: 'v-independent', en: 'independent', ja: '自立した' },
    { id: 'v-own-way', en: 'own way', ja: '自分のやり方' },
    { id: 'v-security', en: 'security', ja: '保障・安心' },
    { id: 'v-stable', en: 'stable', ja: '安定した' },
    { id: 'v-offer', en: 'offer', ja: '申し出・（仕事の）オファー' },
    { id: 'v-project', en: 'project', ja: 'プロジェクト' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c5-l2',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        {
          id: 'c5-l2-leaf-01',
          vocabId: 'v-career-anchor',
          en: 'career anchor',
          ja: 'キャリア・アンカー',
        },
        { id: 'c5-l2-leaf-02', vocabId: 'v-give-up', en: 'give up', ja: '手放す・あきらめる' },
        { id: 'c5-l2-leaf-03', vocabId: 'v-expert', en: 'expert', ja: '専門家' },
        { id: 'c5-l2-leaf-04', vocabId: 'v-responsible', en: 'responsible', ja: '責任がある' },
        { id: 'c5-l2-leaf-05', vocabId: 'v-independent', en: 'independent', ja: '自立した' },
        { id: 'c5-l2-leaf-06', vocabId: 'v-stable', en: 'stable', ja: '安定した' },
        { id: 'c5-l2-leaf-07', vocabId: 'v-skill', en: 'skill', ja: 'スキル・技能' },
        { id: 'c5-l2-leaf-08', vocabId: 'v-rule', en: 'rule', ja: 'ルール・決まり' },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c5-l2',
      items: [
        {
          id: 'c5-l2-sg-01',
          mode: 'gap',
          ja: 'リーダーとは、チームをまとめる人のことです。',
          grammarTag: 'relative-clause',
          before: 'A leader is a person ',
          after: ' manages a team.',
          answer: 'who',
          options: ['who', 'which', 'where'],
          vocabIds: ['v-manage'],
        },
        {
          id: 'c5-l2-sg-02',
          mode: 'order',
          ja: '安定した仕事がほしいです。',
          grammarTag: 'relative-clause',
          answer: 'I want a job which is stable.',
          vocabIds: ['v-job', 'v-stable'],
        },
        {
          id: 'c5-l2-sg-03',
          mode: 'gap',
          ja: '彼は、自分のやり方でできる仕事を求めています。',
          grammarTag: 'relative-clause',
          before: 'He wants work ',
          after: ' he can do his own way.',
          answer: 'which',
          options: ['which', 'who', 'what'],
          vocabIds: ['v-work', 'v-own-way'],
        },
        {
          id: 'c5-l2-sg-04',
          mode: 'fix',
          ja: '専門家とは、一つの分野をとてもよく知っている人のことです。',
          grammarTag: 'relative-clause',
          sentence: 'An expert is someone which knows one field very well.',
          errorIndex: 4,
          correction: 'who',
          fixOptions: ['who', 'what', 'where'],
          vocabIds: ['v-expert', 'v-field'],
        },
        {
          id: 'c5-l2-sg-05',
          mode: 'order',
          ja: '自分の地図を手放したくありません。',
          grammarTag: 'verb-to-infinitive',
          answer: "I don't want to give up my maps.",
          acceptAlso: ["I don't want to give my maps up."],
          vocabIds: ['v-give-up'],
        },
        {
          id: 'c5-l2-sg-06',
          mode: 'fix',
          ja: '彼女は自立したいと思っています。',
          grammarTag: 'verb-to-infinitive',
          sentence: 'She wants to being independent.',
          errorIndex: 3,
          correction: 'be',
          fixOptions: ['be', 'is', 'been'],
          vocabIds: ['v-independent'],
        },
        {
          id: 'c5-l2-sg-07',
          mode: 'gap',
          ja: 'みんなは、責任感のあるリーダーを求めています。',
          grammarTag: 'relative-clause',
          before: 'They want a leader ',
          after: ' feels responsible.',
          answer: 'who',
          options: ['who', 'which', 'whose'],
          vocabIds: ['v-responsible'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c5-l2',
      clientId: 'client-bramble',
      clientName: 'Bramble',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'decision-support',
      ],
      closingLine:
        "I came up with two jobs in my bag. Now I have an open door and a map in there too. It's heavier, but it's mine.",
      closingLine_ja:
        'かばんに仕事を二つ入れて登ってきました。今は「開くドア」と「地図」も入っています。重くなったけど、ぼくのものです。',
      turns: [
        {
          id: 'c5-l2-ses-01',
          clientLine: "Everyone at home says I'm lucky. Two offers! So why can't I sleep?",
          clientLine_ja:
            '地元のみんなに「運がいいね」と言われます。二つもオファーがあって！ なのに、どうして眠れないんでしょう。',
          choices: [
            {
              id: 'c5-l2-ses-01-a',
              text: "Two good offers, and you can't sleep. That sounds heavy.",
              quality: 'best',
              skills: ['active-listening', 'empathy'],
              antiPatterns: [],
              why_ja:
                '「運がいい」の裏にある苦しさを、そのまま受けとめたね。よろこべない自分を責めなくてすむよ。',
              clientReaction: "It is. I felt bad because I wasn't happy about it.",
              clientReaction_ja: 'そうなんです。よろこべない自分が悪い気がして。',
            },
            {
              id: 'c5-l2-ses-01-b',
              text: 'I see. Which offer came first, the mail team or the drones?',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['closed-question'],
              why_ja:
                '話はちゃんと聴けているよ。ただ、順番より「眠れない」という気持ちのほうを先に受けとめたいね。',
              clientReaction: 'The mail team. Two days before the other one.',
              clientReaction_ja: '郵便チームです。もう一つより二日早く。',
            },
            {
              id: 'c5-l2-ses-01-c',
              text: 'You are lucky, Bramble. Many islanders have no offers at all.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'はげますつもりでも、「ぜいたくな悩み」と言われたように聞こえるよ。眠れないことを話しにくくなるね。',
              clientReaction: "Yes… I know. I'm sorry.",
              clientReaction_ja: 'はい…わかってます。すみません。',
            },
          ],
        },
        {
          id: 'c5-l2-ses-02',
          clientLine:
            "The mail team is like a family. I know the work, and it's stable. Nothing surprises me there.",
          clientLine_ja:
            '郵便チームは家族みたいなんです。仕事もわかっているし、安定しています。おどろくことは何もありません。',
          choices: [
            {
              id: 'c5-l2-ses-02-a',
              text: 'What is the most important part of that for you?',
              quality: 'best',
              skills: ['open-question', 'decision-support'],
              antiPatterns: [],
              why_ja:
                '家族、慣れ、安定。いくつも出てきた中から、本人に「いちばん」を選んでもらう質問だね。',
              clientReaction:
                "The stable part? No… It's the doors. I love the moment when a door opens.",
              clientReaction_ja: '安定かな？ いや…ドアです。ドアが開く瞬間が大好きなんです。',
            },
            {
              id: 'c5-l2-ses-02-b',
              text: 'So the team feels like family, and the work feels stable.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: [],
              why_ja:
                '正確な言いかえだね。もう一歩、どれがいちばん大切かを聞くと、アンカーが見えてくるよ。',
              clientReaction: "Yes, that's right.",
              clientReaction_ja: 'はい、そのとおりです。',
            },
            {
              id: 'c5-l2-ses-02-c',
              text: 'Stable work is good. I think you want to stay with the team.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '「安定」ということばだけで、答えを決めてしまったね。本人はまだ、そうは言っていないよ。',
              clientReaction: "Do I? Maybe. I'm not sure.",
              clientReaction_ja: 'そうなのかな？ たぶん。わかりません。',
            },
          ],
        },
        {
          id: 'c5-l2-ses-03',
          clientLine:
            'The drone team needs someone who knows small roads. They saw my maps, and they asked for me!',
          clientLine_ja:
            'ドローンのチームは、細い道を知っている人を探しているんです。ぼくの地図を見て、声をかけてくれました！',
          choices: [
            {
              id: 'c5-l2-ses-03-a',
              text: 'Your eyes got bright when you said "my maps". Tell me more.',
              quality: 'best',
              skills: ['self-understanding', 'decision-support'],
              antiPatterns: [],
              why_ja:
                'ことばだけでなく、表情の変化も聴けたね。本人が気づいていない「大切」を見せる鏡になるよ。',
              clientReaction:
                'Did they? Well, I drew every road by hand. Nobody knows them better than me!',
              clientReaction_ja:
                '本当ですか？ えっと、道は全部、手で描いたんです。ぼくよりくわしい人はいません！',
            },
            {
              id: 'c5-l2-ses-03-b',
              text: "That's great news! How many maps have you made so far?",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                'いっしょによろこべたね。数よりも「地図の何がうれしいのか」を聞くと、価値観に近づくよ。',
              clientReaction: 'Um… thirty-one. Thirty-two with the pond.',
              clientReaction_ja: 'えっと…三十一枚です。池も入れると三十二枚。',
            },
            {
              id: 'c5-l2-ses-03-c',
              text: 'Drones are difficult machines. Have you ever used one before?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '心配から出たことばだね。でも、うれしそうに話した直後だと「無理では？」と聞こえてしまうよ。',
              clientReaction: "No. Maybe I'm not the right person.",
              clientReaction_ja: 'いいえ。ぼくじゃないほうがいいのかも。',
            },
          ],
        },
        {
          id: 'c5-l2-ses-04',
          clientLine: "But a drone leaves the letter and flies away. It doesn't wait for a smile.",
          clientLine_ja:
            'でも、ドローンは手紙を置いたら飛んでいってしまいます。笑顔を待ったりしません。',
          choices: [
            {
              id: 'c5-l2-ses-04-a',
              text: 'You feel sad about that because those smiles matter to you.',
              quality: 'best',
              skills: ['empathy', 'decision-support'],
              antiPatterns: [],
              why_ja: '気持ちと、その理由になっている価値観をつなげて返せたね。',
              clientReaction:
                'They do. I still remember my first one. It was a grandmother with a blue door.',
              clientReaction_ja:
                'はい。最初の笑顔、今もおぼえています。青いドアのおばあさんでした。',
            },
            {
              id: 'c5-l2-ses-04-b',
              text: "I see. Drones are fast, but they don't wait for people.",
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '内容はつかめているよ。「笑顔」と言ったときのさびしさにもふれると、もっと深く届くね。',
              clientReaction: "Right. They're very fast.",
              clientReaction_ja: 'はい。とても速いです。',
            },
            {
              id: 'c5-l2-ses-04-c',
              text: 'People will like the drones soon. The world is changing, Bramble.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '正しい予想かもしれないけど、今の話は世の中のことじゃなくて、ブランブルさんの気持ちだよ。',
              clientReaction: "I guess so. I'm a little old-fashioned.",
              clientReaction_ja: 'そうですよね。ぼくの考えが古いのかな。',
            },
          ],
        },
        {
          id: 'c5-l2-ses-05',
          clientLine:
            'So which anchor is mine? Is it "expert"? Is it something with people? Please just tell me.',
          clientLine_ja:
            'じゃあ、ぼくのアンカーはどれですか？ 「専門家」？ それとも、人にかかわる何か？ もう、教えてください。',
          choices: [
            {
              id: 'c5-l2-ses-05-a',
              text: "Let's look for it together. What do you never want to give up?",
              quality: 'best',
              skills: ['decision-support'],
              antiPatterns: [],
              why_ja:
                '答えをわたさずに、「手放したくないもの」という問いを手わたしたね。これがアンカーの探し方だよ。',
              clientReaction: "The open door. And my maps. Oh no, that's two things!",
              clientReaction_ja: 'ドアが開く瞬間。それと、ぼくの地図。あっ、二つになっちゃった！',
            },
            {
              id: 'c5-l2-ses-05-b',
              text: "It's hard to find one word today, and that's okay.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'あせらせない、やさしい返事。そこに考えるための質問を一つそえると、本人が前に進めるよ。',
              clientReaction: "Okay. Maybe I'll know tomorrow.",
              clientReaction_ja: 'はい。明日にはわかるかもしれません。',
            },
            {
              id: 'c5-l2-ses-05-c',
              text: "You're the expert type, Bramble, so I think the drones fit you.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '「教えて」と言われると答えたくなるよね。でも、アンカーは箱じゃなくて鏡。本人が見つけるものだよ。',
              clientReaction: "Oh. So it's the drones? My stomach hurts a little.",
              clientReaction_ja: 'あ、じゃあドローンですか？ なんだか、おなかが痛いです。',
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
      en: 'I wanted to say "You\'re an expert!" so badly. I bit my tail.',
      ja: '「専門家タイプですね！」って、すごく言いたかったです。しっぽをかんで、がまんしました。',
    },
    {
      who: 'player',
      en: 'I saw that. It was very professional.',
      ja: '見てたよ。とてもプロらしかった。',
    },
    {
      who: 'companion',
      en: 'And he found two things, not one. The map is smaller than a person. I learned that in Riverbend.',
      ja: 'それに、一つじゃなくて二つ見つかったね。地図は人より小さい。ぼく、リバーベンドで習ったんだ。',
    },
  ],
}
