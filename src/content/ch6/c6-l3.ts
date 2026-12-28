import type { LessonContent } from '../types'

export const c6l3: LessonContent = {
  id: 'c6-l3',
  titleEn: 'Flexibility, Optimism and Risk-taking',
  titleJa: '柔軟性・楽観性・冒険心',
  topicJa: '偶然を味方にする力（2）',
  bubbleJa: '今日は特別ゲストが来るよ。山のにおいがする！',
  games: ['say-it', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: "The sun is back. In the lantern hall, people are waiting for today's guest speaker.",
      ja: '太陽がもどってきた。ランタン・ホールで、みんなが今日のゲストを待っている。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: 'Good evening! I was walking along the harbor when the wind took my notes. All nine pages.',
      ja: 'こんばんは！ 港を歩いていたら、風に原稿を持っていかれました。9ページ、全部です。',
    },
    {
      who: 'companion',
      en: 'Hazel! Oh no! What will you do?',
      ja: 'ヘーゼルさん！ たいへん！ どうするの？',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: "I'll change my plan. That is called flexibility. So my talk has already started!",
      ja: '予定を変えます。これが「柔軟性」。つまり、もう講演は始まっているんですよ！',
    },
    {
      who: 'narrator',
      en: 'Everyone laughs. Hazel sits down on the edge of the stage.',
      ja: 'みんなが笑う。ヘーゼルはステージのはしに腰をおろした。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: 'When I met {{player}}, I was trying to choose between two paths: mountain guide or teacher.',
      ja: '{{player}}さんに会ったころ、私は二つの道で迷っていました。山のガイドか、先生か。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: 'I took one small step. Then something unexpected happened, and another door opened. Now I do both.',
      ja: 'まず、小さな一歩をふみ出しました。すると思いがけないことが起きて、別の扉も開いた。今は両方やっています。',
    },
    {
      who: 'player',
      en: 'So a choice can grow after you make it.',
      ja: '選んだあとに、選択が育つこともあるんですね。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: "Yes! I believed that a chance would come. That's optimism. And I tried before I was sure. That's risk-taking.",
      ja: 'そう！「チャンスは来る」と信じる、それが楽観性。確信がないうちにやってみる、それが冒険心です。',
    },
    {
      who: 'client',
      name: 'Wren',
      en: "Tully asked me to collect the old songs of all six islands. It's a three-month trial. I wish I were brave like you.",
      ja: 'タリーさんに、六つの島の古い歌を集めてほしいって頼まれたんです。お試しで三か月。わたしもヘーゼルさんみたいに勇敢だったらいいのに。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: "Brave? My knees were shaking the whole time. And I'm a mountain goat!",
      ja: '勇敢？ ずっとひざがふるえていましたよ。山のヤギなのにね！',
    },
    {
      who: 'narrator',
      en: 'Wren laughs for the first time since the storm.',
      ja: '嵐の日から初めて、レンが笑った。',
    },
  ],
  vocab: [
    { id: 'v-flexibility', en: 'flexibility', ja: '柔軟性' },
    { id: 'v-optimism', en: 'optimism', ja: '楽観性' },
    { id: 'v-risk-taking', en: 'risk-taking', ja: '冒険心' },
    { id: 'v-take-a-risk', en: 'take a risk', ja: '思いきってやってみる' },
    { id: 'v-wish', en: 'wish', ja: '〜だったらいいのにと思う' },
    { id: 'v-courage', en: 'courage', ja: '勇気' },
    { id: 'v-uncertain', en: 'uncertain', ja: '不確かな' },
    { id: 'v-hopeful', en: 'hopeful', ja: '希望を持っている' },
    { id: 'v-try-out', en: 'try out', ja: 'ためしてみる' },
    { id: 'v-adjust', en: 'adjust', ja: '調整する' },
    { id: 'v-alternative', en: 'alternative', ja: '代わりの案' },
    { id: 'v-guest-speaker', en: 'guest speaker', ja: 'ゲストの話し手' },
    { id: 'v-shake', en: 'shake', ja: 'ふるえる' },
  ],
  rounds: [
    {
      gameId: 'say-it',
      lessonId: 'c6-l3',
      items: [
        {
          id: 'c6-l3-say-01',
          text: 'I wish I were braver, but I would like to try.',
          ja: 'もっと勇気があったらいいのですが、やってみたいです。',
          contextJa: '不安と希望を両方伝えるとき',
          accept: ['I wish I was braver, but I would like to try.'],
          vocabIds: ['v-wish'],
          tipJa:
            'wish の sh は「シ」に母音をつけず、息だけで止めよう。wish I は「ウィシャイ」とつながるよ。',
        },
        {
          id: 'c6-l3-say-02',
          text: "The plan has changed, so let's look for another way.",
          ja: '予定が変わったので、別の方法を探しましょう。',
          contextJa: '柔軟に考え直すとき',
          vocabIds: ['v-flexibility'],
          tipJa:
            'look for another は「ルッフォラナザ」のように流れるよ。another の th は舌先を歯に軽く当ててね。',
        },
        {
          id: 'c6-l3-say-03',
          text: "You don't have to be sure before you take the first step.",
          ja: '最初の一歩をふみ出す前に、確信がなくてもいいんですよ。',
          contextJa: '迷っている人の背中をそっと支えるとき',
          vocabIds: ['v-risk-taking'],
          tipJa: 'have to は「ハフタ」。FIRST STEP をゆっくりはっきり言うと、やさしく届くよ。',
        },
        {
          id: 'c6-l3-say-04',
          text: 'If this path closes, another one may open.',
          ja: 'この道が閉じても、別の道が開くかもしれません。',
          contextJa: '楽観性を伝えるとき',
          vocabIds: ['v-optimism'],
          tipJa: 'closes は「クロウズィズ」と2音節。another one は「アナザワン」とつなげよう。',
        },
        {
          id: 'c6-l3-say-05',
          text: 'What is the smallest risk you could take this week?',
          ja: '今週できそうな、いちばん小さな挑戦は何ですか？',
          contextJa: '行動のハードルを下げるとき',
          vocabIds: ['v-take-a-risk'],
          tipJa: 'SMALLest RISK を強く。risk の sk のあとに「ウ」を入れないようにね。',
        },
        {
          id: 'c6-l3-say-06',
          text: 'I was nervous, but I was hopeful too, so I tried.',
          ja: '緊張していましたが、希望もあったので、やってみました。',
          contextJa: '挑戦した経験を話すとき',
          vocabIds: ['v-hopeful'],
          tipJa: 'NERvous と HOPEful の気持ちのことばを強く、was は弱く「ワズ」で。',
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c6-l3',
      items: [
        {
          id: 'c6-l3-sg-01',
          mode: 'gap',
          ja: 'もっと練習する時間があったらいいのに。',
          grammarTag: 'wish',
          vocabIds: ['v-wish'],
          before: 'I wish I ',
          after: ' more time to practice.',
          answer: 'had',
          options: ['had', 'have', 'having'],
        },
        {
          id: 'c6-l3-sg-02',
          mode: 'gap',
          ja: 'レンは、知らない人と気軽に話せたらいいのにと思っています。',
          grammarTag: 'wish',
          vocabIds: ['v-wish'],
          before: 'Wren wishes she ',
          after: ' talk to strangers easily.',
          answer: 'could',
          options: ['could', 'can', 'will'],
        },
        {
          id: 'c6-l3-sg-03',
          mode: 'fix',
          ja: '今、答えがわかればいいのに。',
          grammarTag: 'wish',
          vocabIds: ['v-uncertain'],
          sentence: 'I wish I know the answer now.',
          errorIndex: 3,
          correction: 'knew',
          fixOptions: ['knew', 'knowing', 'knows'],
        },
        {
          id: 'c6-l3-sg-04',
          mode: 'order',
          ja: 'フェリーがもっとひんぱんに来たらいいのに。',
          grammarTag: 'wish',
          vocabIds: ['v-ferry'],
          answer: 'I wish the ferry came more often.',
        },
        {
          id: 'c6-l3-sg-05',
          mode: 'fix',
          ja: '天気が変われば、計画を調整します。',
          grammarTag: 'conditional-1',
          vocabIds: ['v-adjust', 'v-flexibility'],
          sentence: 'If the weather changes, we will adjusted our plan.',
          errorIndex: 6,
          correction: 'adjust',
          fixOptions: ['adjust', 'adjusts', 'adjusting'],
        },
        {
          id: 'c6-l3-sg-06',
          mode: 'gap',
          ja: 'ヘーゼルが港を歩いていたとき、風が原稿をさらっていきました。',
          grammarTag: 'past-continuous',
          before: 'Hazel ',
          after: ' along the harbor when the wind took the notes.',
          answer: 'was walking',
          options: ['was walking', 'were walking', 'was walk'],
        },
        {
          id: 'c6-l3-sg-07',
          mode: 'order',
          ja: '始める前に、確信がなくてもいいんですよ。',
          grammarTag: 'have-to',
          vocabIds: ['v-uncertain'],
          answer: "You don't have to be sure before you begin.",
          acceptAlso: ["Before you begin, you don't have to be sure."],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c6-l3',
      clientId: 'client-wren',
      clientName: 'Wren',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'decision-support',
        'action-support',
      ],
      closingLine:
        "One island first. Just Riverbend, for one month. I'm still scared, but it's a small scared now.",
      closingLine_ja:
        'まず一つの島から。リバーベンドだけ、一か月だけ。まだこわいです。でも、今は「小さなこわい」です。',
      turns: [
        {
          id: 'c6-l3-ses-01',
          clientLine:
            "Tully's idea sounds wonderful. But I was awake all night. What if nobody wants to talk to me?",
          clientLine_ja:
            'タリーさんの話は、すてきだと思うんです。でも、昨日は一晩じゅう眠れなくて。だれもわたしと話したがらなかったら、どうしよう。',
          choices: [
            {
              id: 'c6-l3-ses-01-a',
              text: 'You feel excited and afraid at the same time. Tell me about the afraid part.',
              quality: 'best',
              skills: ['empathy', 'open-question'],
              why_ja:
                'わくわくとこわさ、両方を受けとめてるね。そのうえで、眠れなかった理由のほうへそっと扉を開いたよ。',
              clientReaction: 'Both, yes. The afraid part is louder at night.',
              clientReaction_ja: 'ええ、両方です。こわいほうは、夜になると声が大きくなるんです。',
            },
            {
              id: 'c6-l3-ses-01-b',
              text: "It does sound wonderful. What do you like most about Tully's idea?",
              quality: 'good',
              skills: ['open-question'],
              why_ja:
                'いい質問だけど、レンが今いちばん困っているのは夜も眠れない不安のほう。先にそこを聴いてあげよう。',
              clientReaction: 'The songs, of course. But the people… that part scares me.',
              clientReaction_ja: 'もちろん歌です。でも、人と会うのが…そこがこわくて。',
            },
            {
              id: 'c6-l3-ses-01-c',
              text: "Of course they'll want to talk to you. You really worry too much.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'はげましのつもりでも、「心配しすぎ」は不安を否定することばになりやすいよ。まずは「こわい」を聴こう。',
              clientReaction: 'Maybe I do. (goes quiet)',
              clientReaction_ja: 'そうかもしれません。（だまってしまう）',
            },
          ],
        },
        {
          id: 'c6-l3-ses-02',
          clientLine:
            'In the city, I wrote to ten music shops, and only one answered. It will be the same here.',
          clientLine_ja:
            '街にいたとき、十軒の楽器店に手紙を書いたのに、返事をくれたのは一軒だけでした。ここでも同じだと思うんです。',
          choices: [
            {
              id: 'c6-l3-ses-02-a',
              text: 'But one did answer. What did you do that helped you get that yes?',
              quality: 'best',
              skills: ['self-understanding', 'action-support', 'open-question'],
              why_ja:
                '九つの「返事なし」より、一つの「はい」に光を当てたね。これが楽観性。むりに明るくするのとはちがうよ。',
              clientReaction: 'That one? Hmm. I did something different with that one.',
              clientReaction_ja: 'あの一軒ですか？ うーん。あそこだけ、ちがうことをしたんです。',
            },
            {
              id: 'c6-l3-ses-02-b',
              text: 'Nine letters with no answer. That was a hard time for you.',
              quality: 'good',
              skills: ['empathy', 'active-listening'],
              why_ja:
                'つらさをちゃんと受けとめたね。次は、返事をくれた一軒にも目を向けると、レンの力が見えてくるよ。',
              clientReaction: 'It was. I almost forgot about the one that said yes.',
              clientReaction_ja:
                'つらかったです。「はい」と言ってくれた一軒のこと、忘れかけていました。',
            },
            {
              id: 'c6-l3-ses-02-c',
              text: "Maybe your letters weren't good. You should write better ones this time.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '手紙を見ていないのに、悪かったと決めつけてるね。レンの自信がもっと小さくなってしまうよ。',
              clientReaction: 'I thought they were good. Maybe I was wrong.',
              clientReaction_ja: 'いい手紙だと思っていたんですけど…。ちがったのかな。',
            },
          ],
        },
        {
          id: 'c6-l3-ses-03',
          clientLine:
            'I visited the shop and asked about one old song. We talked for an hour! But that was only one lucky day. What if someone says no?',
          clientLine_ja:
            'お店に行って、古い歌を一曲だけたずねたんです。そうしたら一時間も話しこんで！ でも、あの日は運がよかっただけ。もし断られたら？',
          choices: [
            {
              id: 'c6-l3-ses-03-a',
              text: 'If someone said no, what else could you try?',
              quality: 'best',
              skills: ['action-support', 'open-question'],
              why_ja:
                '「断られたら終わり」を「断られたら次は？」に変えたね。別の道を自分で考えることが、柔軟性の練習になるよ。',
              clientReaction: 'What else? Let me think…',
              clientReaction_ja: 'ほかに？ ええと…',
            },
            {
              id: 'c6-l3-ses-03-b',
              text: 'You could make a second plan and visit a library if someone says no.',
              quality: 'good',
              skills: ['action-support'],
              why_ja:
                '柔軟に考えるヒントになってるね。でも、レンの頭の中にもアイデアがありそう。先にきいてみよう。',
              clientReaction: 'A library is one way. I can think of others, too.',
              clientReaction_ja: '図書館も一つの手ですね。ほかにも思いつきそうです。',
            },
            {
              id: 'c6-l3-ses-03-c',
              text: 'Then your plan will fail, so you need to make a perfect one.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '完璧をめざすと、一歩めがどんどん重くなるよ。計画は、変えられるくらいでちょうどいいんだ。',
              clientReaction: 'Perfect? Then I can never start…',
              clientReaction_ja: '完璧に？ それじゃ、いつまでも始められません…。',
            },
          ],
        },
        {
          id: 'c6-l3-ses-04',
          clientLine:
            'I could ask Tully for another name. Or I could help at a market and just listen. Songs are everywhere, really.',
          clientLine_ja:
            'タリーさんに、別の人を紹介してもらえるかも。市場を手伝いながら、耳をすますのもいいな。歌って、ほんとうはどこにでもあるんですよね。',
          choices: [
            {
              id: 'c6-l3-ses-04-a',
              text: 'You just found two other ways by yourself. How does that feel?',
              quality: 'best',
              skills: ['active-listening', 'empathy'],
              why_ja:
                '「自分で見つけた」と返したのがすてき。気持ちもきいたから、レンが自分の柔軟さに気づけるよ。',
              clientReaction: "It feels lighter. I didn't know I had two more ways in me.",
              clientReaction_ja: '軽くなりました。自分の中に、あと二つも道があったなんて。',
            },
            {
              id: 'c6-l3-ses-04-b',
              text: 'Those are both great ideas. Which market would you like to visit?',
              quality: 'good',
              skills: ['rapport', 'open-question'],
              why_ja:
                '前向きな流れだね。ただ、場所を決める前に「自分で道を見つけた」ことをいっしょに味わえると、自信になるよ。',
              clientReaction: "Riverbend, maybe. It's nice to have more than one way.",
              clientReaction_ja: 'リバーベンドかな。道が一つじゃないって、いいですね。',
            },
            {
              id: 'c6-l3-ses-04-c',
              text: 'Good, then it\'s decided. I\'ll tell Tully "yes" for you.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '返事を代わりに決めちゃったね。レンはまだ考えているところ。決めるのは、いつも本人だよ。',
              clientReaction: "Wait! I didn't say yes yet.",
              clientReaction_ja: '待って！ まだ「はい」とは言ってません。',
            },
          ],
        },
        {
          id: 'c6-l3-ses-05',
          clientLine: 'But three months is still a risk. I wish I knew how it would end.',
          clientLine_ja:
            'でも、三か月って、やっぱり冒険です。どんな結末になるか、わかればいいのに。',
          choices: [
            {
              id: 'c6-l3-ses-05-a',
              text: 'Nobody can know that. What would make the risk small enough to try?',
              quality: 'best',
              skills: ['decision-support', 'action-support', 'open-question'],
              why_ja:
                '「わからない」と正直に言ったうえで、冒険を小さくする方法をきいたね。冒険心は、むちゃをすることじゃないよ。',
              clientReaction: 'Small enough… I never thought about the size of it.',
              clientReaction_ja:
                'ためせるくらい小さく…。大きさを変えるなんて、考えたこともなかった。',
            },
            {
              id: 'c6-l3-ses-05-b',
              text: "I understand. It's hard to choose when you can't see the end.",
              quality: 'good',
              skills: ['empathy'],
              why_ja:
                '不安によく寄りそえてるね。ここで「どうすれば少し小さくできる？」とつなぐと、一歩が見えてくるよ。',
              clientReaction: "It is. Maybe I don't need to choose all of it today.",
              clientReaction_ja: 'そうなんです。全部を今日決めなくても、いいのかも。',
            },
            {
              id: 'c6-l3-ses-05-c',
              text: "If you don't take risks, you will never have a really interesting life.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '背中を押すより、おどすことばに聞こえるよ。冒険の大きさは、本人が選んでいいんだ。',
              clientReaction: "That's a scary thing to say…",
              clientReaction_ja: 'こわいことを言いますね…。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'companion',
      en: "Curiosity, persistence, flexibility, optimism, risk-taking. That's all five!",
      ja: '好奇心、持続性、柔軟性、楽観性、冒険心。これで五つ、ぜんぶだね！',
    },
    {
      who: 'player',
      en: 'And Wren found them in her own story, not in a book.',
      ja: 'レンさんは、それを本じゃなくて、自分の話の中に見つけたんだよ。',
    },
    {
      who: 'companion',
      en: 'One island, one month. {{player}}, she needs a plan. And I love plans!',
      ja: '一つの島、一か月。{{player}}、計画がいるね。ぼく、計画だいすき！',
    },
  ],
}
