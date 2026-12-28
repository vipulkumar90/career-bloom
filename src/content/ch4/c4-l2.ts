import type { LessonContent } from '../types'

export const c4l2: LessonContent = {
  id: 'c4-l2',
  titleEn: 'How Work Changes',
  titleJa: '変わっていく仕事',
  topicJa: '「〜される」で変化を話す（受け身）',
  bubbleJa: 'ギアウェルさんの庭に来たよ。…すごく静かだね。',
  games: ['sentence-garden', 'leaf-match', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: "Gearwell's old garden is green and very neat. Small clay sensors sit in the soil like mushrooms.",
      ja: 'ギアウェルが働いていた庭は、緑いっぱいで、とてもきれいに整っている。小さな粘土のセンサーが、キノコのように土から顔を出している。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'The soil is measured every hour. Then the water is turned on by the system.',
      ja: '土は一時間ごとに測られます。それから、システムが水を出すんです。',
    },
    {
      who: 'companion',
      en: "It's very… good.",
      ja: 'とっても…よくできてるね。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'It is better than me. It has never watered my foot.',
      ja: '私より上手です。私の足に水をかけたことが、一度もありません。',
    },
    {
      who: 'player',
      en: 'How do you feel here today, Gearwell?',
      ja: '今日ここに来て、どんなお気持ちですか、ギアウェルさん？',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'I told you, "I am bored of watering." I wanted a new job. So why do I feel sad?',
      ja: '前に「水やりにはあきました」とお話ししましたよね。新しい仕事がほしかったんです。それなのに、どうして悲しいんでしょう。',
    },
    {
      who: 'player',
      en: "That's an important question. We don't have to answer it quickly.",
      ja: '大切な問いですね。急いで答えを出さなくても大丈夫ですよ。',
    },
    {
      who: 'narrator',
      en: 'A bee lands on his copper can. Gearwell stands very still for it.',
      ja: 'ミツバチが一匹、銅のじょうろにとまる。ギアウェルは、ハチのためにじっと動かない。',
    },
    {
      who: 'companion',
      en: 'Is that also a part of your work? The bee?',
      ja: 'それも仕事のうちなの？ そのハチさん。',
    },
    {
      who: 'client',
      name: 'Gearwell',
      en: 'No, no. My work is on this old card. "Water the garden." One line, for thirty years.',
      ja: 'いえいえ。私の仕事は、この古いカードに書いてあります。「庭に水をやること」。三十年間、一行だけです。',
    },
    {
      who: 'player',
      en: "I think one line isn't enough. Can we write a longer list together?",
      ja: '一行では足りない気がします。いっしょに、もっと長いリストを書いてみませんか？',
    },
    {
      who: 'companion',
      en: "I'll hold the pen! …I don't have hands. I'll remember everything!",
      ja: 'ぼくがペンを持つ！ …手がなかった。じゃあ、ぜんぶ覚えておくね！',
    },
  ],
  vocab: [
    {
      id: 'v-automatic',
      en: 'automatic',
      ja: '自動の',
    },
    {
      id: 'v-system',
      en: 'system',
      ja: 'システム',
    },
    {
      id: 'v-screen',
      en: 'screen',
      ja: '画面',
    },
    {
      id: 'v-soil',
      en: 'soil',
      ja: '土',
    },
    {
      id: 'v-measure',
      en: 'measure',
      ja: '測る',
    },
    {
      id: 'v-check',
      en: 'check',
      ja: '確認する',
    },
    {
      id: 'v-control',
      en: 'control',
      ja: '操作する・管理する',
    },
    {
      id: 'v-carry',
      en: 'carry',
      ja: '運ぶ',
    },
    {
      id: 'v-replace',
      en: 'replace',
      ja: '取って代わる・置きかえる',
    },
    {
      id: 'v-disappear',
      en: 'disappear',
      ja: 'なくなる・消える',
    },
    {
      id: 'v-by-hand',
      en: 'by hand',
      ja: '手作業で',
    },
    {
      id: 'v-turn-on',
      en: 'turn on',
      ja: '（スイッチを）入れる',
    },
  ],
  rounds: [
    {
      gameId: 'sentence-garden',
      lessonId: 'c4-l2',
      items: [
        {
          id: 'c4-l2-sg-01',
          mode: 'order',
          ja: 'その庭は毎日、センサーで水やりされています。',
          grammarTag: 'passive',
          vocabIds: ['v-garden', 'v-sensor'],
          answer: 'The garden is watered by sensors every day.',
          acceptAlso: [
            'Every day the garden is watered by sensors.',
            'The garden is watered every day by sensors.',
          ],
        },
        {
          id: 'c4-l2-sg-02',
          mode: 'gap',
          ja: '土は一時間ごとに測られます。',
          grammarTag: 'passive',
          vocabIds: ['v-soil', 'v-measure'],
          before: 'The soil is ',
          after: ' by a sensor every hour.',
          answer: 'measured',
          options: ['measured', 'measure', 'measuring'],
        },
        {
          id: 'c4-l2-sg-03',
          mode: 'gap',
          ja: '去年、その植物の水やりは手作業で行われていました。',
          grammarTag: 'passive',
          vocabIds: ['v-plant', 'v-by-hand'],
          before: 'Last year the plants ',
          after: ' watered by hand.',
          answer: 'were',
          options: ['were', 'are', 'was'],
        },
        {
          id: 'c4-l2-sg-04',
          mode: 'fix',
          ja: '先週、その箱はギアウェルによって運ばれました。',
          grammarTag: 'passive',
          vocabIds: ['v-carry'],
          sentence: 'The boxes were carry by Gearwell last week.',
          errorIndex: 3,
          correction: 'carried',
          fixOptions: ['carried', 'carries', 'carrying'],
        },
        {
          id: 'c4-l2-sg-05',
          mode: 'gap',
          ja: '今では、明かりはシステムによって管理されています。',
          grammarTag: 'passive',
          vocabIds: ['v-control', 'v-system'],
          before: 'Now the lights ',
          after: ' by a system.',
          answer: 'are controlled',
          options: ['are controlled', 'control', 'are controlling'],
        },
        {
          id: 'c4-l2-sg-06',
          mode: 'order',
          ja: '去年、二つの作業がセンサーに置きかえられました。',
          grammarTag: 'passive',
          vocabIds: ['v-task', 'v-replace', 'v-sensor'],
          answer: 'Two tasks were replaced by sensors last year.',
          acceptAlso: [
            'Last year two tasks were replaced by sensors.',
            'Two tasks were replaced last year by sensors.',
          ],
        },
        {
          id: 'c4-l2-sg-07',
          mode: 'fix',
          ja: '水は毎朝六時に出されます。',
          grammarTag: 'passive',
          vocabIds: ['v-turn-on'],
          sentence: 'The water is turn on at six every morning.',
          errorIndex: 3,
          correction: 'turned',
          fixOptions: ['turned', 'turns', 'turning'],
        },
      ],
    },
    {
      gameId: 'leaf-match',
      lessonId: 'c4-l2',
      mode: 'audio-word',
      reveal: 'open',
      pairs: [
        {
          id: 'c4-l2-leaf-01',
          vocabId: 'v-soil',
          en: 'soil',
          ja: '土',
        },
        {
          id: 'c4-l2-leaf-02',
          vocabId: 'v-measure',
          en: 'measure',
          ja: '測る',
        },
        {
          id: 'c4-l2-leaf-03',
          vocabId: 'v-replace',
          en: 'replace',
          ja: '取って代わる・置きかえる',
        },
        {
          id: 'c4-l2-leaf-04',
          vocabId: 'v-disappear',
          en: 'disappear',
          ja: 'なくなる・消える',
        },
        {
          id: 'c4-l2-leaf-05',
          vocabId: 'v-automatic',
          en: 'automatic',
          ja: '自動の',
        },
        {
          id: 'c4-l2-leaf-06',
          vocabId: 'v-by-hand',
          en: 'by hand',
          ja: '手作業で',
        },
        {
          id: 'c4-l2-leaf-07',
          vocabId: 'v-garden',
          en: 'garden',
          ja: '庭',
        },
        {
          id: 'c4-l2-leaf-08',
          vocabId: 'v-safe',
          en: 'safe',
          ja: '安全な・安心な',
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c4-l2',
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
        'I came here with one line. I am going home with five. I want to read them again tonight.',
      closingLine_ja:
        'ここへ来たときは一行でした。帰りは五行です。今夜、もう一度読みたいと思います。',
      turns: [
        {
          id: 'c4-l2-ses-01',
          clientLine: 'Watering was my work. Now it is done by sensors. That is the whole story.',
          clientLine_ja: '水やりが私の仕事でした。今はセンサーがやっています。話はそれで全部です。',
          vocabIds: ['v-sensor', 'v-work'],
          choices: [
            {
              id: 'c4-l2-ses-01-a',
              text: 'What else did you do on a normal day?',
              quality: 'best',
              skills: ['open-question', 'work-understanding'],
              antiPatterns: [],
              why_ja:
                '「水やり」の一言で終わらせずに、一日の中身を聞いたね。仕事を作業に分けて見る、最初の一歩だよ。',
              clientReaction: 'What else? Hmm. My day started before the watering.',
              clientReaction_ja:
                'ほかに、ですか？ うーん。私の一日は、水やりの前から始まっていました。',
            },
            {
              id: 'c4-l2-ses-01-b',
              text: 'Thirty years is a long time. Thank you for your work.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '長い年月への敬意が伝わる、温かい言葉だね。次は、その三十年の中身も聞いてみよう。',
              clientReaction: 'Thank you. Nobody has told me that before.',
              clientReaction_ja: 'ありがとうございます。そんなふうに言われたのは初めてです。',
            },
            {
              id: 'c4-l2-ses-01-c',
              text: 'Have you looked for a new job yet?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'ギアウェルさんは、まだ「終わった話」の中にいるよ。次の仕事をせかす前に、今までの仕事を聴こう。',
              clientReaction: 'A new job? I only found out on Monday.',
              clientReaction_ja: '新しい仕事ですか？ 月曜日に知ったばかりなんです。',
            },
          ],
        },
        {
          id: 'c4-l2-ses-02',
          clientLine:
            'Every morning I cleaned the paths. I looked at the leaves, too. Sick leaves are a little gray.',
          clientLine_ja:
            '毎朝、道をそうじしました。葉っぱも見ていましたよ。病気の葉は、少し灰色なんです。',
          vocabIds: ['v-check', 'v-plant'],
          choices: [
            {
              id: 'c4-l2-ses-02-a',
              text: 'So you checked the health of the plants, too.',
              quality: 'best',
              skills: ['active-listening', 'work-understanding'],
              antiPatterns: [],
              why_ja:
                '「葉っぱを見ていた」を「植物の健康を確認していた」と言いかえたね。本人が見落としていた作業に、名前がついたよ。',
              clientReaction: 'Checked their health… Yes. That sounds like real work.',
              clientReaction_ja:
                '健康を確認していた…はい。そう言うと、ちゃんとした仕事みたいですね。',
            },
            {
              id: 'c4-l2-ses-02-b',
              text: 'Can the new sensors find the gray leaves, too?',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: ['closed-question'],
              why_ja:
                '仕事の変化を知るのに役立つ質問だよ。ただ、話の主役がギアウェルさんからセンサーに移ってしまうね。',
              clientReaction: 'No. They look at the soil, not at the leaves.',
              clientReaction_ja: 'いいえ。センサーが見るのは土で、葉っぱではありません。',
            },
            {
              id: 'c4-l2-ses-02-c',
              text: 'But a machine can do that much faster than you.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: '速さで比べられると、せっかく思い出した仕事まで小さく感じてしまうよ。',
              clientReaction: 'I see. Then I will stop talking about leaves.',
              clientReaction_ja: 'そうですか。では、葉っぱの話はやめておきます。',
            },
          ],
        },
        {
          id: 'c4-l2-ses-03',
          clientLine:
            'And there were visitors. They asked me, "What is this flower?" Some of them came every week.',
          clientLine_ja:
            'それから、お客さんがいました。「この花は何ですか？」と聞かれるんです。毎週来る人もいました。',
          vocabIds: ['v-enjoy'],
          choices: [
            {
              id: 'c4-l2-ses-03-a',
              text: 'What did you enjoy about talking with them?',
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「楽しかったこと」に光を当てたね。作業の一覧に、その人らしさが加わる質問だよ。',
              clientReaction: 'They came with a question, and they left with a smile.',
              clientReaction_ja: '質問を持って来て、笑顔で帰っていくんです。',
            },
            {
              id: 'c4-l2-ses-03-b',
              text: 'Every week! Did they come to see the flowers?',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['closed-question'],
              why_ja:
                '「毎週」に気づいたのはさすが。花が目当てだったのか、ギアウェルさんに会いに来たのか、本人の言葉で聞けるともっといいね。',
              clientReaction: 'The flowers, yes. And maybe a little bit me.',
              clientReaction_ja: '花ですね、ええ。それと、もしかしたら少しだけ、私に。',
            },
            {
              id: 'c4-l2-ses-03-c',
              text: "Let's go back to the watering. That was your real job.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['changing-topic'],
              why_ja:
                '「本当の仕事」を聞き手が決めてしまったね。お客さんとの時間も、大事な仕事だったかもしれないよ。',
              clientReaction: 'Oh. Yes. The watering. I watered at seven.',
              clientReaction_ja: 'ああ、はい。水やりですね。七時にやっていました。',
            },
          ],
        },
        {
          id: 'c4-l2-ses-04',
          clientLine:
            'Now the names are shown on a screen. The visitors read it, and they go home. The paths are quiet.',
          clientLine_ja:
            '今は、花の名前が画面に出ます。お客さんはそれを読んで、帰っていきます。道は静かです。',
          vocabIds: ['v-screen'],
          choices: [
            {
              id: 'c4-l2-ses-04-a',
              text: 'You feel lonely because nobody stops to ask you now.',
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '「道が静か」という言葉の奥にあるさびしさを、理由といっしょに返せたね。悲しかったわけが見えてきたよ。',
              clientReaction: 'Lonely. Yes. So it was not the watering. It was the asking.',
              clientReaction_ja:
                'さびしい。そうです。水やりではなかったんですね。聞かれることだったんです。',
            },
            {
              id: 'c4-l2-ses-04-b',
              text: 'I see. The flower names are shown on a screen these days.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '話は正確に受けとめているよ。「静かです」にこもった気持ちにもふれると、もっと深く届くね。',
              clientReaction: 'Yes. In very large letters.',
              clientReaction_ja: 'はい。とても大きな字で。',
            },
            {
              id: 'c4-l2-ses-04-c',
              text: 'Well, a screen is useful. It never forgets a name.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '便利なのは本当。でも、さびしさを話したすぐあとに聞くと、「あなたはいらない」と聞こえてしまうかも。',
              clientReaction: 'I forgot a name once. In the second year.',
              clientReaction_ja: '私も一度だけ忘れました。二年目のことです。',
            },
          ],
        },
        {
          id: 'c4-l2-ses-05',
          clientLine:
            'Your friend remembered it all. Water, paths, leaves, visitors, bees. Five lines on my card!',
          clientLine_ja:
            'お友だちが全部覚えていてくれました。水、道、葉っぱ、お客さん、ミツバチ。カードに五行です！',
          vocabIds: ['v-replace', 'v-task'],
          choices: [
            {
              id: 'c4-l2-ses-05-a',
              text: 'Two of the five are done by machines now. How does the list look to you?',
              quality: 'best',
              skills: ['work-understanding', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「機械に変わったのは、五つのうちの二つ」と事実を整理して、どう感じるかは本人にまかせたね。',
              clientReaction: 'It looks like a person. A person with a job, not a can with feet.',
              clientReaction_ja:
                '一人の人に見えます。足のついたじょうろではなくて、仕事を持った一人の人に。',
            },
            {
              id: 'c4-l2-ses-05-b',
              text: 'What a wonderful list! Are you proud of all this work?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                'いっしょに喜べたね。さらに「どの作業が変わって、どれが残っているか」を見ると、次の一歩につながるよ。',
              clientReaction: 'A little, yes. I had to write very small.',
              clientReaction_ja: 'はい、少しだけ。とても小さく書かないといけませんでした。',
            },
            {
              id: 'c4-l2-ses-05-c',
              text: "Good news! So your old job is safe, and you don't have to change anything.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '安心させたい気持ちはわかるよ。でも、仕事が変わったのは事実。根拠のない「大丈夫」は、あとで相手を傷つけることがあるよ。',
              clientReaction: 'But the ground was wet on Monday. I saw it.',
              clientReaction_ja: 'でも、月曜日に地面はぬれていました。この目で見たんです。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'Gearwell walks home with five lines on the back of his old card.',
      ja: 'ギアウェルは、古いカードの裏に五行書いて、歩いて帰っていく。',
    },
    {
      who: 'companion',
      en: "{{player}}, the watering system is an AI. I'm an AI, too.",
      ja: '{{player}}、水やりのシステムはAIだよね。ぼくもAIだ。',
    },
    {
      who: 'narrator',
      en: "{{companion}}'s leaf is blue all the way back to the bridge.",
      ja: '橋に着くまでずっと、{{companion}}の葉っぱは青いままだった。',
    },
  ],
}
