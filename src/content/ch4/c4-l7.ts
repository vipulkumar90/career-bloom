import type { LessonContent } from '../types'

export const c4l7: LessonContent = {
  id: 'c4-l7',
  titleEn: 'Try It First',
  titleJa: 'まず、やってみる',
  topicJa: '小さく試す（Have you tried …?）',
  bubbleJa: 'リップルさんが、桟橋で柱のうしろに隠れてるよ。しっぽが見えてるけど。',
  games: ['say-it', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: "Noon on the pier. A pelican in a captain's hat is eating a very large sandwich.",
      ja: 'お昼の桟橋。船長の帽子をかぶったペリカンが、とても大きなサンドイッチを食べている。',
    },
    {
      who: 'companion',
      en: "That's her! Ripple, have you tried talking to her?",
      ja: 'あの人だ！ リップルさん、話しかけてみた？',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: "I've tried standing near her. Four times.",
      ja: '近くに立ってみました。四回。',
    },
    {
      who: 'player',
      en: 'Ripple, have you ever watched a job for a day before you started it?',
      ja: 'リップルさん、仕事を始める前に、一日見学したことはありますか？',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'No. I always started first, and then I found out. Five times.',
      ja: 'いいえ。いつも先に始めて、それからわかるんです。五回とも。',
    },
    {
      who: 'player',
      en: 'You can try work in small ways, too. Watch someone for a day, take a short course, or volunteer for an afternoon.',
      ja: '仕事は、小さく試すこともできますよ。だれかの仕事を一日見学したり、短い講座を受けたり、午後だけボランティアをしたり。',
    },
    {
      who: 'companion',
      en: "It's like tasting soup! I've never tasted soup. But I've read about it.",
      ja: 'スープの味見みたいだね！ ぼく、スープを飲んだことないけど。本で読んだよ。',
    },
    {
      who: 'narrator',
      en: 'Gearwell walks by. He has a dry cloth over his shoulder and a notebook in his good hand.',
      ja: 'ギアウェルが通りかかる。肩には乾いた布、じょうろではないほうの手にはノート。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: "I've had three lessons, and I've broken no screens. Have you tried starting small, young otter?",
      ja: '授業を三回受けて、画面は一枚もこわしていません。小さく始めてみましたか、若いカワウソさん？',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'Small. I have only tried small once. {{player}}, can we talk before she finishes that sandwich?',
      ja: '小さく…。小さく試したことは、一度しかないです。{{player}}さん、あのサンドイッチがなくなる前に、話せますか？',
    },
  ],
  vocab: [
    {
      id: 'v-job-shadowing',
      en: 'job shadowing',
      ja: 'ジョブシャドウイング（仕事の見学）',
    },
    {
      id: 'v-internship',
      en: 'internship',
      ja: 'インターンシップ',
    },
    {
      id: 'v-volunteer',
      en: 'volunteer',
      ja: 'ボランティアをする',
    },
    {
      id: 'v-trial',
      en: 'trial',
      ja: 'お試し・試用',
    },
    {
      id: 'v-observe',
      en: 'observe',
      ja: '観察する',
    },
    {
      id: 'v-join',
      en: 'join',
      ja: '参加する・加わる',
    },
    {
      id: 'v-ask-for',
      en: 'ask for',
      ja: '（〜を）頼む・求める',
    },
    {
      id: 'v-expect',
      en: 'expect',
      ja: '予想する・期待する',
    },
    {
      id: 'v-real',
      en: 'real',
      ja: '本当の・現実の',
    },
    {
      id: 'v-feedback',
      en: 'feedback',
      ja: 'フィードバック・感想',
    },
    {
      id: 'v-learning-path',
      en: 'learning path',
      ja: '学びの道すじ',
    },
  ],
  rounds: [
    {
      gameId: 'say-it',
      lessonId: 'c4-l7',
      items: [
        {
          id: 'c4-l7-say-01',
          text: 'Have you tried visiting the workplace for a day?',
          ja: '一日、職場を見学してみましたか？',
          contextJa: '小さく試すことを、質問の形ですすめるとき',
          vocabIds: ['v-try', 'v-workplace'],
          tipJa: 'tried は「トライド」より「チュライド」に近い音。visiting の v は歯をあてて。',
        },
        {
          id: 'c4-l7-say-02',
          text: 'Have you ever done any volunteer work?',
          ja: 'ボランティア活動をしたことはありますか？',
          contextJa: 'これまでの体験をたずねるとき',
          vocabIds: ['v-volunteer'],
          tipJa: 'volunteer は最後の TEER を強く読むよ。「ボランティア」とはリズムが逆だね。',
        },
        {
          id: 'c4-l7-say-03',
          text: 'Can I watch your team for one day?',
          ja: 'チームのお仕事を、一日見学してもいいですか？',
          contextJa: '見学をお願いするとき',
          vocabIds: ['v-team'],
          tipJa: 'watch your は「ワッチュア」とつながるよ。one day を少し強めに。',
        },
        {
          id: 'c4-l7-say-04',
          text: 'An internship might be a good first step.',
          ja: 'インターンシップは、いい最初の一歩になるかもしれません。',
          contextJa: '選択肢をやわらかく伝えるとき',
          vocabIds: ['v-internship', 'v-step'],
          tipJa:
            'internship は最初の IN を強く。first step は t をのみこんで「ファースステップ」。',
        },
        {
          id: 'c4-l7-say-05',
          text: 'Could you give me some feedback, please?',
          ja: '感想をいただけますか？',
          contextJa: '体験のあとで意見をもらうとき',
          vocabIds: ['v-feedback'],
          tipJa: 'could you は「クジュ」。feedback は FEED を強く言うよ。',
        },
        {
          id: 'c4-l7-say-06',
          text: "I've never tried this before, but I'm curious.",
          ja: 'やったことはありませんが、興味があります。',
          contextJa: '初めてのことに一歩ふみ出すとき',
          vocabIds: ['v-try', 'v-curious'],
          tipJa: 'curious は CU を強く「キュアリアス」。「キュリオス」にならないように。',
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c4-l7',
      items: [
        {
          id: 'c4-l7-sg-01',
          mode: 'order',
          ja: 'チームの人に話しかけてみましたか？',
          grammarTag: 'present-perfect',
          vocabIds: ['v-try', 'v-team'],
          answer: 'Have you tried talking to the team?',
        },
        {
          id: 'c4-l7-sg-02',
          mode: 'gap',
          ja: '短い講座を受けてみたことはありますか？',
          grammarTag: 'present-perfect',
          vocabIds: ['v-try', 'v-course'],
          before: 'Have you ever ',
          after: ' a short course?',
          answer: 'tried',
          options: ['tried', 'try', 'trying'],
        },
        {
          id: 'c4-l7-sg-03',
          mode: 'gap',
          ja: '工場を見学したことはありますか？',
          grammarTag: 'present-perfect',
          vocabIds: ['v-factory'],
          before: '',
          after: ' you ever visited a factory?',
          answer: 'Have',
          options: ['Have', 'Do', 'Are'],
        },
        {
          id: 'c4-l7-sg-04',
          mode: 'fix',
          ja: '彼女はインターンシップをしたことがありません。',
          grammarTag: 'present-perfect',
          vocabIds: ['v-internship'],
          sentence: 'She has never do an internship.',
          errorIndex: 3,
          correction: 'done',
          fixOptions: ['done', 'did', 'does'],
        },
        {
          id: 'c4-l7-sg-05',
          mode: 'order',
          ja: '私はお試しの日に参加したことが一度もありません。',
          grammarTag: 'present-perfect',
          vocabIds: ['v-join', 'v-trial'],
          answer: 'I have never joined a trial day before.',
          acceptAlso: [
            'I have never before joined a trial day.',
            'Never before have I joined a trial day.',
          ],
        },
        {
          id: 'c4-l7-sg-06',
          mode: 'fix',
          ja: '初日に全部わかっている必要はありません。',
          grammarTag: 'need-to',
          sentence: "You don't need to knowing everything on the first day.",
          errorIndex: 4,
          correction: 'know',
          fixOptions: ['know', 'knows', 'knew'],
        },
        {
          id: 'c4-l7-sg-07',
          mode: 'gap',
          ja: '船での一日が、本当の仕事を見せてくれるかもしれません。',
          grammarTag: 'modal-prediction',
          vocabIds: ['v-real'],
          before: 'One day on the boat might ',
          after: ' you the real job.',
          answer: 'show',
          options: ['show', 'shows', 'showing'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c4-l7',
      clientId: 'client-ripple',
      clientName: 'Ripple',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'work-understanding',
      ],
      closingLine: 'One day. Not my whole life. I can ask for one day.',
      closingLine_ja: '一日。一生じゃなくて、一日。一日なら、頼めます。',
      turns: [
        {
          id: 'c4-l7-ses-01',
          clientLine:
            "I started every job with my whole heart, and then it broke. I don't want to feel that again.",
          clientLine_ja:
            'どの仕事も心をこめて始めて、そのたびに、だめになりました。あんな思いは、もうしたくないんです。',
          vocabIds: [],
          choices: [
            {
              id: 'c4-l7-ses-01-a',
              text: "You're afraid that this one might end the same way.",
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '「もうしたくない」の下にある怖さを、言葉にできたね。やる気がないのではなく、大切だから怖いんだよ。',
              clientReaction: 'Yes. And this time I really like it. So it might hurt more.',
              clientReaction_ja:
                'はい。今度は本当に好きなんです。だから、もっとつらいかもしれなくて。',
            },
            {
              id: 'c4-l7-ses-01-b',
              text: "I'm sure this job will be different from the other five.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '希望を持ってほしい気持ちが伝わるね。でも先のことはわからないから、まずは怖さをそのまま受けとめよう。',
              clientReaction: 'I hope so. I hoped so five times.',
              clientReaction_ja: 'そうだといいな。五回とも、そう思っていました。',
            },
            {
              id: 'c4-l7-ses-01-c',
              text: 'You need to stay longer this time. Five is too many.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '過去を責められると、次の一歩がもっと重くなるよ。続かなかった理由は、もう本人が考え始めているね。',
              clientReaction: 'I know. My mother says that, too.',
              clientReaction_ja: 'わかっています。母にもそう言われます。',
            },
          ],
        },
        {
          id: 'c4-l7-ses-02',
          clientLine: "I love this job in my head. But I've never seen a normal day on that boat.",
          clientLine_ja:
            '頭の中では、この仕事が大好きなんです。でも、あの船の普段の一日を見たことがありません。',
          vocabIds: ['v-try'],
          choices: [
            {
              id: 'c4-l7-ses-02-a',
              text: 'Have you tried asking the team for a visit?',
              quality: 'best',
              skills: ['work-understanding'],
              antiPatterns: [],
              why_ja:
                '足りないのは「やる気」ではなく「体験」だと気づいて、小さく試す道を質問の形で出せたね。',
              clientReaction: "A visit? No! I've only tried hiding behind this post.",
              clientReaction_ja: '見学ですか？ いいえ！ この柱のうしろに隠れてみただけです。',
            },
            {
              id: 'c4-l7-ses-02-b',
              text: 'What do you think a normal day looks like?',
              quality: 'good',
              skills: ['active-listening', 'open-question'],
              antiPatterns: [],
              why_ja:
                '想像を聴くのもいい入り口だね。さらに「実際に見る方法」につなげると、頭の中と現実を比べられるよ。',
              clientReaction: 'Sun, stones, happy children. …It probably rains sometimes.',
              clientReaction_ja:
                '太陽、石、うれしそうな子どもたち。…たぶん、雨の日もありますよね。',
            },
            {
              id: 'c4-l7-ses-02-c',
              text: 'Then you need to apply now, and find out later.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'それは今までの五回と同じやり方だよ。始める前に確かめる方法を、いっしょに探そう。',
              clientReaction: "That's my old way. I know how that story ends.",
              clientReaction_ja: 'それ、いつものぼくです。その話の終わり方は、知っています。',
            },
          ],
        },
        {
          id: 'c4-l7-ses-03',
          clientLine: 'Maybe I can go for one day. Not a job, just a look. Is that okay?',
          clientLine_ja:
            '一日だけ行くのは、どうでしょう。仕事じゃなくて、見るだけ。そんなの、ありですか？',
          vocabIds: ['v-ask-for'],
          choices: [
            {
              id: 'c4-l7-ses-03-a',
              text: 'Yes, you can ask. What do you want to see that day?',
              quality: 'best',
              skills: ['work-understanding', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「聞いてみていい」と背中を押して、見学の目的は本人に考えてもらったね。目的があると、一日の学びが深くなるよ。',
              clientReaction: 'The boring parts! I always find those too late.',
              clientReaction_ja: 'つまらない部分です！ いつも、気づくのが遅すぎるんです。',
            },
            {
              id: 'c4-l7-ses-03-b',
              text: 'Of course! The captain will be happy to have you there.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '安心させてあげられたね。でも、船長さんの返事は船長さんにしかわからないから、約束はしないでおこう。',
              clientReaction: 'Happy? She has a very serious hat.',
              clientReaction_ja: 'よろこびますかね？ すごくまじめそうな帽子ですけど。',
            },
            {
              id: 'c4-l7-ses-03-c',
              text: 'Can you wait here? I will ask the captain for you.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '代わりに動くと早いけれど、「自分で頼めた」という自信のチャンスを取ってしまうよ。',
              clientReaction: 'Oh. Okay. I will hide a little more.',
              clientReaction_ja: 'あ、はい。じゃあ、もう少し隠れています。',
            },
          ],
        },
        {
          id: 'c4-l7-ses-04',
          clientLine: 'I want to see the boring parts, too. And the sensors. They still scare me.',
          clientLine_ja: 'つまらない部分も見たいんです。それと、センサーも。まだちょっと怖いので。',
          vocabIds: ['v-sensor'],
          choices: [
            {
              id: 'c4-l7-ses-04-a',
              text: 'What do you need to know about them before you go?',
              quality: 'best',
              skills: ['work-understanding'],
              antiPatterns: [],
              why_ja:
                '「センサーが怖い」を、「何を知れば行ける？」という小さな学びに変えたね。必要な分だけでいいんだよ。',
              clientReaction:
                'Just the names of the numbers, I think. The boat can teach me the rest.',
              clientReaction_ja: '数字の名前だけでいいと思います。あとは船が教えてくれます。',
            },
            {
              id: 'c4-l7-ses-04-b',
              text: 'Lumen has a beginner course. Gearwell is in it, too.',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '役に立つ情報だね。先に「何を知りたい？」と聞いてから伝えると、もっと本人に合う案内になるよ。',
              clientReaction: "Gearwell is there? Then it can't be too scary.",
              clientReaction_ja: 'ギアウェルさんもいるんですか？ それなら、そんなに怖くないかも。',
            },
            {
              id: 'c4-l7-ses-04-c',
              text: "Don't worry about sensors. You're good with people.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '強みを伝えたつもりでも、怖さが置きざりだよ。知らないままだと、当日もっと不安になるかも。',
              clientReaction: 'But they are on the boat. I counted nine.',
              clientReaction_ja: 'でも、船についているんです。数えたら九個ありました。',
            },
          ],
        },
        {
          id: 'c4-l7-ses-05',
          clientLine:
            'So first, I watch for one day. Then I take a short course. Then I read the job ad again.',
          clientLine_ja:
            'まず、一日見学する。それから短い講座を受ける。それから、求人広告をもう一度読む。',
          vocabIds: ['v-learning-path', 'v-job-ad'],
          choices: [
            {
              id: 'c4-l7-ses-05-a',
              text: 'Look, learn, read again. You just made your own learning path.',
              quality: 'best',
              skills: ['active-listening', 'work-understanding'],
              antiPatterns: [],
              why_ja:
                '本人が作った三つの段階を短くまとめて、「自分で作った」と返せたね。学びの計画が、その人のものになるよ。',
              clientReaction: 'I made a path? I usually make a mess.',
              clientReaction_ja: 'ぼくが道すじを作ったんですか？ いつもは、散らかすだけなのに。',
            },
            {
              id: 'c4-l7-ses-05-b',
              text: 'That sounds good. Can you finish all of that before the deadline?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                '締め切りに気づけるのは大事な視点だね。まずは、自分で計画を立てられたことを認めてあげよう。',
              clientReaction: "I think so. It's three weeks. I'll write it down.",
              clientReaction_ja: 'たぶん。三週間ありますから。書いておきます。',
            },
            {
              id: 'c4-l7-ses-05-c',
              text: 'The order is wrong. You need to take the course first.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: '順番に正解はないよ。本人が考えた順番には、本人なりの理由があるはず。',
              clientReaction: 'Oh. Then I will change it. Again.',
              clientReaction_ja: 'そうですか。じゃあ、変えます。また。',
            },
          ],
        },
        {
          id: 'c4-l7-ses-06',
          clientLine: 'My heart is so loud. And she has almost finished her sandwich!',
          clientLine_ja: '心臓がどきどきしています。しかも、サンドイッチがもうすぐなくなります！',
          vocabIds: ['v-nervous'],
          choices: [
            {
              id: 'c4-l7-ses-06-a',
              text: 'You can be nervous and still ask. What will you say first?',
              quality: 'best',
              skills: ['rapport', 'empathy'],
              antiPatterns: [],
              why_ja:
                '緊張を消そうとせず、「緊張したままでもできる」と伝えたね。最初の一言を決めると、足が動き出すよ。',
              clientReaction:
                '"Hello, I\'m Ripple. Can I watch the boring parts of your job?" …No. I\'ll fix that.',
              clientReaction_ja:
                '「こんにちは、リップルです。お仕事のつまらない部分を見せてもらえますか？」…だめだ。直します。',
            },
            {
              id: 'c4-l7-ses-06-b',
              text: 'Good luck, Ripple! We will be right here behind this post.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'そばにいると伝える、心強い応援だね。最初の一言をいっしょに準備できると、もっと安心だよ。',
              clientReaction: 'Thank you. Please keep my list dry.',
              clientReaction_ja: 'ありがとうございます。ぼくのリスト、ぬらさないでくださいね。',
            },
            {
              id: 'c4-l7-ses-06-c',
              text: "Maybe today isn't a good day. Can we try next week?",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '守ってあげたつもりでも、勇気が出た瞬間をのがしてしまうね。今の「やってみたい」を支えよう。',
              clientReaction: 'Next week. Yes. That is what I said last week.',
              clientReaction_ja: '来週。はい。先週もそう言いました。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'The captain listens to Ripple for a long time. Then she gives him half of her sandwich.',
      ja: '船長は長いあいだ、リップルの話を聴いている。それから、サンドイッチを半分くれた。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'Thursday! Six in the morning! I can only watch, and I need to bring my own towel!',
      ja: '木曜日！ 朝の六時です！ 見るだけですけど！ あと、タオルは自分で持ってこいって！',
    },
    {
      who: 'companion',
      en: 'So… is he going to work on the boat?',
      ja: 'じゃあ…リップルさんは、あの船で働くの？',
    },
    {
      who: 'player',
      en: "We don't know yet. He's going to look. That's enough for this week.",
      ja: 'それは、まだわからない。まず見に行くの。今週は、それで十分だよ。',
    },
  ],
}
