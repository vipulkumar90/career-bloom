import type { LessonContent } from '../types'

export const c4l8: LessonContent = {
  id: 'c4-l8',
  titleEn: 'Session Day',
  titleJa: 'セッションデー（第4章フィナーレ）',
  topicJa: '第4章の総まとめ',
  bubbleJa: 'セッションデーだよ。葉っぱはオレンジ。でも、今日は隠れないよ。',
  games: ['leaf-match', 'say-it', 'session-choices', 'sentence-garden'],
  intro: [
    {
      who: 'narrator',
      en: 'Session Day. A round robot with three wheels comes up the path. His basket lid opens and closes, opens and closes.',
      ja: 'セッションデー。車輪が三つの丸いロボットが、道をのぼってくる。かごのふたが、ぱかぱか開いたり閉じたりしている。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: "Delivery! I mean… hello. I'm Kibi. I don't have a parcel today. It feels strange.",
      ja: 'お届けものです！ じゃなくて…こんにちは。キビです。今日は荷物がないんです。なんだか変な感じです。',
    },
    {
      who: 'player',
      en: "Welcome, Kibi. I'm {{player}}, and this is my partner, {{companion}}.",
      ja: 'ようこそ、キビさん。{{player}}です。こちらは相棒の{{companion}}です。',
    },
    {
      who: 'companion',
      en: "Hello, Kibi. I'm an AI. I'll listen and take notes. Is that okay with you?",
      ja: 'こんにちは、キビさん。ぼくはAIなんだ。話を聴いて、メモを取るね。それでもいい？',
    },
    {
      who: 'narrator',
      en: 'The basket lid stops moving.',
      ja: 'かごのふたが、ぴたりと止まる。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: "The new AI plans all our routes now. It has never asked me anything. Yes. It's okay with me.",
      ja: '今は、新しいAIがぼくたちのルートを全部決めています。何かを聞いてくれたことは、一度もありません。…はい。いいですよ。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: 'I was built for one road. Lamp Road, from the big tree to the lake. Eighty-two doors.',
      ja: 'ぼくは、一本の道のために作られました。大きな木から湖までの、ランプロードです。ドアは八十二枚あります。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: 'And next month, that will change.',
      ja: 'それが、来月変わるんです。',
    },
    {
      who: 'narrator',
      en: 'Aunt Rowan is hiding behind a fern. Everyone can see her antlers.',
      ja: 'ローワンおばさんが、シダのかげに隠れている。角はみんなに見えている。',
    },
    {
      who: 'player',
      en: "Let's sit down, Kibi. We have the whole morning.",
      ja: '座りましょうか、キビさん。午前中、たっぷり時間がありますよ。',
    },
  ],
  vocab: [
    {
      id: 'v-transferable-skill',
      en: 'transferable skill',
      ja: 'ほかの仕事でも生かせるスキル',
    },
    {
      id: 'v-route',
      en: 'route',
      ja: 'ルート・道順',
    },
    {
      id: 'v-parcel',
      en: 'parcel',
      ja: '小包・荷物',
    },
    {
      id: 'v-logistics',
      en: 'logistics',
      ja: '物流',
    },
    {
      id: 'v-drone',
      en: 'drone',
      ja: 'ドローン',
    },
    {
      id: 'v-fragile',
      en: 'fragile',
      ja: 'こわれやすい',
    },
    {
      id: 'v-on-time',
      en: 'on time',
      ja: '時間どおりに',
    },
    {
      id: 'v-familiar',
      en: 'familiar',
      ja: 'なじみのある',
    },
    {
      id: 'v-navigate',
      en: 'navigate',
      ja: '道を見つけて進む',
    },
    {
      id: 'v-research',
      en: 'research',
      ja: '調査（する）',
    },
    {
      id: 'v-greet',
      en: 'greet',
      ja: 'あいさつして迎える',
    },
    {
      id: 'v-senior',
      en: 'senior',
      ja: '上級の・シニアの',
    },
    {
      id: 'v-branch',
      en: 'branch',
      ja: '枝・支店',
    },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c4-l8',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        {
          id: 'c4-l8-leaf-01',
          vocabId: 'v-route',
          en: 'route',
          ja: 'ルート・道順',
        },
        {
          id: 'c4-l8-leaf-02',
          vocabId: 'v-parcel',
          en: 'parcel',
          ja: '小包・荷物',
        },
        {
          id: 'c4-l8-leaf-03',
          vocabId: 'v-fragile',
          en: 'fragile',
          ja: 'こわれやすい',
        },
        {
          id: 'c4-l8-leaf-04',
          vocabId: 'v-replace',
          en: 'replace',
          ja: '取って代わる・置きかえる',
        },
        {
          id: 'c4-l8-leaf-05',
          vocabId: 'v-training',
          en: 'training',
          ja: '研修・訓練',
        },
        {
          id: 'c4-l8-leaf-06',
          vocabId: 'v-job-shadowing',
          en: 'job shadowing',
          ja: 'ジョブシャドウイング（仕事の見学）',
        },
        {
          id: 'c4-l8-leaf-07',
          vocabId: 'v-customer',
          en: 'customer',
          ja: 'お客さん',
        },
        {
          id: 'c4-l8-leaf-08',
          vocabId: 'v-strength',
          en: 'strength',
          ja: '強み',
        },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c4-l8',
      items: [
        {
          id: 'c4-l8-say-01',
          text: 'What will change, and what will stay the same?',
          ja: '何が変わって、何が変わらないのでしょうか？',
          contextJa: '仕事の変化をいっしょに整理するとき',
          vocabIds: ['v-change'],
          tipJa: 'change と same を強く。same は「セイム」と「エイ」をしっかり出してね。',
        },
        {
          id: 'c4-l8-say-02',
          text: 'Which tasks will be done by machines?',
          ja: '機械がするようになるのは、どの作業ですか？',
          contextJa: '作業を一つずつ見ていくとき',
          vocabIds: ['v-task'],
          tipJa: 'machines は後ろの CHINES を強く「マシーンズ」。done は「ダン」と短めに。',
        },
        {
          id: 'c4-l8-say-03',
          text: "Let's make a list of your strengths.",
          ja: 'あなたの強みをリストにしましょう。',
          contextJa: '力を目に見える形にするとき',
          vocabIds: [],
          tipJa:
            'list of は「リスタヴ」とつなげて。strengths は母音が一つだけ。「ス・ト」と区切らないでね。',
        },
        {
          id: 'c4-l8-say-04',
          text: 'These skills are useful in many other jobs.',
          ja: 'こうしたスキルは、ほかの多くの仕事でも役に立ちます。',
          contextJa: 'ほかでも生かせる力を伝えるとき',
          vocabIds: ['v-transferable-skill'],
          tipJa: 'useful は US を強く「ユースフル」。skills are は「スキルザー」とつながるよ。',
        },
        {
          id: 'c4-l8-say-05',
          text: 'Have you tried asking the team about it?',
          ja: 'そのことを、チームに聞いてみましたか？',
          contextJa: '次の小さな行動につなげるとき',
          vocabIds: ['v-try'],
          tipJa: 'asking の a は口を大きく開けて。about it は「アバウリッ」に近くなるよ。',
        },
        {
          id: 'c4-l8-say-06',
          text: "You don't need to do everything today.",
          ja: '今日、全部やる必要はありませんよ。',
          contextJa: 'セッションの終わりに声をかけるとき',
          vocabIds: [],
          tipJa: "don't need to は「ドウンニートゥ」。everything は最初の E を強く。",
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c4-l8',
      clientId: 'client-kibi',
      clientName: 'Kibi',
      scoredSkills: [
        'rapport',
        'active-listening',
        'open-question',
        'empathy',
        'self-understanding',
        'life-roles',
        'work-understanding',
      ],
      closingLine:
        'I was built for one road. But I learned a lot on it, and all of that is coming with me.',
      closingLine_ja:
        'ぼくは一本の道のために作られました。でも、その道でたくさんのことを学びました。それは全部、いっしょに持っていきます。',
      turns: [
        {
          id: 'c4-l8-ses-01',
          clientLine: "I know every door on Lamp Road. And next month, it won't be my road.",
          clientLine_ja:
            'ランプロードのドアは、全部知っています。それなのに来月からは、ぼくの道じゃなくなるんです。',
          vocabIds: [],
          choices: [
            {
              id: 'c4-l8-ses-01-a',
              text: "You love that road, and you're sad to lose it.",
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '「ドアを全部知っている」という言葉から、道への愛着と、失うさびしさの両方を受けとめたね。',
              clientReaction: 'Yes. The blue door has a bell with a funny sound. I will miss it.',
              clientReaction_ja:
                'はい。青いドアのベルは、おかしな音がするんです。聞けなくなるのはさびしいです。',
            },
            {
              id: 'c4-l8-ses-01-b',
              text: 'Eighty-two doors! You have a wonderful memory, Kibi.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '本当にすごいところに気づいてほめたね。その前に、「ぼくの道じゃなくなる」さびしさを受けとめよう。',
              clientReaction: 'Thank you. I say good morning to each door.',
              clientReaction_ja: 'ありがとうございます。どのドアにも「おはよう」と言うんです。',
            },
            {
              id: 'c4-l8-ses-01-c',
              text: "It's only a road. There are many roads on this island.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'なぐさめたつもりでも、大切なものを小さく扱ってしまったね。キビさんにとっては、特別な道だよ。',
              clientReaction: 'Yes. That is what the screen said, too.',
              clientReaction_ja: 'はい。画面にも、そう書いてありました。',
            },
          ],
        },
        {
          id: 'c4-l8-ses-02',
          clientLine:
            'The message came on a screen. "All routes will be changed." My wheels felt cold.',
          clientLine_ja:
            '知らせは画面に出ました。「すべてのルートが変更されます」。車輪がひやっとしました。',
          vocabIds: ['v-route'],
          choices: [
            {
              id: 'c4-l8-ses-02-a',
              text: "What do you know about the change, and what isn't clear yet?",
              quality: 'best',
              skills: ['work-understanding', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「わかっていること」と「まだわからないこと」を分ける質問だね。大きな不安が、調べられる形になるよ。',
              clientReaction: "I know the date. I don't know the rest. I was afraid to read more.",
              clientReaction_ja: '日にちは知っています。ほかはわかりません。続きを読むのが怖くて。',
            },
            {
              id: 'c4-l8-ses-02-b',
              text: 'That was a cold way to hear about it. I understand your worry.',
              quality: 'good',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '知らされ方のつらさによく気づいたね。次に「何が変わるのか」をいっしょに見ると、不安の形がはっきりするよ。',
              clientReaction: 'Cold, yes. I went home and closed my lid.',
              clientReaction_ja: 'はい、冷たかったです。家に帰って、ふたを閉めました。',
            },
            {
              id: 'c4-l8-ses-02-c',
              text: "Don't worry. The system is smart, and it will plan good routes.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '仕組みが正しいかどうかよりも、今はキビさんの「ひやっとした」気持ちが先だよ。',
              clientReaction: 'It is smart. But it has no wheels.',
              clientReaction_ja: '賢いです。でも、車輪がないんです。',
            },
          ],
        },
        {
          id: 'c4-l8-ses-03',
          clientLine:
            "I read the message again with your partner. Small parcels will be carried by drones. Heavy and fragile ones… it doesn't say.",
          clientLine_ja:
            'お知らせを、相棒さんともう一度読みました。小さな荷物はドローンが運ぶそうです。重いものと、こわれやすいものは…書いてありません。',
          vocabIds: ['v-parcel', 'v-fragile', 'v-drone'],
          choices: [
            {
              id: 'c4-l8-ses-03-a',
              text: 'So a part of the plan is still open. Who knows more about it?',
              quality: 'best',
              skills: ['work-understanding'],
              antiPatterns: [],
              why_ja:
                '「書いていない」を悪い知らせと決めつけず、調べることに変えたね。だれに聞けばいいかも、本人から出てくるよ。',
              clientReaction:
                'The route team! Their office is behind the big tree. I bring them tea every day.',
              clientReaction_ja:
                'ルート担当のチームです！ 大きな木の裏にオフィスがあります。毎日、お茶を届けているんです。',
            },
            {
              id: 'c4-l8-ses-03-b',
              text: 'Then the heavy and fragile parcels will probably be your job.',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: [],
              why_ja:
                '前向きな予想だね。でも、確かめる前の予想は予想のまま。「だれに聞けるか」まで進めると安心だよ。',
              clientReaction: 'Probably… I want to be sure. I can ask the route team.',
              clientReaction_ja: 'たぶん…ちゃんと確かめたいです。ルート担当のチームに聞けます。',
            },
            {
              id: 'c4-l8-ses-03-c',
              text: "Won't the drones carry those too in a few years?",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '根拠のない暗い予想は、相手の力をうばってしまうよ。わからないことは、いっしょに調べよう。',
              clientReaction: 'Oh. Then why am I here?',
              clientReaction_ja: 'そうですか。じゃあ、ぼくはどうしてここに来たんでしょう。',
            },
          ],
        },
        {
          id: 'c4-l8-ses-04',
          clientLine: "But I only know one road. Left, right, up the hill. That isn't a skill.",
          clientLine_ja:
            'でも、ぼくは一本の道しか知りません。左、右、坂をのぼる。そんなの、スキルじゃないです。',
          vocabIds: ['v-skill'],
          choices: [
            {
              id: 'c4-l8-ses-04-a',
              text: 'Can you tell me about a difficult day on that road?',
              quality: 'best',
              skills: ['open-question', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「スキルがある・ない」で言い合わず、具体的な出来事を聴きにいったね。強みは、大変だった日の話に隠れているよ。',
              clientReaction: 'A difficult day… Oh! The day of the big rain.',
              clientReaction_ja: '大変だった日…。あ！ 大雨の日です。',
            },
            {
              id: 'c4-l8-ses-04-b',
              text: "I don't agree! I'm sure that you have a lot of skills.",
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '信じる気持ちはうれしいもの。でも、本人が納得するには、実際の出来事から見つけるのがいちばんだよ。',
              clientReaction: 'A lot? I can only think of one rainy day.',
              clientReaction_ja: 'たくさん？ 思いつくのは、雨の日のことくらいです。',
            },
            {
              id: 'c4-l8-ses-04-c',
              text: 'Then you need to learn some new skills before next month.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '「スキルがない」という思いこみに、うなずいてしまったね。まずは、今ある力をいっしょに見つけよう。',
              clientReaction: 'Before next month? My battery is getting low.',
              clientReaction_ja: '来月までにですか？ 電池が減ってきました。',
            },
          ],
        },
        {
          id: 'c4-l8-ses-05',
          clientLine:
            'The bridge was closed that day. I found another way, and the eggs arrived safely. I also waited for Mr. Mole. He walks slowly to the door.',
          clientLine_ja:
            'あの日は橋が通れませんでした。別の道を見つけて、卵を無事に届けたんです。モールさんのことも待ちました。玄関まで、ゆっくり歩いてくる方なので。',
          vocabIds: ['v-customer'],
          choices: [
            {
              id: 'c4-l8-ses-05-a',
              text: 'You found a route, protected the eggs, and knew your customer. Those are three skills.',
              quality: 'best',
              skills: ['work-understanding', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '一つの思い出から、別の仕事でも生かせる力を三つ取り出して見せたね。これが「持ち運べるスキル」だよ。',
              clientReaction: 'Three? I thought that was just a Tuesday.',
              clientReaction_ja: '三つも？ ただの火曜日だと思っていました。',
            },
            {
              id: 'c4-l8-ses-05-b',
              text: 'So the bridge was closed, but you still finished every delivery that day.',
              quality: 'good',
              skills: ['active-listening'],
              antiPatterns: [],
              why_ja:
                '出来事をきちんと聴きとれたね。もう一歩、「どんな力を使ったか」を言葉にすると、次の仕事へ持っていけるよ。',
              clientReaction: 'Yes. Every one. It was very dark, and I was very wet.',
              clientReaction_ja: 'はい、全部です。真っ暗で、びしょぬれでした。',
            },
            {
              id: 'c4-l8-ses-05-c',
              text: "That's kind, but you lost time. The new system won't wait like that.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja: '効率だけで見ると、キビさんのいちばんいいところを欠点にしてしまうよ。',
              clientReaction: 'Mr. Mole always says thank you. That takes time, too.',
              clientReaction_ja:
                'モールさんは、必ず「ありがとう」と言ってくれます。それも時間がかかるんです。',
            },
          ],
        },
        {
          id: 'c4-l8-ses-06',
          clientLine:
            'There is one more thing. After work, I play the drum with the children by the lake. Will I still have time?',
          clientLine_ja:
            'もう一つあるんです。仕事のあと、湖のそばで子どもたちと太鼓をたたいています。その時間は、まだ取れるでしょうか？',
          vocabIds: [],
          choices: [
            {
              id: 'c4-l8-ses-06-a',
              text: "So work isn't your only role. What does that time give you?",
              quality: 'best',
              skills: ['life-roles', 'open-question'],
              antiPatterns: [],
              why_ja:
                '「働く人」以外の役割にも目を向けたね。仕事の条件を考えるとき、守りたい時間はとても大事な手がかりだよ。',
              clientReaction: 'It fills my battery. Not the real one. The other one.',
              clientReaction_ja: '電池が満タンになるんです。本物じゃなくて、もう一つのほうの。',
            },
            {
              id: 'c4-l8-ses-06-b',
              text: 'That sounds fun! What songs do you play with the children?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '楽しい話を広げられたね。ただ、キビさんの心配は「時間が取れるか」。そこにも耳をかたむけよう。',
              clientReaction: 'Only one song. But we play it very loudly.',
              clientReaction_ja: '一曲だけです。でも、すごく大きな音でたたきます。',
            },
            {
              id: 'c4-l8-ses-06-c',
              text: 'Work comes first now. Can you play on weekends?',
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '何を優先するかは、本人が決めることだよ。仕事以外の役割が、その人を支えていることも多いんだ。',
              clientReaction: 'On weekends the children go to the sea.',
              clientReaction_ja: '週末は、子どもたちは海に行ってしまうんです。',
            },
          ],
        },
        {
          id: 'c4-l8-ses-07',
          clientLine:
            'That time is important to me. So I have two questions for the route team. What will I carry? And what time will I finish?',
          clientLine_ja:
            'あの時間は、ぼくにとって大切なんです。だから、ルート担当のチームに聞きたいことが二つあります。ぼくは何を運ぶのか。それと、何時に終わるのか。',
          vocabIds: ['v-condition'],
          choices: [
            {
              id: 'c4-l8-ses-07-a',
              text: 'Those are clear questions. When are you going to ask them?',
              quality: 'best',
              skills: ['work-understanding', 'rapport'],
              antiPatterns: [],
              why_ja:
                '仕事の内容と条件、両方を聞けるようになったね。「いつ聞くか」まで決めると、小さな一歩が本物になるよ。',
              clientReaction:
                "Today, at three. I'll bring the tea, and this time I'll stay for the answer.",
              clientReaction_ja: '今日の三時です。お茶を届けて、今日は、答えを聞くまで帰りません。',
            },
            {
              id: 'c4-l8-ses-07-b',
              text: 'Great questions! Can I write to the team for you?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '力になりたい気持ちがすてきだね。でも、ここまで来たキビさんなら、自分で聞けるはず。',
              clientReaction: 'Thank you. But I think I want to ask them myself.',
              clientReaction_ja: 'ありがとうございます。でも、自分で聞いてみたいです。',
            },
            {
              id: 'c4-l8-ses-07-c',
              text: "Don't ask too much. They might think you're difficult.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '働く条件を確かめるのは、わがままではなくて大切なことだよ。せっかくの勇気を止めないようにしよう。',
              clientReaction: "Oh… Maybe I'll just leave the tea.",
              clientReaction_ja: 'あ…じゃあ、お茶だけ置いてきます。',
            },
          ],
        },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c4-l8',
      items: [
        {
          id: 'c4-l8-sg-01',
          mode: 'order',
          ja: '小さな荷物は、ドローンによって運ばれるでしょう。',
          grammarTag: 'passive',
          vocabIds: ['v-parcel', 'v-drone', 'v-carry'],
          answer: 'Small parcels will be carried by drones.',
        },
        {
          id: 'c4-l8-sg-02',
          mode: 'gap',
          ja: 'キビは、チームに二つ質問する必要があります。',
          grammarTag: 'need-to',
          vocabIds: ['v-question'],
          before: 'Kibi needs ',
          after: ' the team two questions.',
          answer: 'to ask',
          options: ['to ask', 'ask', 'asking'],
        },
        {
          id: 'c4-l8-sg-03',
          mode: 'gap',
          ja: '彼のルートは、来月変わるかもしれません。',
          grammarTag: 'modal-prediction',
          vocabIds: ['v-route', 'v-change'],
          before: 'His route might ',
          after: ' next month.',
          answer: 'change',
          options: ['change', 'changes', 'changing'],
        },
        {
          id: 'c4-l8-sg-04',
          mode: 'fix',
          ja: '大雨の日、卵はキビによって守られました。',
          grammarTag: 'passive',
          vocabIds: ['v-protect'],
          sentence: 'The eggs were protect by Kibi on a rainy day.',
          errorIndex: 3,
          correction: 'protected',
          fixOptions: ['protected', 'protects', 'protecting'],
        },
        {
          id: 'c4-l8-sg-05',
          mode: 'order',
          ja: 'ルート担当のチームに聞いてみましたか？',
          grammarTag: 'present-perfect',
          vocabIds: ['v-try', 'v-route'],
          answer: 'Have you tried asking the route team?',
        },
        {
          id: 'c4-l8-sg-06',
          mode: 'order',
          ja: 'ルートは毎日変わるでしょう。',
          grammarTag: 'modal-prediction',
          vocabIds: ['v-route'],
          answer: 'The routes will be different every day.',
          acceptAlso: ['Every day the routes will be different.'],
        },
        {
          id: 'c4-l8-sg-07',
          mode: 'fix',
          ja: 'キビは十年間、この道で働いてきました。',
          grammarTag: 'present-perfect',
          vocabIds: ['v-work'],
          sentence: 'Kibi have worked on this road for ten years.',
          errorIndex: 1,
          correction: 'has',
          fixOptions: ['has', 'having', 'is'],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'rowan',
      en: 'You didn\'t say, "Don\'t worry." You looked at the change with him. This branch badge is for you, Senior Consultant.',
      ja: '「心配しないで」とは言わなかったわね。変化を、いっしょに見つめてあげた。この枝のバッジはあなたのものよ、シニアコンサルタント。',
    },
    {
      who: 'companion',
      en: 'Kibi asked me at the door, "Will AI take my job?" I said, "I don\'t know. Let\'s look at it together."',
      ja: '帰りぎわに、キビさんに聞かれたんだ。「AIはぼくの仕事を取っちゃう？」って。だから言ったの。「わからない。でも、いっしょに見てみよう」って。',
    },
    {
      who: 'player',
      en: "That's a real answer, partner.",
      ja: 'ちゃんとした答えだね、相棒。',
    },
    {
      who: 'companion',
      en: "My leaf feels warm. Is it gold? Don't tell me. I think I know.",
      ja: '葉っぱがあったかい。もしかして、金色？ 言わないで。たぶん、わかってるから。',
    },
  ],
}
