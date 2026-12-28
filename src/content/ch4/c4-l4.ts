import type { LessonContent } from '../types'

export const c4l4: LessonContent = {
  id: 'c4-l4',
  titleEn: 'Learning New Skills',
  titleJa: '新しいスキルを学ぶ',
  topicJa: '学び直し（リスキリング）と need to',
  bubbleJa: 'ギアウェルさんが学校に行くんだって！ ぼくも、ついていっていい？',
  games: ['sentence-garden', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'The Night Workshop is inside a hollow tree. Fireflies sit on the branches and work as lamps.',
      ja: '「夜の教室」は、大きな木のうろの中にある。ホタルたちが枝にとまって、ランプの役をしている。',
    },
    {
      who: 'client',
      name: 'Lumen',
      en: "Welcome! I'm Lumen, the instructor. We teach new skills for new work. People call it reskilling.",
      ja: 'ようこそ！ 講師のルーメンです。ここでは、新しい仕事のための新しいスキルを教えています。「リスキリング」と呼ばれるものですね。',
    },
    {
      who: 'companion',
      en: 'Gearwell, can you just download the lesson?',
      ja: 'ギアウェルさん、授業をダウンロードしちゃえばいいんじゃない？',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'I was made before downloads. I need to learn the slow way. Like a person.',
      ja: '私は、ダウンロードがなかった時代に作られたんです。ゆっくり学ぶしかありません。人間と同じですね。',
    },
    {
      who: 'player',
      en: "I'm learning English the slow way, too. We can be slow together.",
      ja: 'わたしも、英語をゆっくり学んでいるところです。いっしょにゆっくり行きましょう。',
    },
    {
      who: 'client',
      name: 'Lumen',
      en: 'The garden data is shown here. You need to touch the screen very gently.',
      ja: '庭のデータは、ここに表示されます。画面には、そっとふれてくださいね。',
    },
    {
      who: 'narrator',
      en: 'Gearwell reaches out one copper finger. Water runs out of it. The screen turns pink, and then black.',
      ja: 'ギアウェルが銅の指を一本のばす。そこから水が流れ出す。画面はピンクになって、それから真っ黒になった。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'I am so sorry. Maybe I am too old for this.',
      ja: '本当に申し訳ありません。私には、もう遅いのかもしれません。',
    },
    {
      who: 'client',
      name: 'Lumen',
      en: "I'm a firefly, Gearwell. I burned six screens in my first week.",
      ja: 'ギアウェルさん、私はホタルですよ。最初の週に、画面を六枚こがしました。',
    },
    {
      who: 'narrator',
      en: 'Something in his wooden chest creaks. It might be a laugh.',
      ja: '木の胸の中で、何かがギッと鳴る。笑ったのかもしれない。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: '{{player}}, can we talk? The chair outside looks strong.',
      ja: '{{player}}さん、お話しできますか？ 外のいすは、丈夫そうですから。',
    },
  ],
  vocab: [
    {
      id: 'v-reskill',
      en: 'reskill',
      ja: '新しいスキルを学び直す',
    },
    {
      id: 'v-training',
      en: 'training',
      ja: '研修・訓練',
    },
    {
      id: 'v-course',
      en: 'course',
      ja: '講座・コース',
    },
    {
      id: 'v-beginner',
      en: 'beginner',
      ja: '初心者',
    },
    {
      id: 'v-instructor',
      en: 'instructor',
      ja: '講師',
    },
    {
      id: 'v-basic',
      en: 'basic',
      ja: '基本の',
    },
    {
      id: 'v-knowledge',
      en: 'knowledge',
      ja: '知識',
    },
    {
      id: 'v-experience',
      en: 'experience',
      ja: '経験',
    },
    {
      id: 'v-certificate',
      en: 'certificate',
      ja: '修了証・証明書',
    },
    {
      id: 'v-progress',
      en: 'progress',
      ja: '進歩',
    },
    {
      id: 'v-sign-up',
      en: 'sign up',
      ja: '申し込む',
    },
    {
      id: 'v-step-by-step',
      en: 'step by step',
      ja: '一歩ずつ',
    },
  ],
  rounds: [
    {
      gameId: 'sentence-garden',
      lessonId: 'c4-l4',
      items: [
        {
          id: 'c4-l4-sg-01',
          mode: 'order',
          ja: '今日、講座に申し込む必要があります。',
          grammarTag: 'need-to',
          vocabIds: ['v-sign-up', 'v-course'],
          answer: 'You need to sign up for the course today.',
          acceptAlso: [
            'Today you need to sign up for the course.',
            'You need to sign up today for the course.',
          ],
        },
        {
          id: 'c4-l4-sg-02',
          mode: 'gap',
          ja: '彼は新しいスキルを一つ学ぶ必要があります。',
          grammarTag: 'need-to',
          vocabIds: ['v-skill'],
          before: 'He needs ',
          after: ' one new skill.',
          answer: 'to learn',
          options: ['to learn', 'learn', 'learning'],
        },
        {
          id: 'c4-l4-sg-03',
          mode: 'fix',
          ja: 'ギアウェルは毎日練習する必要があります。',
          grammarTag: 'need-to',
          vocabIds: ['v-practice'],
          sentence: 'Gearwell need to practice every day.',
          errorIndex: 1,
          correction: 'needs',
          fixOptions: ['needs', 'needing', 'are'],
        },
        {
          id: 'c4-l4-sg-04',
          mode: 'order',
          ja: '私はまず何を学ぶ必要がありますか？',
          grammarTag: 'need-to',
          answer: 'What do I need to learn first?',
          acceptAlso: [
            'What do I first need to learn?',
            'First what do I need to learn?',
            'What do I need to first learn?',
            'What first do I need to learn?',
          ],
        },
        {
          id: 'c4-l4-sg-05',
          mode: 'gap',
          ja: '専門家になる必要はありません。',
          grammarTag: 'need-to',
          before: 'You ',
          after: ' to be an expert.',
          answer: "don't need",
          options: ["don't need", 'not need', "aren't need"],
        },
        {
          id: 'c4-l4-sg-06',
          mode: 'fix',
          ja: '研修は次の火曜日に始まります。',
          grammarTag: 'modal-prediction',
          vocabIds: ['v-training'],
          sentence: 'The training will starts next Tuesday.',
          errorIndex: 3,
          correction: 'start',
          fixOptions: ['start', 'starting', 'started'],
        },
        {
          id: 'c4-l4-sg-07',
          mode: 'gap',
          ja: 'この講座は、ホタルの講師によって教えられています。',
          grammarTag: 'passive',
          vocabIds: ['v-course'],
          before: 'This course is ',
          after: ' by a firefly.',
          answer: 'taught',
          options: ['taught', 'teach', 'teaching'],
        },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c4-l4',
      items: [
        {
          id: 'c4-l4-say-01',
          text: 'What do I need to learn first?',
          ja: 'まず何を学ぶ必要がありますか？',
          contextJa: '学び始める前に確かめるとき',
          vocabIds: [],
          tipJa: 'need to は d をのみこんで「ニートゥ」。first の ir は口を小さく開けて。',
        },
        {
          id: 'c4-l4-say-02',
          text: "You don't need to learn everything at once.",
          ja: '一度に全部を学ぶ必要はありませんよ。',
          contextJa: 'あせっている相手に声をかけるとき',
          vocabIds: [],
          tipJa:
            'at once は「アットワンス」をつなげて「アッワンス」。everything の th は舌先を軽くはさんで。',
        },
        {
          id: 'c4-l4-say-03',
          text: 'Which skills do you already have?',
          ja: 'すでに持っているスキルはどれですか？',
          contextJa: '今ある力をいっしょに確かめるとき',
          vocabIds: ['v-skill'],
          tipJa: 'already は RE を強く「オールレディ」。l と r が続くので、ゆっくりで大丈夫。',
        },
        {
          id: 'c4-l4-say-04',
          text: 'I signed up for a beginner course last week.',
          ja: '先週、初心者コースに申し込みました。',
          contextJa: '学び始めたことを話すとき',
          vocabIds: ['v-sign-up', 'v-beginner', 'v-course'],
          tipJa: 'signed up は「サインダップ」とつなげるよ。sign の g は読まないからね。',
        },
        {
          id: 'c4-l4-say-05',
          text: 'We can learn new skills step by step.',
          ja: '新しいスキルは、一歩ずつ学んでいけます。',
          contextJa: '無理のない学び方をすすめるとき',
          vocabIds: ['v-skill', 'v-step-by-step'],
          tipJa: 'step by step は、二つの step をはっきり、by は軽く読むとリズムが出るよ。',
        },
        {
          id: 'c4-l4-say-06',
          text: 'Your experience will help you in this training.',
          ja: 'この研修では、あなたの経験が役に立ちますよ。',
          contextJa: '経験のある人が学び直すとき',
          vocabIds: ['v-experience', 'v-training'],
          tipJa: 'experience は PE を強く「イクスピアリエンス」。最後の ce は「ス」と軽く。',
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c4-l4',
      clientId: 'client-gearwell',
      clientName: 'Gearwell',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'work-understanding',
      ],
      closingLine:
        'For thirty years my card had one line. On Tuesday I will add a new one. In pencil, for now.',
      closingLine_ja:
        '三十年間、私のカードは一行だけでした。火曜日に、新しい一行を書き足します。今はまだ、えんぴつで。',
      turns: [
        {
          id: 'c4-l4-ses-01',
          clientLine:
            'I broke a screen with one finger. The young robots finished the lesson in a minute.',
          clientLine_ja:
            '指一本で画面をこわしてしまいました。若いロボットたちは、一分で授業を終えたんです。',
          vocabIds: [],
          choices: [
            {
              id: 'c4-l4-ses-01-a',
              text: 'It was hard to sit there and feel so slow.',
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '「遅い自分」がつらかった気持ちを、そっと言葉にできたね。はげます前に、まずここに寄りそうのが大切だよ。',
              clientReaction: 'Yes. Slow is a heavy word. But it is the right one.',
              clientReaction_ja: 'はい。「遅い」は重い言葉です。でも、そのとおりなんです。',
            },
            {
              id: 'c4-l4-ses-01-b',
              text: "It's okay. Everyone breaks a screen sometimes, even Lumen.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '場をなごませる、やさしい一言だね。こわしたことよりも、「遅い」と感じたつらさのほうにふれてみよう。',
              clientReaction: 'Six screens. Yes. That is kind of her.',
              clientReaction_ja: '六枚でしたね。ええ。ルーメンさんはやさしいです。',
            },
            {
              id: 'c4-l4-ses-01-c',
              text: 'You need to be more careful with expensive machines.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '本人がいちばん反省しているところだよ。注意されると、もう教室に戻りにくくなってしまうね。',
              clientReaction: 'I know. I will not touch them again.',
              clientReaction_ja: 'わかっています。もうさわりません。',
            },
          ],
        },
        {
          id: 'c4-l4-ses-02',
          clientLine:
            'Still, I do not want to go home yet. Those numbers on the screen… I want to understand them.',
          clientLine_ja:
            'それでも、まだ帰りたくないんです。画面のあの数字を…わかるようになりたいんです。',
          vocabIds: [],
          choices: [
            {
              id: 'c4-l4-ses-02-a',
              text: 'What do you want to do with the numbers?',
              quality: 'best',
              skills: ['open-question', 'work-understanding'],
              antiPatterns: [],
              why_ja:
                '学ぶこと自体ではなく、「学んで何をしたいか」を聞いたね。目的が見えると、必要なスキルもしぼれるよ。',
              clientReaction:
                'I want to help the gardeners. They look at the screen, and they look lost.',
              clientReaction_ja:
                '庭師さんたちを手伝いたいんです。みんな画面を見て、困った顔をしていますから。',
            },
            {
              id: 'c4-l4-ses-02-b',
              text: "That's great! Do you like working with numbers?",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                '前向きな気持ちを受けとめたね。ただ、「はい・いいえ」で終わるので、数字の先にある願いまでは届きにくいかも。',
              clientReaction: 'Not really. I like the plants behind the numbers.',
              clientReaction_ja: 'そうでもないんです。数字の向こうにいる植物が好きなんです。',
            },
            {
              id: 'c4-l4-ses-02-c',
              text: 'Then you need to study software for a year.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'いきなり大きな計画を渡されると、小さく生まれた「知りたい」がしぼんでしまうよ。',
              clientReaction: 'A year? I only wanted to understand one number.',
              clientReaction_ja: '一年ですか？ 私は数字を一つ、わかりたかっただけなんですが。',
            },
          ],
        },
        {
          id: 'c4-l4-ses-03',
          clientLine:
            'The sensor says "dry," but it never says why. I look at the leaf, and I know why.',
          clientLine_ja:
            'センサーは「乾いています」と言います。でも、理由は言いません。私は葉っぱを見れば、理由がわかるんです。',
          vocabIds: ['v-sensor'],
          choices: [
            {
              id: 'c4-l4-ses-03-a',
              text: 'You can explain the data, because you know the plants.',
              quality: 'best',
              skills: ['work-understanding', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                'データと経験をつなげられる、という強みを見つけて返したね。古い知識が、新しい仕事の土台になるよ。',
              clientReaction: 'Explain the data… My thirty years are not old news, then.',
              clientReaction_ja:
                'データを説明する…。では、私の三十年は、時代おくれではないんですね。',
            },
            {
              id: 'c4-l4-ses-03-b',
              text: 'I see. So the sensor only tells you a part of the story.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: [],
              why_ja:
                'センサーの限界をよく聴きとれたね。その「残りの部分」を知っているのがギアウェルさんだ、と伝えられるともっといいよ。',
              clientReaction: 'Yes. The short part.',
              clientReaction_ja: 'はい。短いほうの部分だけです。',
            },
            {
              id: 'c4-l4-ses-03-c',
              text: 'But will the gardeners listen to an old robot now?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '本人がいちばん気にしているところを突いてしまったね。自信が出てきた場面では、その芽を守ろう。',
              clientReaction: 'I ask myself that every night.',
              clientReaction_ja: '毎晩、自分にそう問いかけています。',
            },
          ],
        },
        {
          id: 'c4-l4-ses-04',
          clientLine: 'Lumen gave me a list. Twelve courses! What do I need to learn?',
          clientLine_ja:
            'ルーメンさんが一覧をくれました。講座が十二個も！ 何を学べばいいんでしょう？',
          vocabIds: ['v-course'],
          choices: [
            {
              id: 'c4-l4-ses-04-a',
              text: 'What can you already do, and what is still missing?',
              quality: 'best',
              skills: ['work-understanding', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「もうできること」と「足りないこと」を分ける問いだね。リスキリングは、ゼロからのやり直しではないとわかるよ。',
              clientReaction:
                'I know plants. I like talking. Missing… the screen. Only the screen!',
              clientReaction_ja:
                '植物は知っています。話すのも好きです。足りないのは…画面。画面だけです！',
            },
            {
              id: 'c4-l4-ses-04-b',
              text: 'Can you start with just one or two courses?',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '現実的でいい助言だね。でも、どれを選ぶかを本人が考える時間があると、学びが自分のものになるよ。',
              clientReaction: 'One. Then the screen one. The rest I know, more or less.',
              clientReaction_ja: '一つですね。では、画面の講座を。ほかは、だいたいわかりますから。',
            },
            {
              id: 'c4-l4-ses-04-c',
              text: 'Take the data course. I will sign you up for it now.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '親切のつもりでも、本人の代わりに決めてしまっているよ。選ぶのは、いつも相談者さん。',
              clientReaction: 'Oh. You are fast, too. Like the young robots.',
              clientReaction_ja: 'ああ。あなたも速いんですね。若いロボットたちみたいに。',
            },
          ],
        },
        {
          id: 'c4-l4-ses-05',
          clientLine: 'So I need one new skill. One! I thought I needed twelve.',
          clientLine_ja: '必要な新しいスキルは一つ。一つだけです！ 十二個いると思っていました。',
          vocabIds: ['v-experience', 'v-skill'],
          choices: [
            {
              id: 'c4-l4-ses-05-a',
              text: 'Yes. One new skill, together with thirty years of experience.',
              quality: 'best',
              skills: ['active-listening', 'work-understanding'],
              antiPatterns: [],
              why_ja:
                '「一つ足す」と「三十年ある」を並べて返したね。学び直しの大きさが、ちょうどよく見えてくるよ。',
              clientReaction: 'Together. I like that word more than "new."',
              clientReaction_ja: '「合わせて」。私は「新しい」より、その言葉のほうが好きです。',
            },
            {
              id: 'c4-l4-ses-05-b',
              text: "That's right! I think the course will be really easy for you.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '明るい応援だね。ただ、「簡単」と言われると、つまずいたときに言い出しにくくなることもあるよ。',
              clientReaction: 'Easy? We will see. I will bring my own towel.',
              clientReaction_ja: '簡単、ですか？ どうでしょう。自分のタオルを持っていきます。',
            },
            {
              id: 'c4-l4-ses-05-c',
              text: 'Only one? You will need many more in the future.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '間違いではないけれど、やっと軽くなった荷物を、また重くしてしまうね。今は一つで十分だよ。',
              clientReaction: 'Many more. Of course. I am tired now.',
              clientReaction_ja: 'もっとたくさん。そうですよね。なんだか疲れました。',
            },
          ],
        },
        {
          id: 'c4-l4-ses-06',
          clientLine: 'The beginner course starts on Tuesday. I might break another screen.',
          clientLine_ja: '初心者コースは火曜日に始まります。また画面をこわすかもしれません。',
          vocabIds: ['v-beginner'],
          choices: [
            {
              id: 'c4-l4-ses-06-a',
              text: "That's possible. What will help you on the day?",
              quality: 'best',
              skills: ['rapport', 'open-question'],
              antiPatterns: [],
              why_ja:
                '不安を否定せずに、「何があれば助かる？」と聞いたね。準備を自分で考えると、勇気が出てくるよ。',
              clientReaction:
                'A dry cloth. And a friend by the door. Small one, are you free on Tuesday?',
              clientReaction_ja:
                '乾いた布。それと、ドアのそばに友だちが一人。おちびさん、火曜日はあいていますか？',
            },
            {
              id: 'c4-l4-ses-06-b',
              text: "No, you won't! I'm sure Tuesday will be a great day.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '信じている気持ちは伝わるよ。でも、不安を打ち消すより、不安を持ったまま行ける準備をいっしょに考えたいね。',
              clientReaction: 'You are very sure. I will try to be half as sure.',
              clientReaction_ja: '自信満々ですね。私も、その半分くらいは自信を持ってみます。',
            },
            {
              id: 'c4-l4-ses-06-c',
              text: 'Can you wait, and practice alone at home first?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '一人で練習してからだと、始める日がどんどん遠くなってしまうかも。教室は、失敗してもいい場所だよ。',
              clientReaction: 'Alone. Yes. I have a lot of practice with alone.',
              clientReaction_ja: '一人で。はい。一人でいることなら、慣れています。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'On Tuesday, {{companion}} waits by the workshop door with a dry cloth on its antenna.',
      ja: '火曜日。{{companion}}は、乾いた布をアンテナにかけて、教室のドアの前で待っている。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'I read one number today. It took one hour. It was seventeen.',
      ja: '今日は、数字を一つ読みました。一時間かかりました。十七でした。',
    },
    {
      who: 'companion',
      en: 'Seventeen! Gearwell, that is the best seventeen in the world!',
      ja: '十七！ ギアウェルさん、それ、世界一の十七だよ！',
    },
  ],
}
