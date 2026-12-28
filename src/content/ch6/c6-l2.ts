import type { LessonContent } from '../types'

export const c6l2: LessonContent = {
  id: 'c6-l2',
  titleEn: 'Curiosity and Persistence',
  titleJa: '好奇心と持続性',
  topicJa: '偶然を味方にする力（1）',
  bubbleJa: 'ねえ、「偶然」にも理論があるって知ってた？',
  games: ['leaf-match', 'sentence-garden', 'session-choices'],
  intro: [
    {
      who: 'narrator',
      en: 'The next morning, the harbor is gray and quiet. No ferry is leaving today.',
      ja: '次の朝、港は灰色で静かだ。今日はフェリーが一便も出ない。',
    },
    {
      who: 'companion',
      en: '{{player}}, I was reading all night, and I found a theory about chance!',
      ja: '{{player}}、ぼく、夜じゅう読んでたんだ。そしたら、偶然についての理論を見つけたよ！',
    },
    {
      who: 'player',
      en: "A theory about chance? But you can't plan chance.",
      ja: '偶然の理論？ でも、偶然は計画できないよね。',
    },
    {
      who: 'companion',
      en: "No, but you can be ready for it. It's called planned happenstance. Krumboltz and his team wrote about it.",
      ja: 'うん。でも、準備はできるんだ。「計画された偶発性」っていって、クランボルツたちが書いた理論だよ。',
    },
    {
      who: 'companion',
      en: 'It has five skills. The first one is curiosity: look for new things to learn.',
      ja: '五つの力があるんだ。一つめは好奇心。新しく学べることをさがすこと。',
    },
    { who: 'player', en: 'And the second one?', ja: '二つめは？' },
    {
      who: 'companion',
      en: "Persistence: keep trying after a setback. That's why I'm still trying to understand Tully's soup.",
      ja: '持続性。つまずいても続けること。だからぼく、タリーさんのスープをまだ理解しようとしてるんだ。',
    },
    { who: 'client', name: 'Tully', en: 'I heard that.', ja: '聞こえとるぞ。' },
    {
      who: 'client',
      name: 'Wren',
      en: 'Curiosity… I had a lot of that once. I moved away last year and worked at a music shop in a big city.',
      ja: '好奇心…。前はたくさんあったんです。去年、島を出て、大きな街の楽器店で働いていました。',
    },
    {
      who: 'client',
      name: 'Wren',
      en: 'Then the shop closed. So I came back with nothing.',
      ja: 'でも、お店が閉まって。だから、何も持たずに帰ってきたんです。',
    },
    {
      who: 'player',
      en: 'Nothing? What do you have in that bag?',
      ja: '何も？ そのかばんには、何が入っているんですか？',
    },
    {
      who: 'client',
      name: 'Wren',
      en: "Oh, only my song books. There are forty-one now. I couldn't stop writing them.",
      ja: 'ああ、ただの歌のノートです。もう41冊。書くのをやめられなくて。',
    },
    {
      who: 'narrator',
      en: "{{companion}}'s leaf turns yellow. It quietly pushes a chair closer to the fire.",
      ja: '{{companion}}の葉っぱが黄色くなる。そっと、いすを暖炉のそばに寄せた。',
    },
  ],
  vocab: [
    { id: 'v-planned-happenstance', en: 'planned happenstance', ja: '計画された偶発性' },
    { id: 'v-curiosity', en: 'curiosity', ja: '好奇心' },
    { id: 'v-persistence', en: 'persistence', ja: '持続性・ねばり強さ' },
    { id: 'v-setback', en: 'setback', ja: 'つまずき' },
    { id: 'v-keep-going', en: 'keep going', ja: '続ける' },
    { id: 'v-opportunity', en: 'opportunity', ja: 'チャンス・好機' },
    { id: 'v-explore', en: 'explore', ja: '探る・探検する' },
    { id: 'v-theory', en: 'theory', ja: '理論' },
    { id: 'v-wonder', en: 'wonder', ja: '〜だろうかと思う' },
    { id: 'v-notebook', en: 'notebook', ja: 'ノート' },
    { id: 'v-melody', en: 'melody', ja: 'メロディー' },
  ],
  rounds: [
    {
      gameId: 'leaf-match',
      lessonId: 'c6-l2',
      mode: 'en-ja',
      reveal: 'open',
      pairs: [
        { id: 'c6-l2-leaf-01', vocabId: 'v-curiosity', en: 'curiosity', ja: '好奇心' },
        {
          id: 'c6-l2-leaf-02',
          vocabId: 'v-persistence',
          en: 'persistence',
          ja: '持続性・ねばり強さ',
        },
        { id: 'c6-l2-leaf-03', vocabId: 'v-setback', en: 'setback', ja: 'つまずき' },
        { id: 'c6-l2-leaf-04', vocabId: 'v-give-up', en: 'give up', ja: '手放す・あきらめる' },
        { id: 'c6-l2-leaf-05', vocabId: 'v-explore', en: 'explore', ja: '探る・探検する' },
        { id: 'c6-l2-leaf-06', vocabId: 'v-move-away', en: 'move away', ja: '引っこして離れる' },
        { id: 'c6-l2-leaf-07', vocabId: 'v-melody', en: 'melody', ja: 'メロディー' },
        { id: 'c6-l2-leaf-08', vocabId: 'v-reason', en: 'reason', ja: '理由・原因' },
      ],
    },
    {
      gameId: 'sentence-garden',
      lessonId: 'c6-l2',
      items: [
        {
          id: 'c6-l2-sg-01',
          mode: 'gap',
          ja: 'レンが座ったとき、年取ったパフィンが歌をハミングしていました。',
          grammarTag: 'past-continuous',
          vocabIds: ['v-melody'],
          before: 'An old puffin ',
          after: ' a song when Wren sat down.',
          answer: 'was humming',
          options: ['was humming', 'were humming', 'was hum'],
        },
        {
          id: 'c6-l2-sg-02',
          mode: 'gap',
          ja: '荷造りをしていたら、古いノートを見つけました。',
          grammarTag: 'past-continuous',
          vocabIds: ['v-notebook'],
          before: 'While I was packing, I ',
          after: ' an old notebook.',
          answer: 'found',
          options: ['found', 'find', 'finding'],
        },
        {
          id: 'c6-l2-sg-03',
          mode: 'fix',
          ja: 'お店が閉まったとき、何を考えていましたか？',
          grammarTag: 'past-continuous',
          vocabIds: ['v-setback'],
          sentence: 'What was you thinking when the shop closed?',
          errorIndex: 1,
          correction: 'were',
          fixOptions: ['were', 'did', 'is'],
        },
        {
          id: 'c6-l2-sg-04',
          mode: 'fix',
          ja: 'レンは古い歌を聴くのを楽しんでいます。',
          grammarTag: 'good-at-ing',
          vocabIds: ['v-listen'],
          sentence: 'Wren enjoys listen to old songs.',
          errorIndex: 2,
          correction: 'listening',
          fixOptions: ['listening', 'listened', 'listens'],
        },
        {
          id: 'c6-l2-sg-05',
          mode: 'order',
          ja: 'あなたが電話をくれたとき、私は本を読んでいました。',
          grammarTag: 'past-continuous',
          answer: 'I was reading when you called me.',
          acceptAlso: [
            'When you called me, I was reading.',
            'You called me when I was reading.',
            'When I was reading, you called me.',
          ],
        },
        {
          id: 'c6-l2-sg-06',
          mode: 'order',
          ja: '彼女は、古い歌をすべて書きとめることに決めました。',
          grammarTag: 'verb-to-infinitive',
          vocabIds: ['v-keep-going'],
          answer: 'She decided to write down every old song.',
          acceptAlso: ['She decided to write every old song down.'],
        },
        {
          id: 'c6-l2-sg-07',
          mode: 'gap',
          ja: '好奇心を持ち続ければ、もっとチャンスが見つかりますよ。',
          grammarTag: 'conditional-1',
          vocabIds: ['v-curiosity', 'v-chance'],
          before: 'If you stay curious, you ',
          after: ' more chances.',
          answer: 'will find',
          options: ['will find', 'would found', 'finding'],
        },
      ],
    },
    {
      gameId: 'session-choices',
      lessonId: 'c6-l2',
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
      closingLine:
        'I would look upstairs. Tully is still humming, you know. Excuse me, I need my pen!',
      closingLine_ja:
        '上の階、ですね。タリーさん、まだハミングしてるんですよ。ちょっと失礼、ペンを取ってきます！',
      turns: [
        {
          id: 'c6-l2-ses-01',
          clientLine:
            "It's nice to see you again. But I feel a little silly. I left for a new life, and now I'm back where I started.",
          clientLine_ja:
            'また会えてうれしいです。でも、ちょっと情けなくて。新しい生活を求めて出ていったのに、また振り出しなんです。',
          choices: [
            {
              id: 'c6-l2-ses-01-a',
              text: 'Welcome back, Wren. Coming home can bring up a lot of feelings.',
              quality: 'best',
              skills: ['rapport', 'empathy'],
              why_ja:
                '「おかえり」で安心させて、気持ちを話せる場所を作ってるね。どんな気持ちかを決めつけていないのもいいよ。',
              clientReaction: "(sits down slowly) A lot of feelings. Yes. I didn't expect that.",
              clientReaction_ja: '（ゆっくり座る）いろんな気持ち…。ええ。思ってもみませんでした。',
            },
            {
              id: 'c6-l2-ses-01-b',
              text: 'Welcome back, Wren. How long were you away in the city?',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                'あたたかい出だしだね。ただ、期間を聞く前に「情けない」という気持ちにふれられると、もっと話しやすくなるよ。',
              clientReaction: 'About a year. It felt longer at the end.',
              clientReaction_ja: '一年くらいです。最後のほうは、もっと長く感じました。',
            },
            {
              id: 'c6-l2-ses-01-c',
              text: "Don't feel silly, Wren. Many people leave home and come back every year.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['ignoring-feeling'],
              why_ja:
                'なぐさめたつもりでも、「そう感じちゃだめ」と聞こえるかも。レンの気持ちはレンだけのものだよ。',
              clientReaction: "I suppose so. Maybe it's not worth talking about.",
              clientReaction_ja: 'そうですよね。話すほどのことじゃないのかも。',
            },
          ],
        },
        {
          id: 'c6-l2-ses-02',
          clientLine:
            'I was working at the shop when the owner told us the news. I just stood there, holding a box of old music.',
          clientLine_ja:
            'お店で働いていたら、店長が閉店を知らせてきて。わたし、古い楽譜の箱を抱えたまま、立ちつくしていました。',
          choices: [
            {
              id: 'c6-l2-ses-02-a',
              text: 'That was sudden. What was going through your mind at that moment?',
              quality: 'best',
              skills: ['open-question', 'empathy'],
              why_ja:
                '場面を受けとめてから、その瞬間の心の中をたずねてるね。考えも気持ちも、自分のことばで話せる質問だよ。',
              clientReaction: 'At that moment? One very loud thought.',
              clientReaction_ja: 'あの瞬間ですか？ 大きな声が、頭の中で一つだけ。',
            },
            {
              id: 'c6-l2-ses-02-b',
              text: 'That was sudden. Did the owner give you any time to prepare?',
              quality: 'good',
              skills: ['active-listening'],
              why_ja:
                '状況はわかるけど、はい・いいえで終わる質問だね。店長のことより、レンの心に近づいてみよう。',
              clientReaction: 'One week. I spent it cleaning shelves and thinking.',
              clientReaction_ja: '一週間です。棚をふきながら、ずっと考えていました。',
            },
            {
              id: 'c6-l2-ses-02-c',
              text: 'Small shops often close these days. You could look for a safer job.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['advice-too-soon'],
              why_ja:
                'まだショックの場面を話している途中だよ。仕事探しの提案は、気持ちを聴き終わってからでも遅くないよ。',
              clientReaction: "Oh… I'm not ready to look for anything yet.",
              clientReaction_ja: 'えっと…まだ、何かを探す気にはなれなくて。',
            },
          ],
        },
        {
          id: 'c6-l2-ses-03',
          clientLine:
            'I was thinking, "Never leave home again." But then something small happened on the ferry. An old puffin was humming, and I took out my pen. It\'s not important.',
          clientLine_ja:
            '「もう二度と島を出ない」って。でもそのあと、フェリーで小さなことがあって。年取ったパフィンがハミングしていて、わたし、ペンを出したんです。まあ、大したことじゃないんですけど。',
          choices: [
            {
              id: 'c6-l2-ses-03-a',
              text: 'You took out your pen! What made you curious about that song?',
              quality: 'best',
              skills: ['open-question', 'self-understanding', 'action-support'],
              why_ja:
                '「大したことじゃない」の中に、好奇心の芽を見つけたね。小さな偶然に光を当てるのは、この理論の大事な一歩だよ。',
              clientReaction: "(leans forward) Well… it was a song I didn't know. I know hundreds!",
              clientReaction_ja:
                '（身を乗り出す）だって…知らない歌だったんです。何百曲も知ってるのに！',
            },
            {
              id: 'c6-l2-ses-03-b',
              text: 'What a lovely moment! Was the puffin Tully, from this lighthouse?',
              quality: 'good',
              skills: ['rapport'],
              why_ja:
                '楽しく聴いてるのが伝わるよ。でも「だれか」より、「なぜペンを出したのか」のほうにレンの宝物がありそう。',
              clientReaction: "Yes, it was. He knows songs that I've never heard.",
              clientReaction_ja: 'そうなんです。わたしが聴いたことのない歌を知っていて。',
            },
            {
              id: 'c6-l2-ses-03-c',
              text: "I see. Let's leave that for now and talk about your next job.",
              quality: 'poor',
              skills: [],
              antiPatterns: ['changing-topic'],
              why_ja:
                'レンが自分から出した話題を閉じちゃったね。「大したことない」と言うときほど、大事な話がかくれていることがあるよ。',
              clientReaction: 'Right. My next job. Of course…',
              clientReaction_ja: 'そうですね。次の仕事ですよね、はい…。',
            },
          ],
        },
        {
          id: 'c6-l2-ses-04',
          clientLine:
            'Only a few old sailors still know that song. If nobody writes it down, it will disappear. So I wrote until my wing hurt.',
          clientLine_ja:
            'あの歌を知っているのは、もう数人の年取った船乗りだけなんです。だれも書きとめなければ、消えてしまう。だから、羽が痛くなるまで書きました。',
          choices: [
            {
              id: 'c6-l2-ses-04-a',
              text: 'You lost your job, but you never stopped writing songs down.',
              quality: 'best',
              skills: ['active-listening', 'self-understanding'],
              why_ja:
                'レンの話を短くまとめて返したね。本人が見落としている「続ける力」が、鏡みたいに見えるよ。',
              clientReaction: '(blinks) No. I never did stop, did I?',
              clientReaction_ja: '（まばたきする）ええ。…やめたこと、ないんですね、わたし。',
            },
            {
              id: 'c6-l2-ses-04-b',
              text: 'That would be sad. How many sailors still know the song today?',
              quality: 'good',
              skills: ['empathy'],
              why_ja:
                '歌を惜しむ気持ちに寄りそってるね。人数よりも、羽が痛くなるまで書いたレン自身に目を向けてみよう。',
              clientReaction: 'Three or four, maybe. So I wrote all night, just in case.',
              clientReaction_ja: '三、四人でしょうか。だから念のため、一晩じゅう書いていました。',
            },
            {
              id: 'c6-l2-ses-04-c',
              text: 'You should sing it on a stage. Then everyone could hear it.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '「歌うべき」は、レンがずっと言われてきたことばだね。好きなのは聴くことと書くこと。思い出してみよう。',
              clientReaction: '(looks at her feet) People always say that.',
              clientReaction_ja: '（足元を見る）みんな、そう言うんですよね。',
            },
          ],
        },
        {
          id: 'c6-l2-ses-05',
          clientLine:
            'Even when I was packing my bags, I was writing. Do you think that means anything?',
          clientLine_ja:
            '荷造りをしているときも、書いていました。これって、何か意味があると思いますか？',
          choices: [
            {
              id: 'c6-l2-ses-05-a',
              text: 'What do you think? If you followed that curiosity, where would you look first?',
              quality: 'best',
              skills: ['open-question', 'action-support'],
              why_ja:
                '答えをわたさずに、レンにそっと返したね。「最初にどこを見る？」で、好奇心が小さな行動に変わるよ。',
              clientReaction: "If I followed it…? Oh. That's easy.",
              clientReaction_ja: 'もし、ついていくなら…？ あ、それなら簡単です。',
            },
            {
              id: 'c6-l2-ses-05-b',
              text: 'Yes, I do. Curiosity and persistence are both very useful skills.',
              quality: 'good',
              skills: ['self-understanding'],
              why_ja:
                'レンの強みをことばにできたね。先に本人がどう思うかを聴くと、もっと自分のものになるよ。',
              clientReaction: "That's kind of you. I'd like to use them for something.",
              clientReaction_ja: 'ありがとうございます。何かに使ってみたいです。',
            },
            {
              id: 'c6-l2-ses-05-c',
              text: 'Maybe a little, but a hobby and a real job are very different things.',
              quality: 'poor',
              skills: [],
              antiPatterns: ['judging'],
              why_ja:
                '趣味か仕事かを、こちらが決めなくていいんだ。まだ芽が出たばかりだから、線を引かずに見守ろう。',
              clientReaction: "I see. So it's only a hobby…",
              clientReaction_ja: 'そうですか。やっぱり、ただの趣味…。',
            },
          ],
        },
      ],
    },
  ],
  outro: [
    {
      who: 'companion',
      en: "She went up the stairs so fast! But we didn't give her an answer.",
      ja: 'すごい速さで階段をのぼっていったね！ でもぼくたち、答えは言ってないよ。',
    },
    {
      who: 'player',
      en: 'No. We gave her a question she liked.',
      ja: 'うん。気に入ってもらえる質問をわたしたんだよ。',
    },
    {
      who: 'narrator',
      en: 'From upstairs comes an old melody, and the sound of a pen.',
      ja: '上の階から、古いメロディーと、ペンの走る音が聞こえてくる。',
    },
  ],
}
