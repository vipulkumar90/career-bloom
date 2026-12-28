import type { LessonContent } from '../types'

export const c2l8: LessonContent = {
  id: 'c2-l8',
  titleEn: 'Session Day',
  titleJa: 'セッションデー（第2章フィナーレ）',
  topicJa: '第2章の総まとめ',
  bubbleJa: '今日はセッションデー。ラベルの袋は、家に置いてきたよ。',
  games: ['leaf-match', 'say-it', 'session-choices', 'sentence-garden'],
  intro: [
    {
      who: 'narrator',
      en: 'Early morning at the mill. Aunt Rowan sits outside with her tea and looks only at the river.',
      ja: '朝早くの水車小屋。ローワンおばさんは外でお茶を飲みながら、川だけを見ている。',
    },
    {
      who: 'narrator',
      en: 'A small songbird lands on the back of the chair, not on the seat.',
      ja: '小さな歌鳥が、いすの座るところではなく、背もたれにとまる。',
    },
    {
      who: 'player',
      en: "Good morning. I'm {{player}}, and this is {{companion}}. Please sit anywhere.",
      ja: 'おはようございます。{{player}}です。こちらは{{companion}}。お好きなところにどうぞ。',
    },
    {
      who: 'client',
      name: 'Wren',
      en: "Here is good. I'm Wren. Everyone told me to come.",
      ja: 'ここがいいです。レンといいます。みんなに、行きなさいと言われて来ました。',
    },
    { who: 'player', en: 'Everyone?', ja: 'みんな、ですか？' },
    {
      who: 'client',
      name: 'Wren',
      en: 'My mother, my teacher, the whole market. They all say, "Wren, you should sing!"',
      ja: '母と、先生と、市場のみんなです。口をそろえて「レン、あなたは歌うべきよ！」って。',
    },
    {
      who: 'player',
      en: 'I see. And you? What do you say?',
      ja: 'そうなんですね。では、レンさんは？ レンさんは、何と言っていますか？',
    },
    {
      who: 'narrator',
      en: 'Wren opens her beak. Nothing comes out.',
      ja: 'レンはくちばしを開く。何も出てこない。',
    },
    {
      who: 'narrator',
      en: '{{companion}} wants to say something. It looks at the river, and it waits.',
      ja: '{{companion}}は何か言いたい。でも川を見て、待つ。',
    },
    {
      who: 'client',
      name: 'Wren',
      en: '…I could sing before I could fly. So everyone knew my future. Everyone but me.',
      ja: '…飛べるようになる前から、歌えたんです。だからみんな、わたしの将来を知っていました。わたし以外の、みんなが。',
    },
    {
      who: 'player',
      en: 'You feel lost because the answer came from other people.',
      ja: '答えがほかの人から来たから、どうしたらいいかわからないんですね。',
    },
    {
      who: 'client',
      name: 'Wren',
      en: "Lost. Yes. That's the word.",
      ja: 'どうしたらいいかわからない。はい。まさに、それです。',
    },
    {
      who: 'player',
      en: "Thank you for telling us. Let's look for your own words today.",
      ja: '話してくれて、ありがとうございます。今日は、レンさん自身の言葉をさがしてみましょう。',
    },
  ],
  vocab: [
    { id: 'v-sing', en: 'sing', ja: '歌う' },
    { id: 'v-song', en: 'song', ja: '歌（曲）' },
    { id: 'v-stage', en: 'stage', ja: '舞台・ステージ' },
    { id: 'v-festival', en: 'festival', ja: 'お祭り' },
    { id: 'v-mistake', en: 'mistake', ja: 'まちがい' },
    { id: 'v-everyone', en: 'everyone', ja: 'みんな' },
    { id: 'v-choice', en: 'choice', ja: '選択' },
    { id: 'v-discover', en: 'discover', ja: '発見する' },
    { id: 'v-own', en: 'own', ja: '自分の' },
    { id: 'v-difference', en: 'difference', ja: 'ちがい' },
    { id: 'v-junior', en: 'junior', ja: 'ジュニア・下級の' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c2-l8',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        { id: 'c2-l8-leaf-01', vocabId: 'v-sing', en: 'sing', ja: '歌う' },
        { id: 'c2-l8-leaf-02', vocabId: 'v-festival', en: 'festival', ja: 'お祭り' },
        { id: 'c2-l8-leaf-03', vocabId: 'v-own', en: 'own', ja: '自分の' },
        { id: 'c2-l8-leaf-04', vocabId: 'v-discover', en: 'discover', ja: '発見する' },
        { id: 'c2-l8-leaf-05', vocabId: 'v-strength', en: 'strength', ja: '強み' },
        { id: 'c2-l8-leaf-06', vocabId: 'v-mirror', en: 'mirror', ja: '鏡' },
        { id: 'c2-l8-leaf-07', vocabId: 'v-curious', en: 'curious', ja: '好奇心の強い' },
        { id: 'c2-l8-leaf-08', vocabId: 'v-nervous', en: 'nervous', ja: '緊張している' },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c2-l8',
      items: [
        {
          id: 'c2-l8-say-01',
          text: 'Good morning. Please sit anywhere.',
          ja: 'おはようございます。お好きなところにどうぞ。',
          contextJa: '相談者を迎えるとき',
          tipJa:
            'sit は短く「スィット」。「シット」にならないように、s は歯のすきまから息を出してね。',
          vocabIds: ['v-morning'],
        },
        {
          id: 'c2-l8-say-02',
          text: 'What did you enjoy as a child?',
          ja: '子どものころは、何が楽しかったですか？',
          contextJa: '興味の手がかりをさがすとき',
          tipJa: 'enjoy as a は「エンジョイアザ」と流れるように言ってみよう。',
          vocabIds: ['v-enjoy', 'v-as-a-child'],
        },
        {
          id: 'c2-l8-say-03',
          text: "You can sing, but you don't enjoy it.",
          ja: '歌えるけれど、楽しくはないんですね。',
          contextJa: '「できる」と「好き」のちがいを受けとめるとき',
          tipJa: 'sing の ng は鼻にぬける音。最後に「グ」と言わなくていいよ。',
          vocabIds: ['v-sing', 'v-enjoy'],
        },
        {
          id: 'c2-l8-say-04',
          text: 'You are good at noticing small differences.',
          ja: '小さなちがいに気づくのが得意ですね。',
          contextJa: '相手の強みを伝えるとき',
          tipJa: 'differences は「ディ」を強く、「ディフレンスィズ」。',
          vocabIds: ['v-good-at', 'v-notice', 'v-difference'],
        },
        {
          id: 'c2-l8-say-05',
          text: 'Which card is the most similar to you?',
          ja: 'どのカードが、いちばん自分に似ていますか？',
          contextJa: '六枚のカードを見てもらうとき',
          tipJa: 'most similar は、t をほとんど言わずに「モウス スィミラー」でいいよ。',
          vocabIds: ['v-similar'],
        },
        {
          id: 'c2-l8-say-06',
          text: 'Your result is a mirror, not a box.',
          ja: '結果は箱ではなく、鏡なんです。',
          contextJa: '結果の見方を伝えるとき',
          tipJa: 'result は「リザルト」の「ザ」を強く。mirror と box をはっきり言うと伝わるよ。',
          vocabIds: ['v-result', 'v-mirror', 'v-box'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c2-l8',
      clientId: 'client-wren',
      clientName: 'Wren',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
      ],
      closingLine:
        '"I enjoy listening." It\'s a small sentence, but it\'s my own. I want to show my mother one book tonight.',
      closingLine_ja:
        '「わたしは、聴くのが楽しい。」短い文だけど、わたし自身の言葉です。今夜、母に本を一冊見せたいです。',
      turns: [
        {
          id: 'c2-l8-ses-01',
          clientLine:
            'I sang at the spring festival. Everyone was so happy. I smiled, and then I flew home and hid under my blanket.',
          clientLine_ja:
            '春のお祭りで歌いました。みんな、とてもよろこんでくれて。わたしは笑って、それから家に飛んで帰って、毛布の下にかくれました。',
          choices: [
            {
              id: 'c2-l8-ses-01-a',
              text: "You smiled on stage, but you didn't feel happy inside.",
              quality: 'best',
              skills: ['active-listening', 'empathy'],
              antiPatterns: [],
              why_ja:
                '笑顔とその下の気持ち、両方を受けとめたね。これまでに学んだ「気持ちを返す」が生きているよ。',
              clientReaction: 'No. And nobody saw it. You saw it.',
              clientReaction_ja: 'はい。だれも気づきませんでした。あなたは、気づいてくれました。',
            },
            {
              id: 'c2-l8-ses-01-b',
              text: 'Thank you for telling me. Was it a big festival?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                'お礼を伝えたのは◎。でも質問がお祭りの大きさに向いて、毛布の下の気持ちが置き去りだよ。',
              clientReaction: 'Yes. Very big.',
              clientReaction_ja: 'はい、とても大きかったです。',
            },
            {
              id: 'c2-l8-ses-01-c',
              text: 'But everyone was happy, so you sang very well!',
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                'ほめ言葉でも、「みんな」と同じことを言っているよ。つらかった部分が見えなくなってしまう。',
              clientReaction: "That's what everyone says.",
              clientReaction_ja: 'みんな、そう言うんです。',
            },
          ],
        },
        {
          id: 'c2-l8-ses-02',
          clientLine:
            "When I sing, I only think about mistakes. I can do it, but it isn't fun. Is that bad?",
          clientLine_ja:
            '歌うとき、まちがいのことばかり考えてしまいます。できるけど、楽しくないんです。それって、悪いことですか？',
          choices: [
            {
              id: 'c2-l8-ses-02-a',
              text: 'It isn\'t bad. "I can" and "I enjoy" are different.',
              quality: 'best',
              skills: ['self-understanding'],
              antiPatterns: [],
              why_ja: '「できる」と「好き」を分けて伝えたね。自己理解でとても大切な見分け方だよ。',
              clientReaction: "They're different? …Nobody told me that.",
              clientReaction_ja: 'ちがうんですか？ …だれも教えてくれませんでした。',
            },
            {
              id: 'c2-l8-ses-02-b',
              text: "It isn't bad. Many singers are nervous on stage.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '安心させる言葉だね。でもレンさんが話しているのは、緊張よりも「楽しくない」ことだよ。',
              clientReaction: "I'm not nervous. I'm just… not there.",
              clientReaction_ja: '緊張じゃないんです。ただ…心がそこにないんです。',
            },
            {
              id: 'c2-l8-ses-02-c',
              text: 'Practice more, and think about happy things on stage.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '「歌い続ける」と決めつけたアドバイスになっているよ。続けたいかどうかを、まだ聴いていないね。',
              clientReaction: 'More practice. Okay. My teacher says that, too.',
              clientReaction_ja: 'もっと練習。はい。先生にもそう言われます。',
            },
          ],
        },
        {
          id: 'c2-l8-ses-03',
          clientLine: "Then what do I enjoy? I really don't know. I feel empty.",
          clientLine_ja:
            'じゃあ、わたしは何が楽しいんでしょう？ 本当にわからないんです。空っぽな感じです。',
          choices: [
            {
              id: 'c2-l8-ses-03-a',
              text: "Let's look together. What did you do alone as a child?",
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「いっしょに」と安心させて、だれにも見られていない時間のことを聞いたね。本当の「好き」が出やすいよ。',
              clientReaction: 'Alone? I got up before the sun, and I listened to the other birds.',
              clientReaction_ja:
                '一人で？ 日がのぼる前に起きて、ほかの鳥たちの声を聴いていました。',
            },
            {
              id: 'c2-l8-ses-03-b',
              text: "That sounds hard. It's okay to feel empty sometimes.",
              quality: 'good',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '気持ちに寄りそえたね。このあとに、さがすきっかけになる質問があると、もっといいよ。',
              clientReaction: 'Thank you. That helps a little.',
              clientReaction_ja: 'ありがとうございます。少し楽になります。',
            },
            {
              id: 'c2-l8-ses-03-c',
              text: 'You are a bird, so you enjoy flying, of course.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: '「鳥だから」という決めつけは、「歌うべき」と同じだよ。本人に聞いてみよう。',
              clientReaction: 'Everyone knows me better than I do…',
              clientReaction_ja: 'みんな、わたしよりわたしのことを知っているんですね…',
            },
          ],
        },
        {
          id: 'c2-l8-ses-04',
          clientLine:
            "I wrote their songs in small books. I have thirty books now. I didn't tell anyone. It isn't real music.",
          clientLine_ja:
            '鳥たちの歌を、小さな本に書いていました。今は三十冊あります。だれにも言っていません。本物の音楽じゃないですから。',
          choices: [
            {
              id: 'c2-l8-ses-04-a',
              text: 'Thirty books! What do you enjoy about writing them?',
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「本物じゃない」に流されず、三十冊も続いた理由を聞いたね。興味の中心に近づく質問だよ。',
              clientReaction:
                'The small things! The robin sings lower than his brother. I put every song in order.',
              clientReaction_ja:
                '小さなところです！ コマドリは、弟より低い声で歌うんです。どの歌も順番に並べて…',
            },
            {
              id: 'c2-l8-ses-04-b',
              text: 'Thirty books is wonderful! Can I see one?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['closed-question'],
              why_ja:
                '興味を持ってくれたと伝わるね。本人が感じている楽しさを聞くと、もっと深まるよ。',
              clientReaction: 'Oh! Maybe… next time.',
              clientReaction_ja: 'えっ！ じゃあ…次のときに。',
            },
            {
              id: 'c2-l8-ses-04-c',
              text: 'Good! Sing those songs at the next festival.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja: 'せっかく見つけた「自分だけの楽しみ」を、また舞台に戻してしまっているよ。',
              clientReaction: '…On stage. Yes. Of course.',
              clientReaction_ja: '…舞台で。はい。そうですよね。',
            },
          ],
        },
        {
          id: 'c2-l8-ses-05',
          clientLine: 'Nobody else can hear the difference. But I can hear it very easily.',
          clientLine_ja:
            'ほかの人には、そのちがいが聞こえないんです。でもわたしには、とても簡単に聞こえます。',
          choices: [
            {
              id: 'c2-l8-ses-05-a',
              text: 'You hear small differences, and you put them in order.',
              quality: 'best',
              skills: ['active-listening', 'self-understanding'],
              antiPatterns: [],
              why_ja: '話の中から強みを二つ、レンさんの言葉のまま返せたね。鏡になれているよ。',
              clientReaction: "That's me. That really sounds like me.",
              clientReaction_ja: 'わたしだ。本当に、わたしらしいです。',
            },
            {
              id: 'c2-l8-ses-05-b',
              text: "That's amazing. All birds sound the same to me!",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: ['talking-about-self'],
              why_ja:
                '素直なおどろきは伝わるよ。自分の話で終わらずに、レンさんの力を言葉にして返そう。',
              clientReaction: 'Really? All of them?',
              clientReaction_ja: '本当ですか？ 全部ですか？',
            },
            {
              id: 'c2-l8-ses-05-c',
              text: "That's Conventional! You are a C. Work in an office.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'ラベルをはって、箱に入れてしまったね。ぼくも、アヒルさんに教わったことなんだ。',
              clientReaction: 'A… C? Is that all?',
              clientReaction_ja: 'C…ですか？ それだけ？',
            },
          ],
        },
        {
          id: 'c2-l8-ses-06',
          clientLine: "But my mother loves my singing so much. I don't want to make her sad.",
          clientLine_ja: 'でも、母はわたしの歌が大好きなんです。悲しませたくありません。',
          choices: [
            {
              id: 'c2-l8-ses-06-a',
              text: 'You love your books, and you love your mother, too.',
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                'どちらかを選ばせずに、二つの「大切」を並べて返せたね。気持ちが整理されていくよ。',
              clientReaction: 'Yes. Both. Maybe I can start with one book.',
              clientReaction_ja: 'はい。両方です。まずは一冊からなら、できるかもしれません。',
            },
            {
              id: 'c2-l8-ses-06-b',
              text: 'I see. What does your mother know about your books?',
              quality: 'good',
              skills: ['open-question'],
              antiPatterns: [],
              why_ja:
                'これも開いた質問で◎。その前に、お母さんを思う気持ちを一言受けとめると、もっと話しやすいよ。',
              clientReaction: 'Nothing. I hid them under the bed.',
              clientReaction_ja: '何も知りません。ベッドの下にかくしていました。',
            },
            {
              id: 'c2-l8-ses-06-c',
              text: "It's your life, not hers. Don't listen to your mother.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '強い味方に聞こえても、大切な人を否定してしまっているよ。決めるのはレンさんだよ。',
              clientReaction: 'But she is my mother…',
              clientReaction_ja: 'でも、母なんです…',
            },
          ],
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c2-l8',
      items: [
        {
          id: 'c2-l8-sg-01',
          mode: 'order',
          ja: 'レンは、ほかの鳥の声を聴くのが楽しいです。',
          grammarTag: 'good-at-ing',
          vocabIds: ['v-enjoy', 'v-listen'],
          answer: 'Wren enjoys listening to other birds.',
        },
        {
          id: 'c2-l8-sg-02',
          mode: 'gap',
          ja: '子どものころ、彼女は鳥たちの歌を本に書きました。',
          grammarTag: 'past-simple',
          vocabIds: ['v-as-a-child', 'v-song'],
          before: 'As a child she ',
          after: ' their songs in a book.',
          answer: 'wrote',
          options: ['wrote', 'write', 'writing'],
        },
        {
          id: 'c2-l8-sg-03',
          mode: 'order',
          ja: '彼女はとても小さいころ、もう歌えました。',
          grammarTag: 'can-could-ability',
          vocabIds: ['v-sing'],
          answer: 'She could sing when she was very little.',
          acceptAlso: ['When she was very little she could sing.'],
        },
        {
          id: 'c2-l8-sg-04',
          mode: 'gap',
          ja: '彼女にとって、聴くことは歌うことより楽しいです。',
          grammarTag: 'comparative-superlative',
          vocabIds: ['v-listen', 'v-sing'],
          before: 'For her, listening is ',
          after: ' fun than singing.',
          answer: 'more',
          options: ['more', 'most', 'much'],
        },
        {
          id: 'c2-l8-sg-05',
          mode: 'fix',
          ja: '彼女は小さなちがいを見つけるのが得意です。',
          grammarTag: 'good-at-ing',
          vocabIds: ['v-good-at', 'v-difference'],
          sentence: 'She is good at find small differences.',
          errorIndex: 4,
          correction: 'finding',
          fixOptions: ['finding', 'finds', 'found'],
        },
        {
          id: 'c2-l8-sg-06',
          mode: 'fix',
          ja: '彼女はお祭りを楽しめませんでした。',
          grammarTag: 'past-simple',
          vocabIds: ['v-enjoy', 'v-festival'],
          sentence: "She didn't enjoyed the festival.",
          errorIndex: 2,
          correction: 'enjoy',
          fixOptions: ['enjoy', 'enjoys', 'enjoying'],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: "That night there is a small light in Wren's window. She is reading one of her books to her mother.",
      ja: 'その夜、レンの窓に小さな明かり。お母さんに、自分の本を一冊読んであげている。',
    },
    {
      who: 'rowan',
      en: "You didn't give her an answer. You gave her a mirror. That is much harder.",
      ja: 'あなたは答えをあげなかった。鏡をあげたのね。そっちのほうが、ずっと難しいのよ。',
    },
    {
      who: 'rowan',
      en: 'This leaf was a shoot. Now it is a bud. Congratulations, Junior Consultant.',
      ja: 'この葉っぱは、芽だったわね。今はもう、つぼみよ。おめでとう、ジュニアコンサルタント。',
    },
    {
      who: 'companion',
      en: "{{player}}! I didn't say one letter all day! Not even S!",
      ja: '{{player}}！ ぼく、今日は一文字も言わなかったよ！ S だって言わなかった！',
    },
  ],
}
