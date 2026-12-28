import type { LessonContent } from '../types'

export const c6l6: LessonContent = {
  id: 'c6-l6',
  titleEn: 'Follow-up Call',
  titleJa: 'フォローアップの電話',
  topicJa: '「前回〜と言っていましたね」と伝える',
  bubbleJa: 'レンさんに電話する日だよ。何から話そうか？',
  games: ['sentence-garden', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Two weeks later, the lighthouse is warm and quiet. {{companion}} is reading its notes next to the phone.',
      ja: '二週間後、灯台はあたたかく静かだ。電話のそばで、{{companion}}がメモを読んでいる。',
    },
    {
      who: 'companion',
      en: '{{player}}, the session is finished. So why do we call?',
      ja: '{{player}}、相談はもう終わったよね。どうして電話するの？',
    },
    {
      who: 'player',
      en: 'The session is finished, but her story isn\'t. A call says, "We remember you."',
      ja: '相談は終わっても、レンさんの物語は続いてるから。電話はね、「覚えていますよ」って伝えるものなんだ。',
    },
    {
      who: 'companion',
      en: "Aunt Rowan told me that a good follow-up starts with the client's own words.",
      ja: 'いいフォローアップは相談者のことばから始まるって、ローワンおばさんが言ってたよ。',
    },
    {
      who: 'narrator',
      en: 'Before they can call, the phone rings. It is Tansy.',
      ja: 'かける前に、電話が鳴る。タンジーだ。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'Good morning! I saw Clover yesterday. She said that she was fine. But her ears were down.',
      ja: 'おはようございます！ きのう、クローバーさんに会いました。だいじょうぶって言ってたんです。でも、耳が下がっていて。',
    },
    {
      who: 'companion',
      en: 'I know this one! On our first day, a rabbit told us that she was fine, too. It was the same rabbit!',
      ja: 'それ、知ってる！ ぼくたちの最初の日にも、だいじょうぶって言ったウサギがいたよ。同じウサギだ！',
    },
    { who: 'player', en: 'Did she say anything else?', ja: 'ほかに、何か言ってた？' },
    {
      who: 'client',
      name: 'Tansy',
      en: "She said that she wasn't ready to talk yet. So I stopped asking, and we washed the floor together.",
      ja: 'まだ話す気持ちになれないって。だから、きくのをやめて、いっしょに床をあらいました。',
    },
    {
      who: 'player',
      en: 'That was good listening, Tansy.',
      ja: 'それは、とてもいい「聴き方」だったね、タンジー。',
    },
    {
      who: 'companion',
      en: 'And now, Wren. I wrote her words down. "It\'s a small scared now."',
      ja: 'さあ、次はレンさんだね。ことばをメモしておいたよ。「今は小さなこわいです」って。',
    },
    { who: 'player', en: "Perfect. Let's start there.", ja: 'ばっちり。そこから始めよう。' },
  ],
  vocab: [
    { id: 'v-follow-up', en: 'follow-up', ja: 'フォローアップ・その後の支援' },
    { id: 'v-last-time', en: 'last time', ja: '前回' },
    { id: 'v-since-then', en: 'since then', ja: 'それ以来' },
    { id: 'v-mention', en: 'mention', ja: '話に出す・ふれる' },
    { id: 'v-remind', en: 'remind', ja: '思い出させる' },
    { id: 'v-check-in', en: 'check in', ja: '様子をたずねる' },
    { id: 'v-encourage', en: 'encourage', ja: 'はげます' },
    { id: 'v-phone-call', en: 'phone call', ja: '電話（の通話）' },
    { id: 'v-go-well', en: 'go well', ja: 'うまくいく' },
    { id: 'v-invite', en: 'invite', ja: '招く・さそう' },
    { id: 'v-grandson', en: 'grandson', ja: '孫（男の子）' },
    { id: 'v-by-the-way', en: 'by the way', ja: 'ところで' },
  ],
  rounds: [
    {
      gameId: 'sentence-garden',
      lessonId: 'c6-l6',
      items: [
        {
          id: 'c6-l6-sg-01',
          mode: 'gap',
          ja: 'レンは、やってみたいと私に言いました。',
          grammarTag: 'reported-speech',
          vocabIds: ['v-mention'],
          before: 'Wren ',
          after: ' me that she wanted to try.',
          answer: 'told',
          options: ['told', 'said', 'say'],
        },
        {
          id: 'c6-l6-sg-02',
          mode: 'gap',
          ja: '前回、緊張しているとおっしゃっていましたね。',
          grammarTag: 'reported-speech',
          vocabIds: ['v-last-time', 'v-nervous'],
          before: 'Last time, you ',
          after: ' that you were nervous.',
          answer: 'said',
          options: ['said', 'told', 'says'],
        },
        {
          id: 'c6-l6-sg-03',
          mode: 'fix',
          ja: 'キビは、迷子のような気持ちだと言いました。',
          grammarTag: 'reported-speech',
          vocabIds: ['v-feeling'],
          sentence: 'Kibi said that he feel lost.',
          errorIndex: 4,
          correction: 'felt',
          fixOptions: ['felt', 'feeling', 'to feel'],
        },
        {
          id: 'c6-l6-sg-04',
          mode: 'fix',
          ja: '彼女は、パン屋が閉まっていると私たちに言いました。',
          grammarTag: 'reported-speech',
          vocabIds: ['v-tell'],
          sentence: 'She said us that the bakery was closed.',
          errorIndex: 1,
          correction: 'told',
          fixOptions: ['told', 'spoke', 'talked'],
        },
        {
          id: 'c6-l6-sg-05',
          mode: 'order',
          ja: 'やってみたいと、私に話してくれましたね。',
          grammarTag: 'reported-speech',
          vocabIds: ['v-remind'],
          answer: 'You told me that you wanted to try.',
          acceptAlso: ['You told me you wanted to try that.'],
        },
        {
          id: 'c6-l6-sg-06',
          mode: 'order',
          ja: '彼女は、話す準備ができたと言いました。',
          grammarTag: 'reported-speech',
          vocabIds: ['v-ready'],
          answer: 'She said that she was ready to talk.',
        },
        {
          id: 'c6-l6-sg-07',
          mode: 'gap',
          ja: '前回の相談から、お気持ちはいかがですか？',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-follow-up', 'v-since-then'],
          before: 'How have you ',
          after: ' feeling since our last session?',
          answer: 'been',
          options: ['been', 'be', 'being'],
        },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c6-l6',
      items: [
        {
          id: 'c6-l6-say-01',
          text: 'Last time, you said that you were nervous about the visit.',
          ja: '前回、訪問のことで緊張しているとおっしゃっていましたね。',
          contextJa: '前回のことばから電話を始めるとき',
          vocabIds: ['v-last-time'],
          tipJa:
            'that you were は弱く速く、NERvous と VIsit を強く。visit の v は下くちびるに歯を軽く当ててね。',
        },
        {
          id: 'c6-l6-say-02',
          text: 'You told me that humming helped you. Is it still helping?',
          ja: 'ハミングが役に立ったと話してくれましたね。今も助けになっていますか？',
          contextJa: '相談者の工夫を思い出してもらうとき',
          vocabIds: ['v-remind'],
          tipJa: 'helped you は「ヘゥプチュ」に近い音になるよ。STILL を少し強く言おう。',
        },
        {
          id: 'c6-l6-say-03',
          text: 'How have you been feeling since we last talked?',
          ja: '前回お話ししてから、お気持ちはいかがですか？',
          contextJa: 'その後の様子をたずねるとき',
          vocabIds: ['v-since-then'],
          tipJa:
            'have you been は軽く、FEELing と TALKED をはっきり。talked の ed は「ト」の音だよ。',
        },
        {
          id: 'c6-l6-say-04',
          text: 'You said that you wanted to write a letter. How did it go?',
          ja: '手紙を書きたいとおっしゃっていましたね。いかがでしたか？',
          contextJa: '行動の結果を聴くとき',
          vocabIds: ['v-follow-up'],
          tipJa:
            'How did it go? は「ハウディディッゴウ」とひとまとまりで。責める声にならないよう、やわらかくね。',
        },
        {
          id: 'c6-l6-say-05',
          text: "She told us that she wasn't ready to talk yet.",
          ja: 'まだ話す準備ができていないと、彼女は言っていました。',
          contextJa: '仲間に状況を伝えるとき',
          vocabIds: ['v-ready'],
          tipJa: "told us は「トウルダス」とつながるよ。wasn't の最後の t は軽く止めるだけ。",
        },
        {
          id: 'c6-l6-say-06',
          text: 'Thank you for telling me. Shall we change the plan a little?',
          ja: '話してくれてありがとうございます。計画を少し変えてみましょうか？',
          contextJa: 'うまくいかなかった話を聴いたあと',
          vocabIds: ['v-change'],
          tipJa:
            'Thank の th は舌先を歯に軽く当てて。a little は「アリル」に近く聞こえることもあるよ。',
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c6-l6',
      clientId: 'client-wren',
      clientName: 'Wren',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'action-support',
      ],
      closingLine:
        "Yes, please call again. And tell Tully that his song isn't alone now. It has a whole page of friends.",
      closingLine_ja:
        'はい、また電話してください。それからタリーさんに、あの歌はもうひとりぼっちじゃないって伝えてください。同じページに、友だちがたくさんいるんです。',
      turns: [
        {
          id: 'c6-l6-ses-01',
          clientLine:
            "Hello? Oh, it's you! I'm in Riverbend, in the rain, under a very small leaf.",
          clientLine_ja:
            'もしもし？ わあ、お電話うれしいです！ 今リバーベンドです。雨の中、とっても小さな葉っぱの下にいます。',
          choices: [
            {
              id: 'c6-l6-ses-01-a',
              text: "It's good to hear your voice, Wren. Is this a good time to talk?",
              quality: 'best',
              skills: ['rapport'],
              why_ja:
                '声が聞けた喜びを伝えてから、都合を確かめたね。電話では相手のまわりが見えないから、このひとことが大事だよ。',
              clientReaction: "It is. The leaf is small, but it's cozy.",
              clientReaction_ja: 'はい。葉っぱは小さいけど、居心地はいいんです。',
            },
            {
              id: 'c6-l6-ses-01-b',
              text: "It's good to hear your voice, Wren. How did the visit go?",
              quality: 'good',
              skills: ['rapport', 'open-question'],
              why_ja:
                'よく覚えていてくれた質問だね。雨の中みたいだから、先に「今話せますか」ときけると、もっとていねいだよ。',
              clientReaction: 'Let me move under the leaf first. OK. The visit…',
              clientReaction_ja: 'ちょっと葉っぱの下に入りますね。はい、どうぞ。訪問は…',
            },
            {
              id: 'c6-l6-ses-01-c',
              text: 'Hello, Wren. Did you finish all the steps in your plan?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['too-casual'],
              why_ja:
                '宿題のチェックみたいに聞こえるかも。フォローアップは、できたかどうかを調べる電話じゃないよ。',
              clientReaction: 'All the steps? Um… yes, but…',
              clientReaction_ja: '全部のステップですか？ えっと…はい、でも…',
            },
          ],
        },
        {
          id: 'c6-l6-ses-02',
          clientLine:
            'I went to see Nettie on Monday. I wrote the letter, I hummed, I did everything. And she said no.',
          clientLine_ja:
            '月曜日に、ネッティーさんに会いに行きました。手紙も書いて、ハミングもして、全部やったんです。それでも、断られました。',
          choices: [
            {
              id: 'c6-l6-ses-02-a',
              text: 'You did every step, and she still said no. That must hurt.',
              quality: 'best',
              skills: ['empathy', 'active-listening'],
              why_ja:
                'がんばったことと、痛みの両方を返したね。すぐに解決へ行かず、いっしょに立ち止まれたよ。',
              clientReaction: '(a small breath) It did. Thank you for saying that.',
              clientReaction_ja:
                '（小さく息をつく）痛かったです。そう言ってもらえて、ほっとしました。',
            },
            {
              id: 'c6-l6-ses-02-b',
              text: "I'm sorry to hear that. Did she tell you the reason?",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '気づかいのあるひとことだね。理由の前に、断られたレンの気持ちにもう少しいてあげよう。',
              clientReaction: 'She was tired, she said. But it hurt a lot.',
              clientReaction_ja: '疲れているからって。でも、すごくこたえました。',
            },
            {
              id: 'c6-l6-ses-02-c',
              text: "That's all right. There are many other singers in Riverbend.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '前向きだけど、レンの「痛い」を飛びこえちゃったね。ほかの人の話は、受けとめたあとでいいよ。',
              clientReaction: 'I know. But I wanted to hear Nettie…',
              clientReaction_ja: 'わかっています。でも、ネッティーさんの歌が聴きたかったんです…。',
            },
          ],
        },
        {
          id: 'c6-l6-ses-03',
          clientLine:
            'I was walking home when I thought, "You see? You can\'t do this." I almost threw my pen in the river.',
          clientLine_ja:
            '帰り道を歩いていたら、「ほら、やっぱり無理なんだ」って思ってしまって。もう少しで、ペンを川に投げるところでした。',
          choices: [
            {
              id: 'c6-l6-ses-03-a',
              text: 'You told me before that it was "a small scared." How big is it today?',
              quality: 'best',
              skills: ['active-listening', 'action-support', 'open-question'],
              why_ja:
                'レン自身のことばを大切に覚えていたね。前と今をくらべる物差しになるから、変化に自分で気づけるよ。',
              clientReaction: "I said that? Ha! Today it's… medium. But I still have the pen.",
              clientReaction_ja:
                'そんなこと言いましたっけ？ ふふ。今日は…中くらい。でも、ペンはまだ持ってます。',
            },
            {
              id: 'c6-l6-ses-03-b',
              text: "Please don't stop now. You have been working so hard on this.",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '努力を見ているのは伝わるね。でも「やめないで」は、時に重い荷物になるよ。今の気持ちの大きさをきいてみよう。',
              clientReaction: "I didn't throw it. I still have the pen in my wing.",
              clientReaction_ja: '投げませんでした。ペンは、まだ羽の中にあります。',
            },
            {
              id: 'c6-l6-ses-03-c',
              text: 'You told me that you wanted to do this, so you need to continue.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '本人のことばを、約束を守らせる道具にしちゃったね。覚えていることは、支えるために使おう。',
              clientReaction: 'I did say that. Now I feel worse.',
              clientReaction_ja: 'たしかに言いました。…もっとつらくなってきました。',
            },
          ],
        },
        {
          id: 'c6-l6-ses-04',
          clientLine:
            "And then something odd happened. I was sitting by the mill when Nettie's grandson came. He was humming her song, and it was all wrong!",
          clientLine_ja:
            'そのあと、不思議なことがあって。水車のそばに座っていたら、ネッティーさんのお孫さんが来たんです。おばあさんの歌をハミングしていて、それが、ぜんぜんちがうの！',
          choices: [
            {
              id: 'c6-l6-ses-04-a',
              text: "You weren't expecting him! What did you do when you heard it?",
              quality: 'best',
              skills: ['open-question', 'action-support'],
              why_ja:
                '偶然のできごとに興味を持って、「そのときどうした？」ときいたね。チャンスをつかんだのはレンの行動だと見えてくるよ。',
              clientReaction: "What did I do? I couldn't stop myself.",
              clientReaction_ja: 'どうしたかって？ がまんできなかったんです。',
            },
            {
              id: 'c6-l6-ses-04-b',
              text: "That's a funny moment. Do all the children there know the old songs?",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '楽しく聴けてるね。でも、子どもたち全体の話より、その場でレンがどう動いたかを聴いてみたいな。',
              clientReaction: 'Not all of them. But he knew half of it, so I had to join in.',
              clientReaction_ja:
                'みんなじゃないです。でも、その子は半分知っていたから、つい入っちゃって。',
            },
            {
              id: 'c6-l6-ses-04-c',
              text: 'Children often get songs wrong. You should ask an adult next time.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'まちがったハミングが、実は宝物の入口かも。思いがけないできごとを、すぐ捨てないようにしよう。',
              clientReaction: 'But he was wonderful! Let me finish…',
              clientReaction_ja: 'でも、すてきな子だったんです！ 最後まで聞いて…。',
            },
          ],
        },
        {
          id: 'c6-l6-ses-05',
          clientLine:
            "I hummed it back, the right way. Then he asked me to write it down, because he wanted to sing it for her birthday. We've been meeting every day!",
          clientLine_ja:
            'わたし、正しいほうをハミングして返したんです。そうしたら、おばあさんの誕生日に歌いたいから書いてほしいって。それから毎日会っているんですよ！',
          choices: [
            {
              id: 'c6-l6-ses-05-a',
              text: 'You stayed curious, and a new door opened. What does that change in your plan?',
              quality: 'best',
              skills: ['self-understanding', 'action-support', 'open-question'],
              why_ja:
                '偶然と、レンの好奇心をつなげて見せたね。計画をどう変えるかも、本人に任せているよ。',
              clientReaction: 'My plan? Oh, step two is completely different now.',
              clientReaction_ja: '計画？ ああ、ステップ2は、もうまったく別のものになりました。',
            },
            {
              id: 'c6-l6-ses-05-b',
              text: "That's wonderful news! I'm so happy that things went well in the end.",
              quality: 'good',
              skills: ['rapport', 'empathy'],
              why_ja:
                'いっしょに喜べるのはすてき。ただ、「運がよかった」で終わらないように、レンの力にもふれてみよう。',
              clientReaction: 'Me too! And now my plan needs a new step two.',
              clientReaction_ja: 'わたしもです！ それで、ステップ2を新しくしなくちゃ。',
            },
            {
              id: 'c6-l6-ses-05-c',
              text: "But the plan was to hear Nettie. Let's go back to your first step.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['changing-topic'],
              why_ja:
                '計画は、守るためじゃなく進むためのもの。今起きているいいことに合わせて、変えて大丈夫だよ。',
              clientReaction: "Go back? But I'm already somewhere better.",
              clientReaction_ja: 'もどるんですか？ もう、もっといい場所にいるのに。',
            },
          ],
        },
        {
          id: 'c6-l6-ses-06',
          clientLine:
            "First, the birthday song. Then I'll ask his family who else remembers. And I've decided to stay for a second month!",
          clientLine_ja:
            'まず、誕生日の歌。それから、ほかに覚えている人がいないか、ご家族にきいてみます。それにわたし、もう一か月続けることにしました！',
          choices: [
            {
              id: 'c6-l6-ses-06-a',
              text: 'You changed the plan yourself. Shall I call again after the birthday?',
              quality: 'best',
              skills: ['action-support', 'rapport'],
              why_ja:
                '「自分で変えた」と伝えて、次の連絡も約束したね。支えながら、主役はレンのままだよ。',
              clientReaction: "I did, didn't I? Yes, after the birthday is perfect.",
              clientReaction_ja: '自分で変えたんですね、わたし。はい、誕生日のあとがいいです。',
            },
            {
              id: 'c6-l6-ses-06-b',
              text: "That's a great plan. I hope that you enjoy the birthday party.",
              quality: 'good',
              skills: ['rapport'],
              why_ja: 'あたたかい終わり方だね。次にいつ話すかも決めておくと、つながりが続くよ。',
              clientReaction: "Thank you. I'd like to tell you about it some day.",
              clientReaction_ja: 'ありがとうございます。いつか、その話も聞いてくださいね。',
            },
            {
              id: 'c6-l6-ses-06-c',
              text: 'Two months may be too long. Are you sure about that?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '自分で決めた直後に疑われると、足がすくんじゃう。心配なら、まず理由を聴いてみよう。',
              clientReaction: 'I was sure… a minute ago.',
              clientReaction_ja: 'さっきまでは…自信があったんですけど。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'companion',
      en: "Nettie said no, and it still became something good. I didn't expect that.",
      ja: 'ネッティーさんには断られたのに、いいことにつながったね。予想してなかったよ。',
    },
    {
      who: 'player',
      en: 'Neither did Wren. But she was sitting by the mill with her pen.',
      ja: 'レンさんもね。でも、ちゃんとペンを持って、水車のそばにいたんだよ。',
    },
    {
      who: 'narrator',
      en: '{{companion}} writes one more line in its notes: "Call after the birthday."',
      ja: '{{companion}}はメモに一行書きたす。「誕生日のあとに電話」。',
    },
  ],
}
