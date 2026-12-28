import type { LessonContent } from '../types'

export const c6l5: LessonContent = {
  id: 'c6-l5',
  titleEn: 'New Place, New Job',
  titleJa: '新しい場所、新しい仕事',
  topicJa: '「ずっと〜している」と、なじむまでの時間',
  bubbleJa: '港に三つの車輪のあと…。これ、もしかして！',
  games: ['leaf-match', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'Three small wheels roll along the harbor. A round robot stops, turns left, turns right, and stops again.',
      ja: '三つの小さな車輪が港を進む。丸いロボットが止まり、左を向き、右を向き、また止まる。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: 'Boat seven… boat seven… Excuse me. Have you seen boat seven?',
      ja: '7番の船…7番の船…。すみません、7番の船を見ませんでしたか？',
    },
    { who: 'companion', en: "Kibi! It's right behind you!", ja: 'キビさん！ すぐ後ろにあるよ！' },
    {
      who: 'client',
      name: 'Kibi',
      en: 'Oh! Thank you, kind stranger… {{companion}}! {{player}}! My basket lid is jumping!',
      ja: 'おお！ ありがとうございます、親切な方…って、{{companion}}さん！ {{player}}さん！ うれしくて、かごのふたがパタパタします！',
    },
    {
      who: 'player',
      en: "It's so good to see you, Kibi. How long have you been working here?",
      ja: '会えてうれしいです、キビさん。ここでは、どのくらい働いているんですか？',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: "I've been working at this harbor for two months. I help travelers find their boats.",
      ja: 'この港で働いて、二か月になります。旅の方が船を見つけるお手伝いをしているんです。',
    },
    {
      who: 'companion',
      en: "But you couldn't find boat seven.",
      ja: 'でも、7番の船、見つけられなかったよね。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: 'No. That is the problem.',
      ja: 'はい。そこが問題なんです。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: "On my old route, I knew every door and every dog. Here, I've been getting lost every day.",
      ja: '前のルートでは、どのドアも、どの犬も知っていました。ここでは、毎日迷子になっています。',
    },
    {
      who: 'player',
      en: 'Every day for two months. That sounds tiring.',
      ja: '二か月、毎日。それは疲れますね。',
    },
    {
      who: 'narrator',
      en: 'A bell rings. The flour boat for {{town}} is leaving soon. Kibi picks up the last bag for Clover.',
      ja: 'ベルが鳴る。{{town}}行きの小麦粉の船が、もうすぐ出る。キビはクローバーへの最後の一袋を持ち上げる。',
    },
    {
      who: 'client',
      name: 'Kibi',
      en: 'I can always find this boat. It smells like bread.',
      ja: 'この船だけは、いつも見つけられるんです。パンのにおいがするから。',
    },
    {
      who: 'player',
      en: 'Kibi, would you like to sit down and talk after work?',
      ja: 'キビさん、お仕事のあと、すわって少し話しませんか？',
    },
  ],
  vocab: [
    { id: 'v-adapt', en: 'adapt', ja: '適応する' },
    { id: 'v-get-used-to', en: 'get used to', ja: '〜に慣れる' },
    { id: 'v-colleague', en: 'colleague', ja: '同僚' },
    { id: 'v-newcomer', en: 'newcomer', ja: '新しく来た人' },
    { id: 'v-get-lost', en: 'get lost', ja: '道に迷う' },
    { id: 'v-settle-in', en: 'settle in', ja: '（新しい場所に）なじむ' },
    { id: 'v-belong', en: 'belong', ja: '居場所がある・属する' },
    { id: 'v-take-time', en: 'take time', ja: '時間がかかる' },
    { id: 'v-embarrassed', en: 'embarrassed', ja: 'はずかしい・気まずい' },
    { id: 'v-gradually', en: 'gradually', ja: '少しずつ' },
    { id: 'v-traveler', en: 'traveler', ja: '旅人・旅行者' },
    { id: 'v-captain', en: 'captain', ja: '船長' },
    { id: 'v-shortcut', en: 'shortcut', ja: '近道' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c6-l5',
      mode: 'audio-word',
      reveal: 'open',
      pairs: [
        { id: 'c6-l5-leaf-01', vocabId: 'v-adapt', en: 'adapt', ja: '適応する' },
        { id: 'c6-l5-leaf-02', vocabId: 'v-get-used-to', en: 'get used to', ja: '〜に慣れる' },
        { id: 'c6-l5-leaf-03', vocabId: 'v-colleague', en: 'colleague', ja: '同僚' },
        { id: 'c6-l5-leaf-04', vocabId: 'v-gradually', en: 'gradually', ja: '少しずつ' },
        { id: 'c6-l5-leaf-05', vocabId: 'v-belong', en: 'belong', ja: '居場所がある・属する' },
        {
          id: 'c6-l5-leaf-06',
          vocabId: 'v-embarrassed',
          en: 'embarrassed',
          ja: 'はずかしい・気まずい',
        },
        { id: 'c6-l5-leaf-07', vocabId: 'v-ask-for-help', en: 'ask for help', ja: '助けを求める' },
        { id: 'c6-l5-leaf-08', vocabId: 'v-confused', en: 'confused', ja: '混乱している' },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c6-l5',
      items: [
        {
          id: 'c6-l5-sg-01',
          mode: 'gap',
          ja: 'キビは五月からずっと港で働いています。',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-adapt'],
          before: 'Kibi ',
          after: ' at the harbor since May.',
          answer: 'has been working',
          options: ['has been working', 'have been working', 'has been work'],
        },
        {
          id: 'c6-l5-sg-02',
          mode: 'gap',
          ja: '今週は毎日、道に迷っています。',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-get-lost'],
          before: 'I have been ',
          after: ' lost every day this week.',
          answer: 'getting',
          options: ['getting', 'get', 'gets'],
        },
        {
          id: 'c6-l5-sg-03',
          mode: 'gap',
          ja: '私たちは二時間ずっと練習しています。',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-practice'],
          before: 'We have been practicing ',
          after: ' two hours.',
          answer: 'for',
          options: ['for', 'since', 'ago'],
        },
        {
          id: 'c6-l5-sg-04',
          mode: 'fix',
          ja: '彼女は月曜日から新しいルートを覚えています。',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-route'],
          sentence: 'She has be learning the new route since Monday.',
          errorIndex: 2,
          correction: 'been',
          fixOptions: ['been', 'being', 'was'],
        },
        {
          id: 'c6-l5-sg-05',
          mode: 'fix',
          ja: 'ここでどのくらい待っていますか？',
          grammarTag: 'present-perfect-continuous',
          sentence: 'How long has you been waiting here?',
          errorIndex: 2,
          correction: 'have',
          fixOptions: ['have', 'did', 'are'],
        },
        {
          id: 'c6-l5-sg-06',
          mode: 'order',
          ja: 'ここでどのくらい働いているんですか？',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-work'],
          answer: 'How long have you been working here?',
          acceptAlso: ['How long have you been here working?'],
        },
        {
          id: 'c6-l5-sg-07',
          mode: 'order',
          ja: 'お話ししてから、ずっと気分がいいです。',
          grammarTag: 'present-perfect-continuous',
          vocabIds: ['v-settle-in'],
          answer: 'I have been feeling better since we talked.',
          acceptAlso: ['Since we talked, I have been feeling better.'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c6-l5',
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
        'Next week, please. I will find this bench again. Or… I will ask someone where it is!',
      closingLine_ja:
        'では、来週お願いします。このベンチをまた見つけます。いえ…だれかに、場所をきいてみます！',
      turns: [
        {
          id: 'c6-l5-ses-01',
          clientLine: "Thank you for waiting. I'm sorry I'm late. I was looking for this bench.",
          clientLine_ja: 'お待たせしました。遅れてすみません。このベンチをさがしていたんです。',
          choices: [
            {
              id: 'c6-l5-ses-01-a',
              text: 'No problem at all, Kibi. How have these two months been for you?',
              quality: 'best',
              skills: ['rapport', 'open-question'],
              why_ja:
                '遅れた理由を責めずに、二か月全体を自由に話せる質問をしたね。新しい仕事になじむ話の、いい入口だよ。',
              clientReaction: 'These two months… Long. And also very short.',
              clientReaction_ja: 'この二か月…長かったです。それに、とても短かった。',
            },
            {
              id: 'c6-l5-ses-01-b',
              text: 'No problem at all, Kibi. Is the harbor map difficult to read?',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                'やさしい始まりだね。でも、地図の話にしぼる前に、キビに話したいことを選んでもらおう。',
              clientReaction: 'A little. But the map is not the biggest thing.',
              clientReaction_ja: '少し。でも、いちばん大きな問題は地図じゃないんです。',
            },
            {
              id: 'c6-l5-ses-01-c',
              text: 'Please be careful. You should leave earlier when you have a meeting.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                'キビは迷って、もう十分に困っているよ。最初のひとことが注意だと、心のふたが閉まっちゃうんだ。',
              clientReaction: 'Yes. Sorry. I will leave earlier. (lid closes)',
              clientReaction_ja: 'はい。すみません。早く出ます。（ふたが閉まる）',
            },
          ],
        },
        {
          id: 'c6-l5-ses-02',
          clientLine:
            "I like the travelers. But my colleagues are so fast. They've been working here for years. When I ask the same question twice, my lights go red.",
          clientLine_ja:
            '旅の方たちは好きです。でも、同僚のみなさんは、とても速くて。何年もここで働いているんです。同じことを二回きくと、ぼくのランプが赤くなります。',
          choices: [
            {
              id: 'c6-l5-ses-02-a',
              text: 'You feel embarrassed when you have to ask again.',
              quality: 'best',
              skills: ['empathy', 'active-listening'],
              why_ja:
                '「ランプが赤くなる」を「はずかしい」という気持ちのことばにしたね。ロボットの気持ちも、ちゃんと届くよ。',
              clientReaction: 'Embarrassed! Yes. That is the word for the red lights.',
              clientReaction_ja: 'はずかしい！ はい。赤いランプの意味は、それだったんですね。',
            },
            {
              id: 'c6-l5-ses-02-b',
              text: 'What kind of questions do you ask your colleagues?',
              quality: 'good',
              skills: ['open-question'],
              why_ja:
                '具体的に知ろうとしてるね。その前に、赤いランプの気持ちを受けとめると、もっと安心して話せるよ。',
              clientReaction:
                'Small ones. Where is this? Which one is that? And then my face feels hot.',
              clientReaction_ja:
                '小さなことです。これはどこ？ あれはどれ？ それで、顔が熱くなるんです。',
            },
            {
              id: 'c6-l5-ses-02-c',
              text: "Everyone is slow at first. You'll be fast in a few months.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                '先のことは約束できないし、今のはずかしさが置いていかれちゃう。まず「今」を聴こう。',
              clientReaction: 'A few more months of red lights… I see.',
              clientReaction_ja: '赤いランプが、あと何か月も…そうですか。',
            },
          ],
        },
        {
          id: 'c6-l5-ses-03',
          clientLine: "So I stopped asking. I've been studying the map alone every night.",
          clientLine_ja: 'だから、きくのをやめました。毎晩、一人で地図を勉強しています。',
          choices: [
            {
              id: 'c6-l5-ses-03-a',
              text: 'That takes real effort. How has studying alone been working for you?',
              quality: 'best',
              skills: ['active-listening', 'open-question'],
              why_ja:
                '努力をみとめたうえで、うまくいっているかを本人にたずねたね。やり方を見直すきっかけになるよ。',
              clientReaction: 'How has it been working? …Not very well.',
              clientReaction_ja: 'うまくいっているか、ですか？ …あまり、です。',
            },
            {
              id: 'c6-l5-ses-03-b',
              text: 'That takes real effort. Which part of the map is the hardest for you?',
              quality: 'good',
              skills: ['active-listening'],
              why_ja:
                '努力を見てくれてうれしいね。でも、地図のむずかしさより「一人でがんばっていること」がポイントかも。',
              clientReaction: 'All of it. And at night, there is nobody to ask.',
              clientReaction_ja: '全部です。それに、夜はきく相手もいなくて。',
            },
            {
              id: 'c6-l5-ses-03-c',
              text: "That's the wrong way to learn. You need to ask people every day.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '言いたいことはわかるけど、「まちがい」と言われると、もっとききづらくなるよ。',
              clientReaction: 'Wrong again… My lights are red now.',
              clientReaction_ja: 'また、まちがい…。今、ランプが赤いです。',
            },
          ],
        },
        {
          id: 'c6-l5-ses-04',
          clientLine:
            "The map is paper, but the harbor moves. Yesterday, boat three was sleeping in boat seven's place.",
          clientLine_ja:
            '地図は紙ですが、港は動くんです。きのうは、3番の船が7番の場所で眠っていました。',
          choices: [
            {
              id: 'c6-l5-ses-04-a',
              text: 'On your old route, how did you learn every door and every dog?',
              quality: 'best',
              skills: ['self-understanding', 'work-understanding', 'open-question'],
              why_ja:
                '前の仕事で身につけた力に目を向けたね。場所が変わっても持っていける力は、適応の大きな助けになるよ。',
              clientReaction: 'Every door and every dog? I… said good morning to them.',
              clientReaction_ja: 'どのドアも、どの犬も？ それは…おはようございます、と言って。',
            },
            {
              id: 'c6-l5-ses-04-b',
              text: 'You could ask for a new map each morning, with the changes on it.',
              quality: 'good',
              skills: ['action-support'],
              why_ja:
                '実際に役立ちそうな案だね。でも、紙の地図の前に、キビ自身の覚え方をきくともっと力になるよ。',
              clientReaction: 'A new map would help. But I never used a map on my old route.',
              clientReaction_ja:
                '新しい地図は助かります。でも、前のルートでは地図を使っていなかったんです。',
            },
            {
              id: 'c6-l5-ses-04-c',
              text: "Maybe this harbor isn't right for you. Do you want your old route back?",
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'まだ二か月。向いていないと決めるのは早いよ。なじむには時間も、助けも必要なんだ。',
              clientReaction: 'My old route is gone now. So… no.',
              clientReaction_ja: '前のルートは、もうありません。ですから…いいえ。',
            },
          ],
        },
        {
          id: 'c6-l5-ses-05',
          clientLine:
            "People told me their names, the shortcuts, which dog likes biscuits. I didn't study that route. I talked to it!",
          clientLine_ja:
            'みなさんが、名前や近道や、どの犬がビスケット好きかを教えてくれました。ぼく、あのルートを勉強したんじゃない。話しかけていたんです！',
          choices: [
            {
              id: 'c6-l5-ses-05-a',
              text: 'You already have that skill. How could you use it at the harbor?',
              quality: 'best',
              skills: ['work-understanding', 'action-support', 'open-question'],
              why_ja:
                '気づいたばかりの力を、新しい職場につないだね。使い方を考えるのはキビ。だから、続けられる方法になるよ。',
              clientReaction: 'At the harbor? The boats have captains. Captains can talk!',
              clientReaction_ja: '港で？ 船には船長さんがいます。船長さんは、しゃべれます！',
            },
            {
              id: 'c6-l5-ses-05-b',
              text: "That's a wonderful skill. I'm sure your colleagues will like it, too.",
              quality: 'good',
              skills: ['rapport', 'self-understanding'],
              why_ja:
                'うれしいことばだね。もう一歩、「ここではどう使えそう？」ときくと、行動につながるよ。',
              clientReaction: 'I hope so. Maybe the captains will like it, too.',
              clientReaction_ja: 'そうだといいです。船長さんたちも、気に入ってくれるかも。',
            },
            {
              id: 'c6-l5-ses-05-c',
              text: 'But this is a new job, so you need to forget the old way.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '新しい仕事でも、前の経験は消えないよ。持っていけるものをいっしょに見つけよう。',
              clientReaction: 'Forget it? But it is the best part of me.',
              clientReaction_ja: '忘れる？ でも、ぼくのいちばんいいところなのに。',
            },
          ],
        },
        {
          id: 'c6-l5-ses-06',
          clientLine:
            "I could say good morning to one boat every day, and ask one question. A small question doesn't turn my lights red.",
          clientLine_ja:
            '毎日、一つの船におはようを言って、質問を一つする。小さな質問なら、ランプは赤くなりません。',
          choices: [
            {
              id: 'c6-l5-ses-06-a',
              text: "One boat, one question. When shall we talk about how it's going?",
              quality: 'best',
              skills: ['active-listening', 'action-support'],
              why_ja:
                'キビのことばで短くまとめて、次に話す日を決めたね。新しい仕事が始まったあとも支えるのが、フォローアップだよ。',
              clientReaction: 'You want to hear how it goes? That makes my lid jump!',
              clientReaction_ja: 'どうなったか、聞いてくれるんですか？ ふたがパタパタします！',
            },
            {
              id: 'c6-l5-ses-06-b',
              text: "That's a good idea. You could do five boats a day, too.",
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '応援してるのは伝わるよ。ただ、「一つ」はキビが選んだちょうどいい大きさ。そのまま大事にしよう。',
              clientReaction: 'Five is many. I will start with one.',
              clientReaction_ja: '五つは多いです。一つから始めます。',
            },
            {
              id: 'c6-l5-ses-06-c',
              text: "That's a little slow. Your boss will want to see some quick results.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '会ってもいない上司の気持ちを想像して、急がせちゃったね。小さく続けるほうが、なじむ近道になることも多いよ。',
              clientReaction: 'Quick results… (lights go red)',
              clientReaction_ja: 'すぐに結果を…（ランプが赤くなる）',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'client',
      name: 'Kibi',
      en: 'Good morning, boat seven! May I ask you one question? Where do you usually sleep?',
      ja: 'おはようございます、7番の船さん！ 一つ質問してもいいですか？ いつもはどこで眠っているんですか？',
    },
    {
      who: 'narrator',
      en: 'The captain laughs. "Come here. I\'ll show you something that isn\'t on the map."',
      ja: '船長が笑う。「こっちへおいで。地図にのっていないことを教えてあげよう。」',
    },
    {
      who: 'companion',
      en: 'His lights are green, {{player}}. Both of them.',
      ja: 'ランプが緑だよ、{{player}}。二つとも。',
    },
  ],
}
