import type { LessonContent } from '../types'

export const c6l4: LessonContent = {
  id: 'c6-l4',
  titleEn: 'Action Plan',
  titleJa: 'アクションプラン',
  topicJa: '小さなステップと日にちを決める',
  bubbleJa: 'レンさんの計画、ぼくが作っておいたよ。ちょっと長いけど…',
  games: ['leaf-match', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'A long roll of paper covers the lighthouse floor. {{companion}} is floating above it, looking very proud.',
      ja: '長い巻き紙が、灯台の床いっぱいに広がっている。その上に、得意げな{{companion}}が浮かんでいる。',
    },
    {
      who: 'companion',
      en: "Good morning! While you were sleeping, I was making Wren's action plan. It has ninety-four steps!",
      ja: 'おはよう！ みんなが寝てるあいだに、レンさんの行動計画を作ってたんだ。94ステップもあるよ！',
    },
    {
      who: 'client',
      name: 'Wren',
      en: 'Ninety-four? Step twelve says "Blink."',
      ja: '94？ ステップ12は…「まばたきをする」？',
    },
    { who: 'companion', en: 'Blinking is important.', ja: 'まばたきは大事だよ。' },
    {
      who: 'player',
      en: "It's a very careful plan. But whose plan is it?",
      ja: 'とってもていねいな計画だね。でも、これはだれの計画かな？',
    },
    {
      who: 'companion',
      en: '…Mine. I was enjoying the paper too much.',
      ja: '…ぼくのだ。紙に書くのが楽しくなりすぎちゃった。',
    },
    {
      who: 'player',
      en: "That happens to me, too. Let's give the pencil to Wren.",
      ja: 'わたしにもあるよ、そういうこと。えんぴつは、レンさんにわたそうか。',
    },
    {
      who: 'client',
      name: 'Wren',
      en: 'Me? Hmm. First, I want to visit just one old singer in Riverbend.',
      ja: 'わたしに？ うーん。まず、リバーベンドの年取った歌い手さんを、一人だけ訪ねたいです。',
    },
    {
      who: 'player',
      en: 'Good. What could get in the way? And who could help you?',
      ja: 'いいですね。じゃまになりそうなものは何でしょう？ 助けてくれそうな人は？',
    },
    {
      who: 'client',
      name: 'Wren',
      en: 'My nerves could. And maybe Ripple could help. He knows a story about every stone on that river.',
      ja: 'じゃまは、自分の緊張かな。助けてくれるのは…リップルさんかも。あの川の石なら、一つ一つの話を知ってるから。',
    },
    {
      who: 'narrator',
      en: '{{companion}} turns the long paper over. The back is clean and white.',
      ja: '{{companion}}は長い紙をくるりと裏返す。裏は、まっさらな白だ。',
    },
    {
      who: 'companion',
      en: 'One bird, one pencil and a few small steps. I already like this plan better.',
      ja: '鳥が一羽、えんぴつが一本、小さなステップがいくつか。もう、こっちの計画のほうが好きだな。',
    },
  ],
  vocab: [
    { id: 'v-action-plan', en: 'action plan', ja: '行動計画' },
    { id: 'v-timeline', en: 'timeline', ja: 'いつ何をするかの流れ' },
    { id: 'v-first-step', en: 'first step', ja: '最初の一歩' },
    { id: 'v-manageable', en: 'manageable', ja: '無理なくできる' },
    { id: 'v-obstacle', en: 'obstacle', ja: 'じゃまになるもの・障害' },
    { id: 'v-support', en: 'support', ja: '支える・支え' },
    { id: 'v-contact', en: 'contact', ja: '連絡する' },
    { id: 'v-checklist', en: 'checklist', ja: 'チェックリスト' },
    { id: 'v-on-my-own', en: 'on my own', ja: '自分で・一人で' },
    { id: 'v-backup-plan', en: 'backup plan', ja: '予備の計画' },
    { id: 'v-get-in-the-way', en: 'get in the way', ja: 'じゃまになる' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c6-l4',
      mode: 'audio-word',
      reveal: 'open',
      pairs: [
        { id: 'c6-l4-leaf-01', vocabId: 'v-action-plan', en: 'action plan', ja: '行動計画' },
        {
          id: 'c6-l4-leaf-02',
          vocabId: 'v-obstacle',
          en: 'obstacle',
          ja: 'じゃまになるもの・障害',
        },
        { id: 'c6-l4-leaf-03', vocabId: 'v-support', en: 'support', ja: '支える・支え' },
        { id: 'c6-l4-leaf-04', vocabId: 'v-contact', en: 'contact', ja: '連絡する' },
        { id: 'c6-l4-leaf-05', vocabId: 'v-backup-plan', en: 'backup plan', ja: '予備の計画' },
        { id: 'c6-l4-leaf-06', vocabId: 'v-flexibility', en: 'flexibility', ja: '柔軟性' },
        { id: 'c6-l4-leaf-07', vocabId: 'v-prepare', en: 'prepare', ja: '準備する' },
        { id: 'c6-l4-leaf-08', vocabId: 'v-next-time', en: 'next time', ja: '次回' },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c6-l4',
      items: [
        {
          id: 'c6-l4-say-01',
          text: 'What is the first step, and when will you take it?',
          ja: '最初の一歩は何ですか？ いつ始めますか？',
          contextJa: '行動を具体的にするとき',
          vocabIds: ['v-first-step'],
          tipJa: 'take it は「テイキッ」。WHEN を少し高く言うと、日にちをきいているのが伝わるよ。',
        },
        {
          id: 'c6-l4-say-02',
          text: "Let's write down three small steps and a date for each one.",
          ja: '小さなステップを三つと、それぞれの日にちを書きましょう。',
          contextJa: 'いっしょに計画を書くとき',
          vocabIds: ['v-write-down', 'v-date'],
          tipJa: 'write down の t は軽く止めるだけ。each one は「イーチワン」とつなげよう。',
        },
        {
          id: 'c6-l4-say-03',
          text: 'What could get in your way, and who could support you?',
          ja: '何がじゃまになりそうですか？ だれが支えてくれそうですか？',
          contextJa: '障害と助けを考えるとき',
          vocabIds: ['v-get-in-the-way', 'v-support'],
          tipJa: 'could の l は読まないよ。supPORT は後ろを強く。',
        },
        {
          id: 'c6-l4-say-04',
          text: "If the first plan doesn't work, we will use the backup plan.",
          ja: '最初の計画がうまくいかなければ、予備の計画を使いましょう。',
          contextJa: '柔軟な計画を伝えるとき',
          vocabIds: ['v-backup-plan'],
          tipJa: 'work の母音は口をあまり開けない「ワーク」。walk（ウォーク）と区別してね。',
        },
        {
          id: 'c6-l4-say-05',
          text: 'This is your plan, so please hold the pencil.',
          ja: 'これはあなたの計画ですから、えんぴつはあなたが持ってください。',
          contextJa: '主役は相談者だと伝えるとき',
          vocabIds: ['v-action-plan'],
          tipJa: 'YOUR をいちばん強く。hold の最後の d は軽くで大丈夫。',
        },
        {
          id: 'c6-l4-say-06',
          text: "I'm going to contact one person by Friday morning.",
          ja: '金曜の朝までに、一人に連絡するつもりです。',
          contextJa: '自分の行動を日にちつきで言うとき',
          vocabIds: ['v-contact'],
          tipJa:
            'person の最初の母音は、口をあまり開けずに、舌を少し奥に引いて出す音だよ。by FRIday を強く。',
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c6-l4',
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
      closingLine: 'Yes, please call me. Step one: write to Nettie. Step two: hum.',
      closingLine_ja:
        'はい、ぜひ電話してください。ステップ1、ネッティーさんに手紙を書く。ステップ2、ハミングする。',
      turns: [
        {
          id: 'c6-l4-ses-01',
          clientLine:
            'OK, I have the pencil. I want to collect the old songs of Riverbend in one month. But this page is so white.',
          clientLine_ja:
            'よし、えんぴつは持ちました。一か月で、リバーベンドの古い歌を集めたいんです。でも、この紙、まっ白すぎて。',
          choices: [
            {
              id: 'c6-l4-ses-01-a',
              text: "That's a clear goal. What is one thing you could do this week?",
              quality: 'best',
              skills: ['action-support', 'open-question'],
              why_ja:
                '大きな目標を「今週の一つ」まで小さくしたね。まっ白な紙も、一行めが書ければこわくなくなるよ。',
              clientReaction: 'One thing? I can do one thing. This week… hmm.',
              clientReaction_ja: '一つ？ 一つならできそう。今週は…そうですね。',
            },
            {
              id: 'c6-l4-ses-01-b',
              text: 'A white page can feel scary. Please take as much time as you want.',
              quality: 'good',
              skills: ['empathy', 'rapport'],
              why_ja:
                'やさしく待てるのは大切な力だよ。ただ、レンは始め方で困っているみたい。小さな入口も見せてあげよう。',
              clientReaction: "Thank you. Maybe I'll begin with just this week.",
              clientReaction_ja: 'ありがとうございます。まず、今週のことだけにしようかな。',
            },
            {
              id: 'c6-l4-ses-01-c',
              text: 'Let me write it for you. I know what you need to do.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'えんぴつを取り返しちゃったね。自分で書いた計画のほうが、あとで動く力になるよ。',
              clientReaction: 'Oh. Here you are, then. (gives the pencil back)',
              clientReaction_ja: 'あ…。じゃあ、どうぞ。（えんぴつを返す）',
            },
          ],
        },
        {
          id: 'c6-l4-ses-02',
          clientLine:
            "I could write to one old singer. Tully gave me a name: Nettie. She's an old frog who lives near the mill.",
          clientLine_ja:
            '年取った歌い手さん一人に、手紙を書けそうです。タリーさんが、ネッティーさんという名前を教えてくれて。水車のそばに住んでいる、おばあさんガエルです。',
          choices: [
            {
              id: 'c6-l4-ses-02-a',
              text: 'Good. What day will you write to her, and what will you say?',
              quality: 'best',
              skills: ['action-support', 'open-question'],
              why_ja:
                '日にちと中身をきいて、「いつか」を「この日」に変えたね。行動計画でいちばん大事なところだよ。',
              clientReaction: 'A day… Wednesday! And the words, let me see.',
              clientReaction_ja: '日にち…水曜日！ それから、書くことばは、ええと。',
            },
            {
              id: 'c6-l4-ses-02-b',
              text: 'Good. You could also visit the mill and the market on the same day.',
              quality: 'good',
              skills: ['action-support'],
              why_ja:
                '行動につながるアイデアだね。でも、一歩めはまだ始まる前。増やすより、まず一つを具体的にしよう。',
              clientReaction: "That's a lot for one day. Let me do the letter first, on Wednesday.",
              clientReaction_ja: '一日でそんなには…。まず手紙からにします。水曜日に。',
            },
            {
              id: 'c6-l4-ses-02-c',
              text: "One letter isn't much for a whole week. You need to write ten.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'レンが選んだ大きさを、小さすぎると判断しちゃったね。続けられる小ささが、計画の強さだよ。',
              clientReaction: 'Ten? Last time I wrote ten, and… never mind.',
              clientReaction_ja: '十通？ 前に十通書いたときは…いえ、なんでもないです。',
            },
          ],
        },
        {
          id: 'c6-l4-ses-03',
          clientLine:
            'I\'ll say, "I\'m Wren. I love old songs. May I listen to yours?" Is that too simple?',
          clientLine_ja:
            '「レンといいます。古い歌が大好きです。あなたの歌を聴かせてもらえませんか？」って。簡単すぎますか？',
          choices: [
            {
              id: 'c6-l4-ses-03-a',
              text: "It's warm and honest. What do you like about it yourself?",
              quality: 'best',
              skills: ['rapport', 'self-understanding', 'open-question'],
              why_ja:
                '感じたことを短く伝えて、評価は本人に返したね。レンが自分のことばを自分で選べるようになるよ。',
              clientReaction: 'Me? I like that it sounds like me.',
              clientReaction_ja: 'わたしですか？ わたしらしいところ、かな。',
            },
            {
              id: 'c6-l4-ses-03-b',
              text: 'Not at all. I think Nettie will understand it very well.',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '安心できる返事だね。ただ「大丈夫」をこちらが出すと、自信のもともこちらになっちゃう。本人にもきいてみよう。',
              clientReaction: 'Good. I wanted it to sound like me, not like a big company.',
              clientReaction_ja:
                'よかった。大きな会社みたいじゃなく、わたしらしくしたかったんです。',
            },
            {
              id: 'c6-l4-ses-03-c',
              text: 'Yes, it is. You should explain your whole project from the start.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '勇気を出して見せてくれたことばに、すぐダメ出しをしてるね。短いからこそ、届く手紙もあるよ。',
              clientReaction: "Oh. I'll write it again, then…",
              clientReaction_ja: 'そうですか…。じゃあ、書き直します…。',
            },
          ],
        },
        {
          id: 'c6-l4-ses-04',
          clientLine:
            "Then I'll visit her next Monday. Oh, but what if my voice disappears? It happens when I'm nervous.",
          clientLine_ja:
            'それで、来週の月曜日に訪ねます。あ、でも、声が出なくなったらどうしよう。緊張するとそうなるんです。',
          choices: [
            {
              id: 'c6-l4-ses-04-a',
              text: 'That could happen. What has helped you in moments like that before?',
              quality: 'best',
              skills: ['action-support', 'self-understanding', 'open-question'],
              why_ja:
                'じゃまになりそうなことを、前もって考えられたね。答えを過去の自分の中から探すから、ほんとうに使える方法になるよ。',
              clientReaction: "Before? Oh! There is one thing. It's a bit funny.",
              clientReaction_ja: '前は…？ あ！ 一つあります。ちょっと変なんですけど。',
            },
            {
              id: 'c6-l4-ses-04-b',
              text: 'That could happen. You could practice with me here tomorrow.',
              quality: 'good',
              skills: ['rapport', 'action-support'],
              why_ja:
                'うれしい申し出だね。でも、月曜日にレンのそばにいるのはレン自身。もう持っている方法もきいてみよう。',
              clientReaction: 'Thank you. I also have my own little trick, you know.',
              clientReaction_ja: 'ありがとうございます。実は、自分だけのコツもあるんです。',
            },
            {
              id: 'c6-l4-ses-04-c',
              text: "Please don't think about that. You'll be fine as soon as you get there.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '心配を「考えないで」としまっても、当日また出てくるよ。今いっしょに準備しておけば、お守りになるんだ。',
              clientReaction: "I'll try not to think about it. (thinks about it)",
              clientReaction_ja: '考えないようにします。（考えている）',
            },
          ],
        },
        {
          id: 'c6-l4-ses-05',
          clientLine:
            "I hum! If I hum first, the words come back. And maybe Ripple could come with me. He's never quiet.",
          clientLine_ja:
            'ハミングするんです！ 先にハミングすると、ことばがもどってくる。リップルさんにも来てもらおうかな。だまってることがない人だから。',
          choices: [
            {
              id: 'c6-l4-ses-05-a',
              text: 'So humming is your tool, and Ripple is your support. Shall we write both down?',
              quality: 'best',
              skills: ['active-listening', 'action-support'],
              why_ja:
                '話を「道具」と「支え」に整理して、計画に入れたね。レンのことばが、そのまま計画の一部になったよ。',
              clientReaction: "My tool and my support. Yes! That's two more lines.",
              clientReaction_ja: '道具と、支え。はい！ これで二行ふえました。',
            },
            {
              id: 'c6-l4-ses-05-b',
              text: "That's nice. How long have you and Ripple been friends?",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '人柄に興味を持つのはいいね。でも今は、見つけた二つの助けを計画に書きこむチャンスだよ。',
              clientReaction: "For a long time. I'll write his name here, at the bottom.",
              clientReaction_ja: 'ずっと前からです。ここに名前を書いておきますね、下のほうに。',
            },
            {
              id: 'c6-l4-ses-05-c',
              text: 'Ripple talks too much. Someone quieter would be better for you.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'だれを頼るかは、レンが決めることだよ。よく知らない人を悪く言うと、信頼も小さくなっちゃう。',
              clientReaction: "He's my friend. I like that he talks.",
              clientReaction_ja: '友だちなんです。おしゃべりなところが好きなのに。',
            },
          ],
        },
        {
          id: 'c6-l4-ses-06',
          clientLine: "Look, the page isn't white now! But what happens after Monday?",
          clientLine_ja: '見て、もうまっ白じゃない！ でも、月曜日のあとは、どうなるんでしょう？',
          choices: [
            {
              id: 'c6-l4-ses-06-a',
              text: 'How about a short call after your visit? We can look at it together.',
              quality: 'best',
              skills: ['action-support', 'rapport'],
              why_ja:
                '行動のあとに話す約束をしたね。フォローがあるとわかると、一歩めが心細くなくなるよ。',
              clientReaction: "A call! Then I won't be alone with it.",
              clientReaction_ja: '電話！ それなら、一人で抱えなくていいですね。',
            },
            {
              id: 'c6-l4-ses-06-b',
              text: "After Monday, you can plan the next step by yourself. You're ready.",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '信じているのは伝わるね。でも、初めての挑戦のあとは、話せる相手がいると心強いよ。',
              clientReaction: 'I hope so. It would be nice to tell someone about it, though.',
              clientReaction_ja: 'だといいんですけど。でも、だれかに話せたらうれしいな。',
            },
            {
              id: 'c6-l4-ses-06-c',
              text: 'After Monday, you need to collect all the other songs quickly.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '急に坂が高くなったね。まず月曜日を終えて、感じたことから次を決めれば大丈夫だよ。',
              clientReaction: 'All of them? Quickly? My wings feel heavy.',
              clientReaction_ja: '全部？ 急いで？ 羽が重くなってきました。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'Wren folds the plan into her smallest notebook and flies to the ferry.',
      ja: 'レンは計画をたたんで、いちばん小さなノートにはさみ、フェリーへ飛んでいく。',
    },
    {
      who: 'companion',
      en: 'Can we keep "Blink"? Just for me?',
      ja: '「まばたき」は残していい？ ぼくのぶんだけ。',
    },
    {
      who: 'narrator',
      en: 'Down at the harbor, someone with three wheels is moving bags of flour. Every bag says "For Clover."',
      ja: '下の港では、三つの車輪のだれかが小麦粉の袋を運んでいる。どの袋にも「クローバーへ」と書いてある。',
    },
  ],
}
