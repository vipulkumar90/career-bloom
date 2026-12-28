import type { LessonContent } from '../types'

export const c4l5: LessonContent = {
  id: 'c4-l5',
  titleEn: 'Green Jobs',
  titleJa: 'グリーンジョブ',
  topicJa: '環境を守る仕事',
  bubbleJa: '川のほうから、聞いたことのある声がするよ。…ばしゃーん！',
  games: ['leaf-match', 'say-it', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'A small boat works on the river below Circuit Grove. Its long, soft arm lifts an old net out of the water.',
      ja: 'サーキット・グローブの下を流れる川で、小さな船が働いている。長くてやわらかいアームが、古い網を水から引き上げる。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: '{{player}}! {{companion}}! Did you see that? It pulled out a whole net!',
      ja: '{{player}}さん！ {{companion}}！ 今の、見ましたか？ 網をまるごと引き上げたんですよ！',
    },
    {
      who: 'companion',
      en: "Ripple! You're wet again!",
      ja: 'リップルさん！ またぬれてる！',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: "I'm an otter. This is dry. Listen, the water is checked by sensors, and the waste is recycled in the Grove!",
      ja: 'カワウソですから。これでも乾いてるほうです。それで、水はセンサーで調べて、ごみはグローブでリサイクルされるんです！',
    },
    {
      who: 'companion',
      en: 'I read about this. It\'s called a "green job." But the boat is blue.',
      ja: '読んだことある。「グリーンジョブ」っていうんだよね。でも、この船は青いよ。',
    },
    {
      who: 'player',
      en: 'A green job helps to protect the environment, or to make it healthy again.',
      ja: 'グリーンジョブはね、環境を守ったり、元気な姿に戻したりする仕事のことだよ。',
    },
    {
      who: 'player',
      en: 'Some of them are new, like solar power. But a farmer or a builder can have a green job, too.',
      ja: '太陽光発電のような新しい仕事もある。でも、農家や大工さんの仕事も、グリーンジョブになるんだよ。',
    },
    {
      who: 'companion',
      en: 'And the workers? Is it good for them, too?',
      ja: '働く人は？ その人にとってもいい仕事なの？',
    },
    {
      who: 'player',
      en: 'It has to be. Safe work and fair pay are a part of the idea.',
      ja: 'そうじゃないとね。安全に働けて、きちんとお給料が出ることも、大事な条件なんだ。',
    },
    {
      who: 'narrator',
      en: 'Ripple watches the team on the boat. His tail stops moving.',
      ja: 'リップルは船のチームを見ている。しっぽの動きが止まる。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: "I've thought about that boat for three weeks. I've never thought about a job for three weeks.",
      ja: 'あの船のことを、三週間ずっと考えているんです。一つの仕事を三週間も考えたのは、初めてです。',
    },
    {
      who: 'client',
      name: 'Ripple',
      en: 'But they all studied machines at school. I collected stones.',
      ja: 'でも、あの人たちはみんな、学校で機械を勉強したんです。ぼくは石を集めていました。',
    },
    {
      who: 'player',
      en: "Let's sit down and talk, Ripple. Is the grass okay?",
      ja: '座って話しましょうか、リップルさん。草の上でもいいですか？',
    },
  ],
  vocab: [
    {
      id: 'v-green-job',
      en: 'green job',
      ja: 'グリーンジョブ（環境を守る仕事）',
    },
    {
      id: 'v-environment',
      en: 'environment',
      ja: '環境',
    },
    {
      id: 'v-nature',
      en: 'nature',
      ja: '自然',
    },
    {
      id: 'v-protect',
      en: 'protect',
      ja: '守る',
    },
    {
      id: 'v-restore',
      en: 'restore',
      ja: '元の状態に戻す',
    },
    {
      id: 'v-solar-power',
      en: 'solar power',
      ja: '太陽光発電',
    },
    {
      id: 'v-recycle',
      en: 'recycle',
      ja: 'リサイクルする',
    },
    {
      id: 'v-waste',
      en: 'waste',
      ja: 'ごみ・廃棄物',
    },
    {
      id: 'v-pollution',
      en: 'pollution',
      ja: '汚染',
    },
    {
      id: 'v-reduce',
      en: 'reduce',
      ja: '減らす',
    },
    {
      id: 'v-clean-up',
      en: 'clean up',
      ja: 'きれいに片づける',
    },
    {
      id: 'v-technician',
      en: 'technician',
      ja: '技術者',
    },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c4-l5',
      mode: 'audio-word',
      reveal: 'open',
      pairs: [
        {
          id: 'c4-l5-leaf-01',
          vocabId: 'v-environment',
          en: 'environment',
          ja: '環境',
        },
        {
          id: 'c4-l5-leaf-02',
          vocabId: 'v-protect',
          en: 'protect',
          ja: '守る',
        },
        {
          id: 'c4-l5-leaf-03',
          vocabId: 'v-waste',
          en: 'waste',
          ja: 'ごみ・廃棄物',
        },
        {
          id: 'c4-l5-leaf-04',
          vocabId: 'v-pollution',
          en: 'pollution',
          ja: '汚染',
        },
        {
          id: 'c4-l5-leaf-05',
          vocabId: 'v-recycle',
          en: 'recycle',
          ja: 'リサイクルする',
        },
        {
          id: 'c4-l5-leaf-06',
          vocabId: 'v-technician',
          en: 'technician',
          ja: '技術者',
        },
        {
          id: 'c4-l5-leaf-07',
          vocabId: 'v-river',
          en: 'river',
          ja: '川',
        },
        {
          id: 'c4-l5-leaf-08',
          vocabId: 'v-plant',
          en: 'plant',
          ja: '植物',
        },
      ],
    },
    {
      gameId: 'say-it',
      lessonId: 'c4-l5',
      items: [
        {
          id: 'c4-l5-say-01',
          text: 'Green jobs help to protect the environment.',
          ja: 'グリーンジョブは、環境を守るのに役立ちます。',
          contextJa: 'グリーンジョブを説明するとき',
          vocabIds: ['v-green-job', 'v-protect', 'v-environment'],
          tipJa: 'environment は VI を強く。真ん中の n も「ン」と軽く入れてね。',
        },
        {
          id: 'c4-l5-say-02',
          text: 'The river is cleaned up by a small team.',
          ja: 'その川は、小さなチームによってきれいにされています。',
          contextJa: 'だれがしている仕事かを話すとき',
          vocabIds: ['v-clean-up'],
          tipJa: 'cleaned up は「クリーンダップ」。river の r は、舌をどこにもつけずに出すよ。',
        },
        {
          id: 'c4-l5-say-03',
          text: 'Some green jobs are new, and some are old.',
          ja: '新しいグリーンジョブもあれば、昔からあるものもあります。',
          contextJa: 'グリーンジョブの種類を話すとき',
          vocabIds: ['v-green-job'],
          tipJa: 'some are は「サマー」とつながるよ。new と old を強く言って、対比を出そう。',
        },
        {
          id: 'c4-l5-say-04',
          text: 'We need to reduce waste in this town.',
          ja: 'この町では、ごみを減らす必要があります。',
          contextJa: '町の課題を話すとき',
          vocabIds: ['v-reduce', 'v-waste'],
          tipJa: 'waste は「ウェイスト」。west（西）にならないように「エイ」をしっかり。',
        },
        {
          id: 'c4-l5-say-05',
          text: "I've loved nature since I was a child.",
          ja: '子どものころから、自然が大好きです。',
          contextJa: '長く続いている興味を話すとき',
          vocabIds: ['v-nature'],
          tipJa: 'nature は「ネイチャー」。最初の NA を強く、長めに言うよ。',
        },
        {
          id: 'c4-l5-say-06',
          text: 'How will this work help the river?',
          ja: 'この仕事は、川にどう役立つでしょうか？',
          contextJa: '仕事の意味を考えるとき',
          vocabIds: ['v-work'],
          tipJa: 'will と help の l は、舌先を上の歯ぐきにつけて。「ウ」に近い音に聞こえるよ。',
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c4-l5',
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
      closingLine: "I'm still behind. But now I'm behind with a list. That feels much better.",
      closingLine_ja:
        'まだ出遅れてはいます。でも、今はリストを持っています。それだけで、ずいぶん気分がちがいます。',
      turns: [
        {
          id: 'c4-l5-ses-01',
          clientLine:
            "They have known machines since school. I've had five small jobs. I'm so far behind.",
          clientLine_ja:
            'あの人たちは、学生のころから機械にくわしいんです。ぼくは小さな仕事を五つやっただけ。すごく出遅れています。',
          vocabIds: ['v-experience'],
          choices: [
            {
              id: 'c4-l5-ses-01-a',
              text: 'You really want this, so it hurts to feel late.',
              quality: 'best',
              skills: ['empathy'],
              antiPatterns: [],
              why_ja:
                '「遅れている」というあせりの下にある、「本当にやりたい」気持ちまで受けとめたね。',
              clientReaction: "Yes! It hurts because I want it. That's new for me.",
              clientReaction_ja: 'そうなんです！ やりたいから苦しいんです。こんなの、初めてです。',
            },
            {
              id: 'c4-l5-ses-01-b',
              text: 'Five jobs in one year is a lot of experience, Ripple.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '五つの仕事を「経験」と見てくれる、うれしい言葉だね。ただ、あせる気持ちを受けとめてからのほうが、すっと届くよ。',
              clientReaction: 'Is it? It feels like five short stories without an end.',
              clientReaction_ja:
                'そうでしょうか？ 終わりのない短いお話が五つ、という感じなんですけど。',
            },
            {
              id: 'c4-l5-ses-01-c',
              text: 'You need to go back to school and study machines.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '本人が何にひかれているのか、まだ聴いていないよ。道を決めるのは、もう少し先にしよう。',
              clientReaction: 'All of school? Again? With the ducklings?',
              clientReaction_ja: '学校をはじめからですか？ アヒルの子たちといっしょに？',
            },
          ],
        },
        {
          id: 'c4-l5-ses-02',
          clientLine:
            'When the net comes out, the water gets clear again. I can watch that all day.',
          clientLine_ja:
            '網が引き上げられると、水がまたすきとおるんです。一日じゅう見ていられます。',
          vocabIds: [],
          choices: [
            {
              id: 'c4-l5-ses-02-a',
              text: 'What do you see in the clear water?',
              quality: 'best',
              skills: ['open-question'],
              antiPatterns: [],
              why_ja:
                '「見ていられる」の中身を、本人の言葉で語ってもらう質問だね。ここから大事なものが見えてくるよ。',
              clientReaction: "The stones. The bottom of the river! It's like opening an old book.",
              clientReaction_ja: '石です。川の底が見えるんです！ 古い本を開くみたいに。',
            },
            {
              id: 'c4-l5-ses-02-b',
              text: 'Is that long arm controlled by a person?',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: ['closed-question'],
              why_ja:
                '仕事の中身に目を向けた質問だね。でも今は、船の仕組みよりも、リップルさんの目が輝いた理由を聴きたいな。',
              clientReaction: 'Yes, by the captain. She is very good at it.',
              clientReaction_ja: 'はい、船長さんが動かしています。とても上手なんです。',
            },
            {
              id: 'c4-l5-ses-02-c',
              text: "Watching isn't a job. What can you really do?",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '「見ているだけ」と切り捨てられると、好きなものの話ができなくなってしまうよ。',
              clientReaction: "I don't know. That's my whole problem.",
              clientReaction_ja: 'わかりません。それがまさに、ぼくの悩みなんです。',
            },
          ],
        },
        {
          id: 'c4-l5-ses-03',
          clientLine:
            'My grandfather showed me the stones at the bottom of the river. The children here have never seen them. The water was too dirty.',
          clientLine_ja:
            '祖父が、川の底の石を見せてくれたんです。ここの子どもたちは、一度も見たことがありません。水が汚れすぎていて。',
          vocabIds: ['v-share'],
          choices: [
            {
              id: 'c4-l5-ses-03-a',
              text: 'So you want to clean the river and also share its story.',
              quality: 'best',
              skills: ['active-listening', 'self-understanding'],
              antiPatterns: [],
              why_ja:
                '「川をきれいにしたい」と「伝えたい」の二つを聴きとって返せたね。前に見つけた強みともつながっているよ。',
              clientReaction: 'Share its story… Yes. The clean water is only half of it.',
              clientReaction_ja:
                '川の物語を伝える…そうです。水がきれいになるのは、まだ半分なんです。',
            },
            {
              id: 'c4-l5-ses-03-b',
              text: 'What a lovely memory. Your grandfather sounds like a kind person.',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '思い出を大切に受けとめたね。そこから「子どもたちに見せたい」という今の願いに、話を戻してみよう。',
              clientReaction: 'He was the best. He knew all their names. The stones, I mean.',
              clientReaction_ja: '最高の祖父です。みんなの名前を知っていました。あ、石の名前です。',
            },
            {
              id: 'c4-l5-ses-03-c',
              text: "That's a nice dream, but green jobs are about machines.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'グリーンジョブは機械の仕事だけじゃないよ。思いこみで、大切な願いにふたをしないようにしよう。',
              clientReaction: 'Right. Machines. Not stories.',
              clientReaction_ja: 'ですよね。機械ですよね。物語じゃなくて。',
            },
          ],
        },
        {
          id: 'c4-l5-ses-04',
          clientLine:
            'Clean the river, and show it to people. Is there really a job like that? I only know the arm and the net.',
          clientLine_ja:
            '川をきれいにして、みんなに見せる。そんな仕事が本当にあるんでしょうか？ ぼくが知っているのは、アームと網だけなんです。',
          vocabIds: ['v-team'],
          choices: [
            {
              id: 'c4-l5-ses-04-a',
              text: "I don't know yet. What do you want to find out about the team?",
              quality: 'best',
              skills: ['work-understanding', 'open-question'],
              antiPatterns: [],
              why_ja:
                '知らないことは、正直に「まだわからない」でいいんだよ。何を調べたいかを本人が決めると、仕事の理解が深まるね。',
              clientReaction: 'What do they do on rainy days? Who talks to the villages?',
              clientReaction_ja: '雨の日は何をしているのか。村の人たちと話すのはだれなのか。',
            },
            {
              id: 'c4-l5-ses-04-b',
              text: 'There might be one. I will look it up for you tonight.',
              quality: 'good',
              skills: ['work-understanding'],
              antiPatterns: [],
              why_ja:
                '可能性を残した言い方がいいね。でも、調べる楽しさはリップルさんのものだよ。いっしょに調べよう。',
              clientReaction: 'Oh, thank you. Can I look, too? I have so many questions.',
              clientReaction_ja:
                'わあ、ありがとうございます。ぼくも調べていいですか？ 聞きたいことがたくさんあるんです。',
            },
            {
              id: 'c4-l5-ses-04-c',
              text: 'Yes, there is! You will be a wonderful river teacher.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                '応援のつもりでも、確かめていないことを約束してしまったね。将来を決めるのも、本人だよ。',
              clientReaction: 'A teacher? Wait, did I say that?',
              clientReaction_ja: '先生？ あれ、ぼく、そんなこと言いましたっけ？',
            },
          ],
        },
        {
          id: 'c4-l5-ses-05',
          clientLine:
            "I'm going to write my questions down. What is done by the boat? What is done by hand?",
          clientLine_ja: '質問を書き出してみます。船がやる作業は？ 手でやる作業は？',
          vocabIds: ['v-by-hand'],
          choices: [
            {
              id: 'c4-l5-ses-05-a',
              text: 'Those are good questions. Who can you ask first?',
              quality: 'best',
              skills: ['work-understanding', 'rapport'],
              antiPatterns: [],
              why_ja:
                '作業を分けて見る目をほめて、次の小さな行動につなげたね。だれに聞くかも、本人が選べているよ。',
              clientReaction:
                'The captain. She eats lunch on the pier. Always alone, with a huge sandwich.',
              clientReaction_ja:
                '船長さんです。桟橋でお昼を食べるんです。いつも一人で、大きなサンドイッチを。',
            },
            {
              id: 'c4-l5-ses-05-b',
              text: 'What a great list! Can you bring it next time?',
              quality: 'good',
              skills: ['rapport'],
              antiPatterns: [],
              why_ja:
                '次につながる約束ができたね。それまでにできる小さな一歩も聞けると、もっといいよ。',
              clientReaction: "I will! I'll try to keep it dry.",
              clientReaction_ja: 'はい！ ぬらさないようにがんばります。',
            },
            {
              id: 'c4-l5-ses-05-c',
              text: 'You need to ask about the salary first of all.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['changing-topic'],
              why_ja:
                '給料も大切な条件だね。でも、本人が知りたいことを並べている途中で、優先順位を決めてしまっているよ。',
              clientReaction: 'Oh. Is that the right first question?',
              clientReaction_ja: 'あ、最初に聞くのは、それが正解なんですか？',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'narrator',
      en: "Ripple's list has eleven questions. Two of them are about sandwiches.",
      ja: 'リップルのリストには、質問が十一個。そのうち二つは、サンドイッチのことだ。',
    },
    {
      who: 'companion',
      en: 'He said "I\'m behind" again. But his tail was moving.',
      ja: 'また「出遅れてる」って言ってたね。でも、しっぽは動いてたよ。',
    },
    {
      who: 'player',
      en: "You're looking at tails now. That's my partner.",
      ja: 'しっぽまで見るようになったんだね。さすが、わたしの相棒。',
    },
  ],
}
