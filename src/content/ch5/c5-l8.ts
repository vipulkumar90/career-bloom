import type { LessonContent } from '../types'

export const c5l8: LessonContent = {
  id: 'c5-l8',
  titleEn: 'Session Day',
  titleJa: 'セッションデー（第5章フィナーレ）',
  topicJa: '第5章の総まとめ',
  bubbleJa: '今日はタンジーもいっしょ。ぼくも、ちょっとだけ先輩だね。',
  games: ['leaf-match', 'say-it', 'session-choices', 'sentence-garden'],
  intro: [
    {
      who: 'narrator',
      en: 'For the first time in weeks, the sky over Mistpeak is clear. Tansy has cleaned the client chair four times.',
      ja: '何週間ぶりだろう、ミストピークの空が晴れた。タンジーは相談者用のいすを四回もふいた。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'Good morning! Please have a seat!',
      ja: 'おはようございます！ どうぞおかけください！',
    },
    {
      who: 'narrator',
      en: 'Hazel the mountain goat looks at the chair. Then she jumps onto the bookshelf and sits down there.',
      ja: 'シロイワヤギのヘーゼルは、いすを見る。それから本棚に飛びのって、そこにすわった。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: "I think better when I'm high up. Is that all right?",
      ja: '高いところのほうが、よく考えられるんです。かまいませんか？',
    },
    {
      who: 'player',
      en: 'Of course. We can look up. How can I help you today, Hazel?',
      ja: 'もちろんです。こちらが見上げますね。ヘーゼルさん、今日はどうされましたか？',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: "I'm a mountain guide. If you're lost in the cloud, I'm the bell you hear.",
      ja: '私は山のガイドです。雲の中で迷ったときに聞こえる鈴の音、あれが私です。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: 'Now the cliff school needs a teacher, and they asked me. They want an answer in two months.',
      ja: '今、崖の学校が先生を探していて、私に声がかかったんです。返事は二か月以内に、と。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: 'When I think about the mountain, it feels right. When I think about the school, that feels right, too.',
      ja: '山のことを考えると、「これだ」と思います。学校のことを考えても、やっぱり「これだ」と思うんです。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'Both feel right… That sounds harder than two wrong ones.',
      ja: 'どっちも「これだ」なんですね…。どっちもちがうより、大変そうです。',
    },
    {
      who: 'client',
      name: 'Hazel',
      en: '…Yes. It is. Nobody has said that to me before.',
      ja: '…ええ。そうなんです。そんなふうに言ってくれた人は、初めてです。',
    },
    {
      who: 'narrator',
      en: '{{companion}} looks at {{player}}. {{player}} looks at Tansy. Tansy is not biting her tail.',
      ja: '{{companion}}が{{player}}を見る。{{player}}がタンジーを見る。タンジーは、しっぽをかんでいない。',
    },
    {
      who: 'player',
      en: "We have time, Hazel. Let's walk along both paths together.",
      ja: '時間はあります、ヘーゼルさん。二つの道を、いっしょに歩いてみましょう。',
    },
  ],
  vocab: [
    { id: 'v-guide', en: 'guide', ja: 'ガイド・案内する' },
    { id: 'v-teacher', en: 'teacher', ja: '先生' },
    { id: 'v-mentor', en: 'mentor', ja: 'メンター・指導役' },
    { id: 'v-rope', en: 'rope', ja: 'ロープ・つな' },
    { id: 'v-beside', en: 'beside', ja: '〜のとなりに' },
    { id: 'v-scared', en: 'scared', ja: 'こわがっている' },
    { id: 'v-brave', en: 'brave', ja: '勇気のある' },
    { id: 'v-class', en: 'class', ja: '授業・クラス' },
    { id: 'v-cliff', en: 'cliff', ja: '崖' },
    { id: 'v-cloud', en: 'cloud', ja: '雲' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c5-l8',
      mode: 'audio-word',
      reveal: 'open',
      pairs: [
        { id: 'c5-l8-leaf-01', vocabId: 'v-guide', en: 'guide', ja: 'ガイド・案内する' },
        { id: 'c5-l8-leaf-02', vocabId: 'v-mentor', en: 'mentor', ja: 'メンター・指導役' },
        { id: 'c5-l8-leaf-03', vocabId: 'v-observe', en: 'observe', ja: '観察する' },
        { id: 'c5-l8-leaf-04', vocabId: 'v-beside', en: 'beside', ja: '〜のとなりに' },
        { id: 'c5-l8-leaf-05', vocabId: 'v-brave', en: 'brave', ja: '勇気のある' },
        {
          id: 'c5-l8-leaf-06',
          vocabId: 'v-career-anchor',
          en: 'career anchor',
          ja: 'キャリア・アンカー',
        },
        { id: 'c5-l8-leaf-07', vocabId: 'v-option', en: 'option', ja: '選択肢' },
        { id: 'c5-l8-leaf-08', vocabId: 'v-decision', en: 'decision', ja: '決断・決定' },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c5-l8',
      items: [
        {
          id: 'c5-l8-say-01',
          text: 'Please have a seat, and take your time.',
          ja: 'どうぞおかけください。ゆっくりで大丈夫ですよ。',
          contextJa: '相談者を迎えるとき',
          tipJa: 'have a は「ハヴァ」とつなげて。seat の ea は長く「スィート」。',
          vocabIds: ['v-seat'],
        },
        {
          id: 'c5-l8-say-02',
          text: 'Tell me about the two paths in front of you.',
          ja: '目の前にある二つの道について、聞かせてください。',
          contextJa: '二つの選択肢を話してもらうとき',
          tipJa: 'front of は「フロンタヴ」のようにつながるよ。two paths を強く言おう。',
          vocabIds: ['v-tell', 'v-path'],
        },
        {
          id: 'c5-l8-say-03',
          text: 'What is one thing which you never want to give up?',
          ja: '絶対に手放したくないものを一つあげるとしたら、何ですか？',
          contextJa: 'キャリア・アンカーを探すとき',
          tipJa: 'give up は「ギヴァップ」とつなげて、up を強く。never はゆっくり大切に。',
          vocabIds: ['v-give-up'],
        },
        {
          id: 'c5-l8-say-04',
          text: 'If you chose the school, what would you miss?',
          ja: 'もし学校を選んだら、何がなくてさびしいと思いますか？',
          contextJa: '想像の「もし」で大切なものを探すとき',
          tipJa: 'chose は「チョウズ」。choose（チューズ）と区別してね。',
          vocabIds: ['v-if', 'v-miss'],
        },
        {
          id: 'c5-l8-say-05',
          text: "You don't have to decide today, but you could try one class.",
          ja: '今日決めなくてもいいですが、一度授業をしてみることもできますよ。',
          contextJa: '小さく試す選択肢を伝えるとき',
          tipJa:
            "class の cl は、間に「ウ」を入れず一気に。don't と could をはっきり言い分けよう。",
          vocabIds: ['v-decide', 'v-class'],
        },
        {
          id: 'c5-l8-say-06',
          text: 'I plan to teach one class by next Friday.',
          ja: '来週の金曜日までに、授業を一回する計画です。',
          contextJa: '日付のある目標を言うとき',
          tipJa:
            'next Friday は、next の t をほとんど言わずに Friday へ。Fri の f と r をはっきりね。',
          vocabIds: ['v-class'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c5-l8',
      clientId: 'client-hazel',
      clientName: 'Hazel',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'decision-support',
      ],
      closingLine:
        "For twelve years, I've shown people the way. Today nobody showed me mine. You walked beside me, and I saw it myself. Thank you.",
      closingLine_ja:
        '十二年間、みんなに道を教えてきました。今日は、だれも私に道を教えませんでした。となりを歩いてくれたから、自分で見つけられたんです。ありがとう。',
      turns: [
        {
          id: 'c5-l8-ses-01',
          clientLine:
            "I've been a guide for twelve years, and I love it. So why am I even thinking about a school?",
          clientLine_ja:
            '十二年ガイドをしていて、この仕事が大好きなんです。なのに、どうして学校のことなんて考えてしまうんでしょう。',
          choices: [
            {
              id: 'c5-l8-ses-01-a',
              text: 'You love your work, and the school still calls you. What do you hear?',
              quality: 'best',
              skills: ['active-listening', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「好き」と「気になる」の両方を受けとめて、その声の中身を聞いたね。どちらも否定していないよ。',
              clientReaction: 'Small voices, I think. "Miss Hazel, why is the cloud wet?"',
              clientReaction_ja:
                '小さな声、だと思います。「ヘーゼル先生、雲はどうしてぬれてるの？」って。',
            },
            {
              id: 'c5-l8-ses-01-b',
              text: 'Twelve years is a long time. You really love the mountain.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: [],
              why_ja:
                '長い年月を大切に受けとめたね。「なのに、どうして」という迷いのほうにもふれたいな。',
              clientReaction: 'I do. Every stone of it.',
              clientReaction_ja: 'ええ。石の一つ一つまで。',
            },
            {
              id: 'c5-l8-ses-01-c',
              text: "Maybe you're just tired. Twelve years is long for one job.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '本人が言っていない理由を決めつけてしまったね。「好き」と言った気持ちが、届いていないように感じるよ。',
              clientReaction: 'Tired? No. I climbed here before breakfast.',
              clientReaction_ja: 'つかれた？ いいえ。朝ごはんの前に、ここまで登ってきましたよ。',
            },
          ],
        },
        {
          id: 'c5-l8-ses-02',
          clientLine:
            'On the mountain, I choose the path. If the cloud comes, I decide, and we go. Nobody rings a bell at me.',
          clientLine_ja:
            '山では、私が道を選びます。雲が来たら、私が決めて、進む。だれもチャイムを鳴らしたりしません。',
          choices: [
            {
              id: 'c5-l8-ses-02-a',
              text: 'Choosing your own way sounds very important to you.',
              quality: 'best',
              skills: ['self-understanding', 'decision-support'],
              antiPatterns: [],
              why_ja: '話の中にある「自律・独立」のアンカーを、専門用語を使わずに返せたね。',
              clientReaction: 'It is. If someone rang a bell at me, I would jump onto the roof.',
              clientReaction_ja:
                'そうなんです。チャイムを鳴らされたら、屋根に飛びのってしまいますよ。',
            },
            {
              id: 'c5-l8-ses-02-b',
              text: 'I see. Do you go up in every kind of weather?',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['closed-question'],
              why_ja:
                '話に興味を持って聞けているよ。天気より、「自分で決める」というところに大切なものがありそうだね。',
              clientReaction: "Not in thunder. I'm a goat, not a hero.",
              clientReaction_ja: 'かみなりの日は行きません。ヤギであって、英雄ではないので。',
            },
            {
              id: 'c5-l8-ses-02-c',
              text: "Schools have bells and rules, so the school isn't right for you.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja: '一つの話だけで、学校の道を閉じてしまったね。まだ半分しか聴いていないよ。',
              clientReaction: "Oh. But I haven't told you about Pip yet.",
              clientReaction_ja: 'えっ。でも、まだピップの話をしていませんよ。',
            },
          ],
        },
        {
          id: 'c5-l8-ses-03',
          clientLine:
            "Last week a little goat, Pip, was scared of the rope bridge. I didn't carry him. I stood beside him for twenty minutes.",
          clientLine_ja:
            '先週、ピップという子ヤギが、つり橋をこわがったんです。抱いて渡ったりはしませんでした。二十分、となりに立っていたんです。',
          choices: [
            {
              id: 'c5-l8-ses-03-a',
              text: 'Twenty minutes beside him. What was that like for you?',
              quality: 'best',
              skills: ['open-question', 'empathy'],
              antiPatterns: [],
              why_ja:
                'したことではなく、そのときの気持ちを聞いたね。短い質問ほど、深いところに届くことがあるよ。',
              clientReaction:
                "Quiet. Then he crossed, and he didn't look back once. It was the best moment of my year.",
              clientReaction_ja:
                '静かでした。それから、あの子は渡ったんです。一度もふり返らずに。今年いちばんの瞬間でした。',
            },
            {
              id: 'c5-l8-ses-03-b',
              text: 'That was kind. You were very patient with him.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'いいところを伝えられたね。ほめたあとに「どんな気持ちだった？」と聞くと、価値観が見えてくるよ。',
              clientReaction: 'Thank you. I just stood there.',
              clientReaction_ja: 'ありがとう。立っていただけですよ。',
            },
            {
              id: 'c5-l8-ses-03-c',
              text: "You see? You're already a teacher! You should take the job.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'うれしい発見だけど、答えに飛びついてしまったね。その瞬間が何を意味するかは、本人に聞こう。',
              clientReaction: 'Am I? But I was on the mountain that day.',
              clientReaction_ja: 'そうでしょうか。でも、あの日いたのは山の上ですよ。',
            },
          ],
        },
        {
          id: 'c5-l8-ses-04',
          clientLine:
            'So I made two lists. Guide: freedom, sky, my own path. Teacher: the same children every day, and I watch them grow.',
          clientLine_ja:
            'それで、リストを二つ作りました。ガイドは、自由、空、自分の道。先生は、毎日同じ子どもたちがいて、成長を見守れる。',
          choices: [
            {
              id: 'c5-l8-ses-04-a',
              text: 'If you had to give up one list, what would you miss first?',
              quality: 'best',
              skills: ['decision-support'],
              antiPatterns: [],
              why_ja:
                '想像の「もし」で、リストの奥にある「手放せないもの」を探したね。アンカーに近づく質問だよ。',
              clientReaction:
                "Someone beside me who is learning to be brave. Wait… that's on both lists.",
              clientReaction_ja:
                'となりで、勇気を出そうとしている子。待って…それ、両方のリストにあります。',
            },
            {
              id: 'c5-l8-ses-04-b',
              text: 'Freedom is on one side, and the children are on the other.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: [],
              why_ja:
                'きれいに整理できたね。ここから「なくなったら何がさびしい？」と聞くと、重さが見えてくるよ。',
              clientReaction: "Yes. And I'm on the rope between them.",
              clientReaction_ja: 'ええ。私はその間の、つなの上です。',
            },
            {
              id: 'c5-l8-ses-04-c',
              text: "You wrote more about the children, so I think that's your answer.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '字の多さは、重さとはちがうよ。答えを出すのは、リストでもぼくたちでもなくて、ヘーゼルさんだね。',
              clientReaction: "I write big when I'm nervous. It isn't an answer.",
              clientReaction_ja: '緊張すると字が大きくなるんです。答えじゃありません。',
            },
          ],
        },
        {
          id: 'c5-l8-ses-05',
          clientLine:
            "Someone beside me, on both lists. Maybe that's my anchor. I thought there were two of me, mountain Hazel and school Hazel. I was so tired of their fights.",
          clientLine_ja:
            'となりにいるだれか。両方のリストにあります。それが私のアンカーなのかもしれません。自分が二人いると思っていたんです。山のヘーゼルと、学校のヘーゼル。二人のけんかに、もうくたくたで。',
          choices: [
            {
              id: 'c5-l8-ses-05-a',
              text: 'And now I see one Hazel who walks beside people.',
              quality: 'best',
              skills: ['self-understanding', 'empathy', 'decision-support'],
              antiPatterns: [],
              why_ja:
                'ばらばらだった二人を、本人の話から一つの姿にして返せたね。はっきりした自己像は、決断の土台になるよ。',
              clientReaction: '(She is quiet for a long time.) …One Hazel. I like her.',
              clientReaction_ja: '（長い間、だまっている）…一人のヘーゼル。その人、好きです。',
            },
            {
              id: 'c5-l8-ses-05-b',
              text: 'You were tired because you were fighting with yourself.',
              quality: 'good',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                'つかれを受けとめられたね。さっき見つけた「両方にあるもの」につなげると、もっと力になるよ。',
              clientReaction: 'I was. Every night.',
              clientReaction_ja: 'ええ。毎晩です。',
            },
            {
              id: 'c5-l8-ses-05-c',
              text: 'The real Hazel is the one on the mountain. I can hear it.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '「本当のあなた」を他人が決めるのは、やさしい声で言っても押しつけになってしまうよ。',
              clientReaction: "Can you? I can't. That's the problem.",
              clientReaction_ja: '聞こえるんですか？ 私には聞こえません。だから困っているんです。',
            },
          ],
        },
        {
          id: 'c5-l8-ses-06',
          clientLine: "But I still can't choose today, and the school is waiting.",
          clientLine_ja: 'でも、今日はまだ選べません。学校は待っているのに。',
          choices: [
            {
              id: 'c5-l8-ses-06-a',
              text: "You don't have to choose today. What could you try first?",
              quality: 'best',
              skills: ['rapport', 'decision-support'],
              antiPatterns: [],
              why_ja: '「決めなくていい」で肩の力をぬいて、「できること」へ目を向けたね。',
              clientReaction: 'One class. Just one. I could teach them about clouds.',
              clientReaction_ja: '授業を一回だけ。雲のことなら教えられるかもしれません。',
            },
            {
              id: 'c5-l8-ses-06-b',
              text: "That's okay. You still have two months, so there's no hurry.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '安心できることばだね。そこに小さな行動を一つそえると、二か月がむだにならないよ。',
              clientReaction: 'Two months. Yes. I can breathe.',
              clientReaction_ja: '二か月。そうですね。息ができます。',
            },
            {
              id: 'c5-l8-ses-06-c',
              text: 'You could say yes now. If you hate it, you can stop later.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'could を使っていても、中身は「今決めて」だね。学校の子どもたちのことも、軽く扱ってしまうよ。',
              clientReaction: "I don't leave people halfway. Not on a mountain, not in a school.",
              clientReaction_ja: '途中で人を置いていくことはしません。山でも、学校でも。',
            },
          ],
        },
        {
          id: 'c5-l8-ses-07',
          clientLine: 'Then here is my goal. "I plan to teach something, sometime."',
          clientLine_ja: 'じゃあ、これが私の目標。「いつか、何かを教えるつもり」。',
          choices: [
            {
              id: 'c5-l8-ses-07-a',
              text: "That's a good start. What will you teach, and by when?",
              quality: 'best',
              skills: ['decision-support'],
              antiPatterns: [],
              why_ja:
                '否定せずに、「何を」「いつまでに」の二つだけを聞いたね。目標が、足をのせられる一段になるよ。',
              clientReaction:
                '"I plan to teach one class about clouds by next Friday." There. I can stand on that.',
              clientReaction_ja:
                '「来週の金曜日までに、雲の授業を一回する」。ほら。これなら、上に立てます。',
            },
            {
              id: 'c5-l8-ses-07-b',
              text: "Wonderful! I'm sure the children will love your class.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja: '背中を押すことばだね。日付と中身がはっきりすると、応援がもっと力になるよ。',
              clientReaction: 'I hope so. Sometime.',
              clientReaction_ja: 'そうだといいですね。いつか。',
            },
            {
              id: 'c5-l8-ses-07-c',
              text: "That isn't a goal yet. You should write it again with a date.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '必要なことは合っているけど、テストの採点みたいに聞こえるね。質問にすると、本人が自分で気づけるよ。',
              clientReaction: 'Yes, teacher. (She climbs one shelf higher.)',
              clientReaction_ja: 'はい、先生。（棚を一段、上にのぼる）',
            },
          ],
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c5-l8',
      items: [
        {
          id: 'c5-l8-sg-01',
          mode: 'order',
          ja: '彼女は、人のとなりを歩くガイドです。',
          grammarTag: 'relative-clause',
          answer: 'She is a guide who walks beside people.',
          vocabIds: ['v-guide', 'v-beside'],
        },
        {
          id: 'c5-l8-sg-02',
          mode: 'gap',
          ja: 'もし学校で教えたら、彼女は毎日子どもたちに会えるでしょう。',
          grammarTag: 'conditional-2',
          before: 'If she ',
          after: ' at the school, she would see the children every day.',
          answer: 'taught',
          options: ['taught', 'teaches', 'teaching'],
          vocabIds: ['v-if', 'v-every-day'],
        },
        {
          id: 'c5-l8-sg-03',
          mode: 'order',
          ja: 'もしやめたら、山が恋しくなるでしょう。',
          grammarTag: 'conditional-2',
          answer: 'I would miss the mountain if I stopped.',
          acceptAlso: ['If I stopped I would miss the mountain.'],
          vocabIds: ['v-miss', 'v-mountain'],
        },
        {
          id: 'c5-l8-sg-04',
          mode: 'gap',
          ja: '雲が来たら、わたしたちはここで待ちます。',
          grammarTag: 'conditional-1',
          before: 'If the cloud comes, we ',
          after: ' here.',
          answer: 'will wait',
          options: ['will wait', 'waited', 'waiting'],
          vocabIds: ['v-cloud', 'v-wait'],
        },
        {
          id: 'c5-l8-sg-05',
          mode: 'fix',
          ja: 'まず一回、授業をしてみることもできますよ。',
          grammarTag: 'should-could-advice',
          sentence: 'You could trying one class first.',
          errorIndex: 2,
          correction: 'try',
          fixOptions: ['try', 'tried', 'tries'],
          vocabIds: ['v-class'],
        },
        {
          id: 'c5-l8-sg-06',
          mode: 'fix',
          ja: '金曜日までに授業を一回する計画です。',
          grammarTag: 'verb-to-infinitive',
          sentence: 'I plan to teaching one class by Friday.',
          errorIndex: 3,
          correction: 'teach',
          fixOptions: ['teach', 'teaches', 'taught'],
          vocabIds: ['v-class'],
        },
        {
          id: 'c5-l8-sg-07',
          mode: 'gap',
          ja: '今日選ばなくてもいいですよ。',
          grammarTag: 'have-to',
          before: 'You ',
          after: ' choose today.',
          answer: "don't have to",
          options: ["don't have to", "don't must", 'not have to'],
          vocabIds: ['v-choose', 'v-today'],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'rowan',
      en: "You didn't show her the way. You walked beside her. {{player}}, this is your tree badge. You are a Lead Consultant now.",
      ja: 'あなたは道を教えなかった。となりを歩いたのね。{{player}}、これが「木」のバッジよ。今日からリードコンサルタントね。',
    },
    {
      who: 'narrator',
      en: 'Tansy has her own desk now. She opens the drawer. All eleven notebooks are inside.',
      ja: 'タンジーにも、自分の机ができた。引き出しを開けると、ノートが十一冊、全部入っている。',
    },
    {
      who: 'companion',
      en: 'I found them for you. One was in the teapot. Trainees need a partner who looks in teapots.',
      ja: 'ぼくが見つけておいたよ。一冊はティーポットの中だった。研修生には、ティーポットの中まで見てくれる相棒が必要だからね。',
    },
    {
      who: 'narrator',
      en: 'Outside, a new bridge unrolls up into the evening. At the far end, a hundred small lanterns are waiting. Lantern Bay.',
      ja: '外では、新しい橋が夕空へのびていく。その先で、たくさんの小さなランタンが待っている。ランタン・ベイだ。',
    },
  ],
}
