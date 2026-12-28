import type { LessonContent } from '../types'

export const c5l4: LessonContent = {
  id: 'c5-l4',
  titleEn: 'Two Paths',
  titleJa: '二つの道',
  topicJa: 'メリットとデメリットを比べる',
  bubbleJa: 'ブランブルさん、すごく長いリストを書いてきたよ。',
  games: ['say-it', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Bramble unrolls a paper on the office floor. It goes across the room, over Tansy, and out of the door.',
      ja: 'ブランブルが床に紙を広げる。紙は部屋を横切り、タンジーの上を通って、ドアの外まで続いている。',
    },
    {
      who: 'client',
      name: 'Bramble',
      en: "Pros and cons! I didn't sleep, but I finished it.",
      ja: '長所と短所のリストです！ 寝ていませんが、完成しました。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'I can count them! Mail team, fifteen pros. Drone project… fifteen pros.',
      ja: '数えます！ 郵便チーム、長所が十五。ドローンのプロジェクト…長所が十五。',
    },
    {
      who: 'client',
      name: 'Bramble',
      en: 'I know. I counted them nine times.',
      ja: '知ってます。ぼくは九回数えました。',
    },
    {
      who: 'companion',
      en: 'Number eleven says "free umbrella". Number twelve says "nice umbrella".',
      ja: '十一番は「かさがもらえる」。十二番は「いいかさ」って書いてあるよ。',
    },
    { who: 'client', name: 'Bramble', en: 'I needed fifteen.', ja: '十五個にしたくて。' },
    {
      who: 'player',
      en: 'This is careful work, Bramble. Can we try one more thing with it?',
      ja: 'とてもていねいなリストですね、ブランブルさん。これを使って、もう一つやってみてもいいですか？',
    },
    {
      who: 'narrator',
      en: '{{player}} takes the basket of stones and puts it next to the paper.',
      ja: '{{player}}は石のかごを持ってきて、紙の横に置く。',
    },
    {
      who: 'player',
      en: "A list counts things. It doesn't weigh them. Put a stone on the lines which are heavy for you.",
      ja: 'リストは数を数えるけれど、重さは量ってくれません。自分にとって重い行に、石を置いてみてください。',
    },
    {
      who: 'client',
      name: 'Bramble',
      en: 'Heavy lines… Nobody has asked me that.',
      ja: '重い行…。そんなこと、聞かれたことがありません。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'Does he put one on the umbrella?',
      ja: 'かさにも置くんですか？',
    },
    {
      who: 'companion',
      en: "Shh. It's his umbrella.",
      ja: 'しーっ。ブランブルさんのかさなんだから。',
    },
  ],
  vocab: [
    { id: 'v-pros-and-cons', en: 'pros and cons', ja: '長所と短所・メリットとデメリット' },
    { id: 'v-advantage', en: 'advantage', ja: '利点・有利な点' },
    { id: 'v-disadvantage', en: 'disadvantage', ja: '不利な点' },
    { id: 'v-option', en: 'option', ja: '選択肢' },
    { id: 'v-path', en: 'path', ja: '道' },
    { id: 'v-list', en: 'list', ja: 'リスト・一覧' },
    { id: 'v-weigh', en: 'weigh', ja: '重さを量る・比べて考える' },
    { id: 'v-heavy', en: 'heavy', ja: '重い' },
    { id: 'v-light', en: 'light', ja: '軽い' },
    { id: 'v-lose', en: 'lose', ja: '失う' },
  ],
  rounds: [
    {
      gameId: 'say-it',
      lessonId: 'c5-l4',
      items: [
        {
          id: 'c5-l4-say-01',
          text: "Let's write down the pros and cons of each option.",
          ja: 'それぞれの選択肢の長所と短所を書き出しましょう。',
          contextJa: '二つの道を比べはじめるとき',
          tipJa: 'pros and cons は「プロウズンコンズ」のように、and を軽くつなげるよ。',
          vocabIds: ['v-pros-and-cons', 'v-option'],
        },
        {
          id: 'c5-l4-say-02',
          text: 'What is the biggest advantage of this job for you?',
          ja: 'あなたにとって、この仕事のいちばんの利点は何ですか？',
          contextJa: 'メリットをたずねるとき',
          tipJa: 'advantage は「ヴァ」を強く。v は下くちびるに上の歯を軽くあててね。',
          vocabIds: ['v-advantage', 'v-job'],
        },
        {
          id: 'c5-l4-say-03',
          text: 'The salary is higher, but the office is farther from home.',
          ja: '給料は高くなりますが、職場は家から遠くなります。',
          contextJa: '長所と短所をならべて言うとき',
          tipJa: 'salary は「サ」を強く。but の前でひと息おくと、くらべていることが伝わるよ。',
          vocabIds: ['v-salary', 'v-office'],
        },
        {
          id: 'c5-l4-say-04',
          text: 'Which line on your list feels heavy to you?',
          ja: 'リストの中で、重く感じるのはどの行ですか？',
          contextJa: '大切なことをしぼってもらうとき',
          tipJa:
            'list の l は舌先を上の歯ぐきに。feels heavy をゆっくり言うと、やさしく聞こえるよ。',
          vocabIds: ['v-list', 'v-heavy'],
        },
        {
          id: 'c5-l4-say-05',
          text: 'I decided to look at both paths before I choose.',
          ja: '選ぶ前に、両方の道を見ることにしました。',
          contextJa: 'あせらず比べたいとき',
          tipJa:
            'both の th は、舌先を歯に軽くあてて、息だけで出すよ。「ボス」にならないようにね。',
          vocabIds: ['v-decide', 'v-both', 'v-path'],
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c5-l4',
      items: [
        {
          id: 'c5-l4-sg-01',
          mode: 'order',
          ja: 'あなたには、どちらの選択肢のほうがいいですか？',
          grammarTag: 'comparative-superlative',
          answer: 'Which option is better for you?',
          acceptAlso: ['For you which option is better?'],
          vocabIds: ['v-option'],
        },
        {
          id: 'c5-l4-sg-02',
          mode: 'gap',
          ja: 'この道は、もう一つの道より長いです。',
          grammarTag: 'comparative-superlative',
          before: 'This path is ',
          after: ' than the other one.',
          answer: 'longer',
          options: ['longer', 'long', 'longest'],
          vocabIds: ['v-path'],
        },
        {
          id: 'c5-l4-sg-03',
          mode: 'gap',
          ja: '利点とは、自分の助けになるもののことです。',
          grammarTag: 'relative-clause',
          before: 'An advantage is something ',
          after: ' helps you.',
          answer: 'which',
          options: ['which', 'who', 'what'],
          vocabIds: ['v-advantage'],
        },
        {
          id: 'c5-l4-sg-04',
          mode: 'fix',
          ja: '新しい仕事は、前の仕事より難しいです。',
          grammarTag: 'comparative-superlative',
          sentence: 'The new job is most difficult than the old one.',
          errorIndex: 4,
          correction: 'more',
          fixOptions: ['more', 'much', 'very'],
          vocabIds: ['v-job', 'v-difficult'],
        },
        {
          id: 'c5-l4-sg-05',
          mode: 'order',
          ja: '長所と短所のリストを書くことに決めました。',
          grammarTag: 'verb-to-infinitive',
          answer: 'I decided to write a list of pros and cons.',
          acceptAlso: ['I decided to write a list of cons and pros.'],
          vocabIds: ['v-decide', 'v-list', 'v-pros-and-cons'],
        },
        {
          id: 'c5-l4-sg-06',
          mode: 'fix',
          ja: '彼は両方の選択肢を比べたいと思っています。',
          grammarTag: 'verb-to-infinitive',
          sentence: 'He wants to comparing both options.',
          errorIndex: 3,
          correction: 'compare',
          fixOptions: ['compare', 'compares', 'compared'],
          vocabIds: ['v-both', 'v-option'],
        },
        {
          id: 'c5-l4-sg-07',
          mode: 'order',
          ja: 'これは、わたしにとっていちばん大切な行です。',
          grammarTag: 'relative-clause',
          answer: 'This is the line which matters most to me.',
          acceptAlso: [
            'This is the line which matters to me most.',
            'The line which matters most to me is this.',
            'The line which matters to me most is this.',
          ],
          vocabIds: ['v-matter'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c5-l4',
      clientId: 'client-bramble',
      clientName: 'Bramble',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'work-understanding',
        'self-understanding',
        'decision-support',
      ],
      closingLine:
        'I compared two jobs for two weeks. I forgot to ask what I wanted from them. Can I keep the stones?',
      closingLine_ja:
        '二週間、二つの仕事を比べてばかりいました。自分が仕事に何を求めているのか、聞くのを忘れていたんです。この石、もらってもいいですか？',
      turns: [
        {
          id: 'c5-l4-ses-01',
          clientLine: "Fifteen pros here, and fifteen pros there. It's a tie. I'm stuck.",
          clientLine_ja: 'こっちの長所が十五。あっちの長所も十五。引き分けです。動けません。',
          choices: [
            {
              id: 'c5-l4-ses-01-a',
              text: 'Which lines feel heavy to you, and which ones feel light?',
              quality: 'best',
              skills: ['open-question', 'decision-support'],
              antiPatterns: [],
              why_ja: '数から「重さ」へ、見方を変える質問だね。大切さは本人にしか量れないよ。',
              clientReaction: 'Heavy? "I see faces." That one is heavy. "Free umbrella" is… light.',
              clientReaction_ja:
                '重いのは…「顔が見える」。これは重いです。「かさがもらえる」は…軽いです。',
            },
            {
              id: 'c5-l4-ses-01-b',
              text: 'You worked really hard on this. Thirty pros is a lot!',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'がんばりをみとめるのは大切。そのうえで、リストの中の「大切」を見つける手伝いをしたいね。',
              clientReaction: 'Thank you. My paw hurts.',
              clientReaction_ja: 'ありがとうございます。手が痛いです。',
            },
            {
              id: 'c5-l4-ses-01-c',
              text: 'Then look at the salary. The higher one is the winner.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '引き分けを早く終わらせたくなるよね。でも、給料が決め手かどうかは本人が決めることだよ。',
              clientReaction: 'Oh. Is it that simple?',
              clientReaction_ja: 'あ…。そんなに簡単なことなんですか？',
            },
          ],
        },
        {
          id: 'c5-l4-ses-02',
          clientLine:
            "The drone project pays more. My mother says that's a big advantage, so I wrote it in big letters.",
          clientLine_ja:
            'ドローンのほうが給料は高いです。母が「大きな利点だ」と言うので、大きな字で書きました。',
          choices: [
            {
              id: 'c5-l4-ses-02-a',
              text: "That's your mother's opinion. How big is it for you?",
              quality: 'best',
              skills: ['open-question', 'decision-support'],
              antiPatterns: [],
              why_ja:
                'お母さんの声と、本人の声を分けられたね。決めるときには、これがとても大事だよ。',
              clientReaction:
                'For me? I wrote it small the first time. Then I made it bigger for her.',
              clientReaction_ja:
                'ぼくには？ 最初は小さく書いたんです。それから、母のために大きくしました。',
            },
            {
              id: 'c5-l4-ses-02-b',
              text: 'I see. How much more does the project pay every month?',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: ['closed-question'],
              why_ja:
                '仕事の条件を確かめるのは大切。でも今は、金額より「だれの意見か」が気になるところだね。',
              clientReaction: 'Enough for a new roof.',
              clientReaction_ja: '屋根を新しくできるくらいです。',
            },
            {
              id: 'c5-l4-ses-02-c',
              text: 'Your mother is right. Money is very important in life.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: 'お母さんに味方してしまうと、本人の考えを言う場所がなくなってしまうよ。',
              clientReaction: 'Yes. Everyone says so.',
              clientReaction_ja: 'はい。みんなそう言います。',
            },
          ],
        },
        {
          id: 'c5-l4-ses-03',
          clientLine:
            'Then I learned something yesterday. The team leader has to stay at the desk every morning.',
          clientLine_ja:
            'それから、昨日わかったんです。チームのリーダーは毎朝、机にいなくちゃいけません。',
          choices: [
            {
              id: 'c5-l4-ses-03-a',
              text: 'Every morning at the desk. You sound disappointed.',
              quality: 'best',
              skills: ['active-listening', 'empathy'],
              antiPatterns: [],
              why_ja:
                '事実をくり返してから、声ににじんだ気持ちを返したね。がっかりの中に、大切なものがかくれているよ。',
              clientReaction:
                "I am. Morning is when people open their doors in pajamas. It's the best part!",
              clientReaction_ja:
                'そうなんです。朝は、みんながパジャマでドアを開ける時間なんです。いちばんいいところなのに！',
            },
            {
              id: 'c5-l4-ses-03-b',
              text: 'What else does the team leader have to do on a normal day?',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: [],
              why_ja:
                '仕事の中身を調べる、いい質問。まず「がっかり」を受けとめてからだと、もっと話しやすいね。',
              clientReaction: 'Papers. Meetings. More papers.',
              clientReaction_ja: '書類。会議。また書類。',
            },
            {
              id: 'c5-l4-ses-03-c',
              text: "All leaders have to do that. It's a normal part of the job.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                'そのとおりでも、「がまんしなさい」と聞こえてしまうよ。気持ちを話した直後は、まず受けとめよう。',
              clientReaction: 'Right. I need to grow up.',
              clientReaction_ja: 'そうですよね。もっと大人にならないと。',
            },
          ],
        },
        {
          id: 'c5-l4-ses-04',
          clientLine: "And Circuit Grove is far away. I don't know one single door there.",
          clientLine_ja:
            'それに、サーキット・グローブは遠いです。知っているドアが一つもありません。',
          choices: [
            {
              id: 'c5-l4-ses-04-a',
              text: 'No doors that you know. How do you feel about that?',
              quality: 'best',
              skills: ['open-question', 'empathy'],
              antiPatterns: [],
              why_ja:
                '「さびしい」と決めつけずに、本人に気持ちを聞いたね。思っていたのとちがう答えが出てくることもあるよ。',
              clientReaction: 'Scared. And a little excited! All those roads, and no map yet.',
              clientReaction_ja:
                'こわいです。それと、ちょっとわくわくします！ あんなに道があって、まだ地図がないなんて。',
            },
            {
              id: 'c5-l4-ses-04-b',
              text: 'That sounds lonely. You know every house at home.',
              quality: 'good',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '気持ちに寄りそえているね。ただ「さびしい」と先に決めると、ほかの気持ちが出にくくなるよ。',
              clientReaction: 'A bit lonely, yes.',
              clientReaction_ja: '少しさびしいです、はい。',
            },
            {
              id: 'c5-l4-ses-04-c',
              text: "You learned one town, so you can learn another one. It's easy!",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                'はげましのつもりでも、不安を「簡単」で片づけてしまうと、本人は一人で不安をかかえることになるよ。',
              clientReaction: 'It took me a long time…',
              clientReaction_ja: '長い時間がかかったんですけど…。',
            },
          ],
        },
        {
          id: 'c5-l4-ses-05',
          clientLine:
            'Look, I put down three stones. Faces, roads, and new maps. None of them says "mail" or "drone".',
          clientLine_ja:
            '見てください、石を三つ置きました。「顔」「道」「新しい地図」。「郵便」とも「ドローン」とも書いてありません。',
          choices: [
            {
              id: 'c5-l4-ses-05-a',
              text: 'So these three are the things you want from any job.',
              quality: 'best',
              skills: ['self-understanding', 'decision-support'],
              antiPatterns: [],
              why_ja:
                '仕事の名前ではなく、仕事に求めるものが見えたね。それをことばにして返せたよ。',
              clientReaction: 'From any job… I never thought about it that way.',
              clientReaction_ja: 'どんな仕事にも…。そんなふうに考えたことはありませんでした。',
            },
            {
              id: 'c5-l4-ses-05-b',
              text: 'Good work, Bramble! Now your list is much shorter.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                'いっしょによろこべたね。「短くなった」だけでなく、三つが何を教えてくれるかまで話したいな。',
              clientReaction: 'Yes! It fits in my bag now.',
              clientReaction_ja: 'はい！ これならかばんに入ります。',
            },
            {
              id: 'c5-l4-ses-05-c',
              text: 'You see faces and roads at the mail team, so that job wins.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '計算は合っているように見えるけど、勝ち負けを決めるのは相談者さん。答えを取りあげないようにしよう。',
              clientReaction: 'It wins? But I have three stones, not two.',
              clientReaction_ja: '勝ち？ でも、石は三つあるんです。二つじゃなくて。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: 'The wind takes the long paper. Only three pieces stay on the ground, under three stones.',
      ja: '長い紙が風に飛ばされる。地面に残ったのは、三つの石の下の、三つの切れはしだけ。',
    },
    {
      who: 'client',
      name: 'Tansy',
      en: 'Fifteen and fifteen… and in the end it was three.',
      ja: '十五個と十五個…なのに、最後は三つだったんですね。',
    },
    {
      who: 'player',
      en: "Write that in a notebook. And please don't put it in a tree.",
      ja: 'それ、ノートに書いておいて。木の上には置かないでね。',
    },
  ],
}
