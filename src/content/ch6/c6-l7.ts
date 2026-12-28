import type { LessonContent } from '../types'

export const c6l7: LessonContent = {
  id: 'c6-l7',
  titleEn: 'Looking Back',
  titleJa: 'ふりかえり',
  topicJa: '相談の道のりをまとめて、締めくくる',
  bubbleJa: 'ローワンおばさんが来るって！ ランタンを八つ持って。',
  games: ['leaf-match', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Aunt Rowan steps off the evening ferry with a basket of tomatoes and eight small lanterns.',
      ja: '夕方のフェリーから、ローワンおばさんが降りてくる。トマトのかごと、八つの小さなランタンを持って。',
    },
    {
      who: 'rowan',
      en: 'I was watering the tomatoes when I thought, "It\'s time." So here I am.',
      ja: 'トマトに水をやっていたらね、「そろそろだわ」って思ったの。それで来ちゃった。',
    },
    {
      who: 'companion',
      en: 'Aunt Rowan! But why eight lanterns? There are only six islands.',
      ja: 'ローワンおばさん！ でも、どうして八つ？ 島は六つしかないよ。',
    },
    {
      who: 'rowan',
      en: 'One for each step of our work, dear. Can you two light them for me?',
      ja: 'わたしたちの仕事の、一段ごとに一つずつよ。二人で、ともしてくれる？',
    },
    {
      who: 'player',
      en: 'First, we make a safe place to talk. Then we help people understand themselves, and understand work.',
      ja: 'まず、安心して話せる場を作る。それから、自分を知ることと、仕事を知ることを手伝う。',
    },
    {
      who: 'companion',
      en: "Next, they try things. And then they decide. That's five lanterns!",
      ja: '次に、いろいろためしてみる。そして、決める。これで五つ！',
    },
    {
      who: 'player',
      en: 'We help them carry out the plan. Then we help them adapt to the new work. Seven.',
      ja: '計画を実行するのを手伝う。それから、新しい仕事になじむのを手伝う。七つ。',
    },
    {
      who: 'companion',
      en: "And the last one is… goodbye? I don't like that one.",
      ja: 'それで、最後は…さよなら？ それ、好きじゃないな。',
    },
    {
      who: 'rowan',
      en: "The last one is looking back together. A good closing isn't a shut door. It's a light that you can see from the next boat.",
      ja: '最後はね、いっしょにふりかえること。いい締めくくりは、閉まったドアじゃないの。次の船からも見える明かりなのよ。',
    },
    {
      who: 'narrator',
      en: '{{companion}} lights the eighth lantern very gently. Then something with three wheels comes in.',
      ja: '{{companion}}が、八つめのランタンにそっと明かりをともす。そこへ、三つの車輪の音が入ってくる。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: 'Excuse me. Is this the place for looking back? I only asked two people for directions!',
      ja: 'すみません。ふりかえりの場所は、こちらですか？ 道をきいたの、二人だけですよ！',
    },
  ],
  vocab: [
    { id: 'v-process', en: 'process', ja: 'プロセス・過程' },
    { id: 'v-look-back', en: 'look back', ja: 'ふりかえる' },
    { id: 'v-summarize', en: 'summarize', ja: 'まとめる' },
    { id: 'v-closing', en: 'closing', ja: '締めくくり' },
    { id: 'v-memory', en: 'memory', ja: '思い出・記憶' },
    { id: 'v-journey', en: 'journey', ja: '旅・道のり' },
    { id: 'v-confidential', en: 'confidential', ja: '秘密の・人に話さない' },
    { id: 'v-grateful', en: 'grateful', ja: '感謝している' },
    { id: 'v-carry-out', en: 'carry out', ja: '実行する' },
    { id: 'v-moment', en: 'moment', ja: '瞬間・場面' },
    { id: 'v-direction', en: 'direction', ja: '方向・道順' },
    { id: 'v-goodbye', en: 'goodbye', ja: 'さようなら' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c6-l7',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        { id: 'c6-l7-leaf-01', vocabId: 'v-process', en: 'process', ja: 'プロセス・過程' },
        { id: 'c6-l7-leaf-02', vocabId: 'v-look-back', en: 'look back', ja: 'ふりかえる' },
        { id: 'c6-l7-leaf-03', vocabId: 'v-summarize', en: 'summarize', ja: 'まとめる' },
        { id: 'c6-l7-leaf-04', vocabId: 'v-growth', en: 'growth', ja: '成長（期）' },
        { id: 'c6-l7-leaf-05', vocabId: 'v-carry-out', en: 'carry out', ja: '実行する' },
        { id: 'c6-l7-leaf-06', vocabId: 'v-grateful', en: 'grateful', ja: '感謝している' },
        {
          id: 'c6-l7-leaf-07',
          vocabId: 'v-follow-up',
          en: 'follow-up',
          ja: 'フォローアップ・その後の支援',
        },
        { id: 'c6-l7-leaf-08', vocabId: 'v-rapport', en: 'rapport', ja: 'ラポール（信頼関係）' },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c6-l7',
      items: [
        {
          id: 'c6-l7-say-01',
          text: "Let's look back at everything you have done so far.",
          ja: 'これまでにしてきたことを、全部いっしょにふりかえりましょう。',
          contextJa: '相談の締めくくりを始めるとき',
          vocabIds: ['v-look-back'],
          tipJa: 'look back at は「ルッバッカッ」のようにつながるよ。EVerything を大きく言おう。',
        },
        {
          id: 'c6-l7-say-02',
          text: 'When we first met, you told me that you felt lost.',
          ja: '初めて会ったとき、道に迷ったような気持ちだと話してくれましたね。',
          contextJa: '出発点を思い出すとき',
          vocabIds: ['v-summarize'],
          tipJa:
            'first の t はほとんど聞こえないくらい軽くして、すぐ met へ。FELT LOST をゆっくり、やさしく。',
        },
        {
          id: 'c6-l7-say-03',
          text: 'Since then, you have been asking one question every day.',
          ja: 'それ以来、毎日一つずつ質問を続けてきましたね。',
          contextJa: '続けてきた行動を伝えるとき',
          vocabIds: ['v-since-then'],
          tipJa: 'since then の then は th の音を濁らせて。ASKing と EVery DAY を強く。',
        },
        {
          id: 'c6-l7-say-04',
          text: 'You did this yourself. I was only walking next to you.',
          ja: 'これはあなた自身がやったことです。私は隣を歩いていただけですよ。',
          contextJa: '成長を相談者自身のものにするとき',
          vocabIds: ['v-growth'],
          tipJa: 'yourSELF は後ろを強く。next to は t を一つにして「ネクストゥ」。',
        },
        {
          id: 'c6-l7-say-05',
          text: 'What will you take with you when you leave today?',
          ja: '今日ここを出るとき、何を持って帰りますか？',
          contextJa: 'ふりかえりを次につなげるとき',
          vocabIds: ['v-closing'],
          tipJa:
            'with you の th は、舌先を歯に軽く当てて濁らせよう。leave は「リーヴ」と長く。live（リヴ）と区別しよう。',
        },
        {
          id: 'c6-l7-say-06',
          text: 'Our sessions are ending, but my door is always open.',
          ja: '相談は終わりますが、いつでもまた来てください。',
          contextJa: '安心できる終わり方をするとき',
          vocabIds: ['v-goodbye'],
          tipJa: 'DOOR、ALways、OPen の三つを強く。最後は語尾を下げて、落ち着いた声で。',
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c6-l7',
      clientId: 'client-kibi',
      clientName: 'Kibi',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'work-understanding',
        'action-support',
      ],
      closingLine:
        'Then I will say good night, not goodbye. The morning ferry comes at eight, and I want to meet someone important.',
      closingLine_ja:
        'では、さようならではなく、おやすみなさい。朝のフェリーは八時に着きます。大切な方をお迎えしたいんです。',
      turns: [
        {
          id: 'c6-l7-ses-01',
          clientLine:
            'Good evening. I found the harbor, the hill and the stairs. And my lights are green!',
          clientLine_ja: 'こんばんは。港も、丘も、階段も見つけました。それに、ランプは緑です！',
          choices: [
            {
              id: 'c6-l7-ses-01-a',
              text: 'Good evening, Kibi. Green lights! How are you feeling tonight?',
              quality: 'best',
              skills: ['rapport', 'open-question'],
              why_ja:
                'キビの「緑のランプ」を受けとって、今の気持ちを自由に話せる質問で始めたね。最後の回も、始まりは同じだよ。',
              clientReaction: 'Proud, I think. And there is another feeling under it.',
              clientReaction_ja:
                '「誇らしい」だと思います。でも、その下に、もう一つ気持ちがあります。',
            },
            {
              id: 'c6-l7-ses-01-b',
              text: "Good evening, Kibi. This is our last session, so let's get started.",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '大事なお知らせだね。でも、うれしそうなキビの様子を先に受けとめると、最後の時間がもっとあたたかくなるよ。',
              clientReaction: 'The last one. Yes. My lights were so happy, too.',
              clientReaction_ja: '最後の回。はい。ランプも、あんなに喜んでいたのに。',
            },
            {
              id: 'c6-l7-ses-01-c',
              text: 'Good evening. After so many weeks, I hope you know the way.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '冗談のつもりでも、がんばって来たキビには痛いかも。見つけられたことを、いっしょに喜ぼう。',
              clientReaction: 'Oh. Yes. I hope so, too. (lights blink)',
              clientReaction_ja: 'あ…はい。ぼくも、そうだといいのですが。（ランプがちかちかする）',
            },
          ],
        },
        {
          id: 'c6-l7-ses-02',
          clientLine:
            'I am proud that I can work here now. But you said that this was our last session. My wheels feel heavy.',
          clientLine_ja:
            'ここで働けるようになって、誇らしいです。でも、これが最後の回だとおっしゃいましたね。車輪が重いです。',
          choices: [
            {
              id: 'c6-l7-ses-02-a',
              text: "You're proud of your work, and you're sad to say goodbye.",
              quality: 'best',
              skills: ['empathy', 'active-listening'],
              why_ja:
                '二つの気持ちを、そのまま並べて返したね。別れのさびしさも、ちゃんと話していいことなんだ。',
              clientReaction: "Both at once. I didn't know that robots could do that.",
              clientReaction_ja: '両方いっしょに、です。ロボットにもできるとは知りませんでした。',
            },
            {
              id: 'c6-l7-ses-02-b',
              text: 'I understand. We still have one whole hour to talk tonight.',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '安心させようとしてるね。時間の話の前に、「車輪が重い」気持ちをひとこと返してあげよう。',
              clientReaction: 'An hour is good. My wheels are still a little heavy.',
              clientReaction_ja: '一時間、うれしいです。車輪は、まだちょっと重いですけど。',
            },
            {
              id: 'c6-l7-ses-02-c',
              text: "Don't be sad, Kibi. Other people need our help more now.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '正しく聞こえても、「もう大事じゃない」と受けとられるかも。最後まで、目の前の人がいちばんだよ。',
              clientReaction: 'Of course. I will be quick, then.',
              clientReaction_ja: 'そうですよね。では、手短にします。',
            },
          ],
        },
        {
          id: 'c6-l7-ses-03',
          clientLine:
            "Can we look back together? I remember everything, but I don't know which parts are important.",
          clientLine_ja:
            'いっしょにふりかえってもいいですか？ 全部覚えているのですが、どこが大事なのかわからなくて。',
          choices: [
            {
              id: 'c6-l7-ses-03-a',
              text: 'Of course. Which moment comes to your mind first?',
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              why_ja:
                '大事な場面を選ぶのを、キビに任せたね。相談の総まとめは、二人で作るものなんだ。',
              clientReaction: 'First? Not the first day. A Tuesday!',
              clientReaction_ja: '最初に？ 初日じゃありません。火曜日です！',
            },
            {
              id: 'c6-l7-ses-03-b',
              text: 'Of course. First you lost your route, and then you came here.',
              quality: 'good',
              skills: ['active-listening'],
              why_ja:
                '流れを覚えていてくれたね。でも、まとめを先に言うと、キビの「大事」が見えにくくなるよ。',
              clientReaction: 'That is the order, yes. But my favorite part was a Tuesday.',
              clientReaction_ja: '順番は、そのとおりです。でも、いちばん好きなのは火曜日のことで。',
            },
            {
              id: 'c6-l7-ses-03-c',
              text: 'The important part is that you have a good job now.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '何が大事だったかを決めるのはキビだよ。結果だけじゃなく、道のりにも宝物があるはず。',
              clientReaction: 'Is it? I was thinking about something smaller.',
              clientReaction_ja: 'そうでしょうか。ぼくは、もっと小さなことを考えていました。',
            },
          ],
        },
        {
          id: 'c6-l7-ses-04',
          clientLine:
            'The captain of boat seven told me that it always sleeps by the lighthouse on Tuesdays. No map says that! I only know it because I asked.',
          clientLine_ja:
            '7番の船は、火曜日にはいつも灯台のそばで眠るんだって、船長さんが教えてくれたんです。どの地図にものっていません！ ぼくが知っているのは、質問したからなんです。',
          choices: [
            {
              id: 'c6-l7-ses-04-a',
              text: "You talked to your old route, and now you've been talking to this harbor.",
              quality: 'best',
              skills: ['active-listening', 'self-understanding', 'work-understanding'],
              why_ja:
                '前の仕事と今の仕事を、一本の線でつないだね。変わらない強みが見えると、次の変化も少しこわくなくなるよ。',
              clientReaction: '(lid opens) It is the same skill! Only the place changed.',
              clientReaction_ja: '（ふたが開く）同じ力です！ 変わったのは、場所だけなんですね。',
            },
            {
              id: 'c6-l7-ses-04-b',
              text: 'What a great story! Is boat seven your favorite boat now?',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '楽しいやりとりだね。もう一歩、「きいたからわかった」というキビの力に光を当ててみよう。',
              clientReaction: 'Yes! It is teaching me that asking is a kind of skill.',
              clientReaction_ja: 'はい！ 質問することも一つの力だって、教えてくれています。',
            },
            {
              id: 'c6-l7-ses-04-c',
              text: 'You see? I told you that asking people was the best way.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['talking-about-self'],
              why_ja:
                '手がらがこちらのものになっちゃったね。やったのはキビ。主役を返してあげよう。',
              clientReaction: 'Yes. You were right. (looks at the floor)',
              clientReaction_ja: 'はい。おっしゃるとおりでした。（床を見る）',
            },
          ],
        },
        {
          id: 'c6-l7-ses-05',
          clientLine:
            "So my skill isn't one route. It is making friends with a place. But what if this job changes again one day?",
          clientLine_ja:
            'つまりぼくの力は、一つのルートじゃなくて、場所と友だちになることなんですね。でも、いつかこの仕事がまた変わったら？',
          choices: [
            {
              id: 'c6-l7-ses-05-a',
              text: 'If it changed again, what from these months would help you?',
              quality: 'best',
              skills: ['action-support', 'work-understanding', 'open-question'],
              why_ja:
                '「変わらない」と約束せずに、変化に使える力をたずねたね。終わったあとも自分で進めるようにするのが、締めくくりの役目だよ。',
              clientReaction: 'From these months… I would keep three things in my basket.',
              clientReaction_ja: 'この数か月のことから…。三つ、かごに入れておきたいです。',
            },
            {
              id: 'c6-l7-ses-05-b',
              text: 'If it changes, you can always come back here and talk to us.',
              quality: 'good',
              skills: ['rapport', 'action-support'],
              why_ja:
                '心強いことばだね。そのうえで、キビ自身がもう持っている力もたしかめておこう。',
              clientReaction: 'Thank you. And I think I have some tools of my own now.',
              clientReaction_ja: 'ありがとうございます。それに、自分の道具も少しできた気がします。',
            },
            {
              id: 'c6-l7-ses-05-c',
              text: "It won't change soon. Let's not think about that today.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '先のことは、だれにもわからないよ。不安にふたをせず、今のうちにいっしょに備えよう。',
              clientReaction: "You can't be sure. My old route changed with one message.",
              clientReaction_ja:
                'それは、わかりませんよ。前のルートは、お知らせ一つで変わったんです。',
            },
          ],
        },
        {
          id: 'c6-l7-ses-06',
          clientLine:
            "Say good morning. Ask one small question. Stay curious. …I know the way now, don't I?",
          clientLine_ja:
            'おはようと言う。小さな質問を一つする。好奇心を忘れない。…ぼく、もう道がわかっていますよね？',
          choices: [
            {
              id: 'c6-l7-ses-06-a',
              text: 'You do. You found it yourself, and my door is always open.',
              quality: 'best',
              skills: ['action-support', 'rapport'],
              why_ja:
                '成長をキビのものにして、扉は開けておいたね。自立と安心の両方をわたす、いい締めくくりだよ。',
              clientReaction: 'Always open. I will put that in my basket, too.',
              clientReaction_ja: 'いつでも。それも、かごに入れておきます。',
            },
            {
              id: 'c6-l7-ses-06-b',
              text: 'Yes, you do. Thank you for coming to all of our sessions.',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                'ていねいなお礼だね。「自分で見つけた」ことと、「また来ていい」ことも伝えると、もっと心強いよ。',
              clientReaction: 'Thank you for all the questions. May I visit some day?',
              clientReaction_ja:
                'たくさんの質問をありがとうございました。いつか、遊びに来てもいいですか？',
            },
            {
              id: 'c6-l7-ses-06-c',
              text: 'Almost. You still need to learn the rest of the harbor map.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '最後に足りないところを数えると、せっかくの自信がしぼんじゃう。できたことを持って帰ってもらおう。',
              clientReaction: 'The rest of the map… (lights go yellow)',
              clientReaction_ja: '地図の残り…。（ランプが黄色になる）',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'Kibi leaves a letter on the desk. It smells of flour and a little of the sea.',
      ja: 'キビが、机に手紙を置いていく。小麦粉のにおいと、少しだけ海のにおいがする。',
    },
    {
      who: 'player',
      en: '"Tansy said that you were waiting until I was ready. I\'m ready now. I\'m coming on the morning ferry. Clover."',
      ja: '「わたしの準備ができるまで待っていてくれると、タンジーさんから聞きました。もう大丈夫。朝のフェリーで行きます。クローバー」',
    },
    {
      who: 'companion',
      en: 'Our very first client, {{player}}.',
      ja: 'ぼくたちの、いちばん最初の相談者だね、{{player}}。',
    },
    {
      who: 'player',
      en: "Let's put her chair by the window.",
      ja: 'いすは、窓のそばに置いておこうか。',
    },
  ],
}
