# Lessons

> Status: P2 rev 2 (2026-12-05), after the cross-file consistency pass in `decisions.md`. Follows the locked **Spine** in `storyline.md`.
> UI language: Japanese. Content language: English. Learner: TOEIC ~500 / CEFR A2.
> Name tokens: always `{{companion}}`, `{{town}}`, `{{office}}`, `{{player}}`. Never hardcode default names.
> Speech rule: `say-it` target phrases never contain a token (the speech recognizer cannot match a custom name). Tokens may appear in the scene text around them.
> Ownership: lessons.md owns content and order. storyline.md owns story text; games.md owns schemas, scoring and leaves; progression.md owns XP.

---

## Course overview

One climb, four ropes. Every chapter moves CEFR, grammar, vocabulary and the consulting skill up **one rung**. Each chapter assumes everything below it.

| Ch | Island | Rank after finale | CEFR | Grammar strand (new in this chapter) | Vocab theme | Consulting skill | Theory | Official process step (養成講習「相談過程において必要な技能」) |
|---|---|---|---|---|---|---|---|---|
| 1 | Seedling Isle | Assistant Consultant | A2 | be, There is/are, can/could (requests), Wh-/yes-no questions in present simple, feel + adjective + because, present simple vs present continuous | greetings, places, feelings, jobs | Rapport, active listening, open/closed questions, reflecting feelings | Rogers (client-centred), Ivey micro-skills | 1 相談場面の設定 |
| 2 | Riverbend Village | Junior Consultant | A2+ | **past simple** (regular + irregular), *be good at / enjoy + -ing*, comparatives & superlatives, *can/could* for ability | hobbies, school days, strengths, the six types | Self-understanding: interests & strengths | Holland RIASEC | 2 自己理解の支援 |
| 3 | Tidepool Harbor | Consultant | B1 | **present perfect** (ever / never / for / since), *be going to* for plans, quantity (*too much, not enough*), *have to / don't have to* | family, time, roles, life stages | Life roles & balance | Super's life-career rainbow | deepens 2 自己理解の支援 (no separate official step; see note) |
| 4 | Circuit Grove | Senior Consultant | B1 | **simple passive** (present/past), *will / might / may* for predictions, *need to*, *Have you tried …?* | technology, industries, training, green jobs | Understanding work & the future of work | (labour-market info, reskilling) | 3 仕事の理解の支援, 4 自己啓発の支援 |
| 5 | Mistpeak Ridge | Lead Consultant | B1+ | **first & second conditional**, *should / could* for advice and options, verb + to-infinitive (*decide to, plan to*), relative clauses (*who / which*) | values, choices, pros & cons, goals | Values, decision-making, goal setting | Schein's career anchors | 5 意思決定の支援 |
| 6 | Lantern Bay | Certified Career Consultant | B2− | **past continuous + past simple** (*I was … when …*), present perfect continuous, **reported speech** (*You said that …*), *I wish* | chance, change, plans, follow-up | Action, change & chance, follow-up | Krumboltz's planned happenstance | 6 方策の実行の支援, 7 新たな仕事への適応の支援, 8 相談過程の総括 |

**Upward-only rules for content writers**
- **Game target items** (`say-it` phrases, `sentence-garden` answers, the player's `session-choices` replies) follow this grammar ladder strictly. In c1-l1 … c1-l6 they contain no present continuous, no past and no perfect forms.
- Story narration and client lines may use common A2 forms she already knows (present continuous, simple past of common verbs) as receptive reading, with a JA gloss where tricky (decisions.md, consistency pass item 7).
- Each chapter re-uses the previous chapter's grammar in its dialogues.
- Vocabulary from earlier lessons comes back in later `leaf-match` decks as review leaves (target about 30% review per deck from Ch2 on; the c1-l8 deck is 100% review).
- Speaking length grows: Ch1 one sentence → Ch2 two linked sentences (*and, but, because*) → Ch3 short turns of 3 sentences → Ch4–5 a short explanation → Ch6 a 30-second summary.

**Game introduction ladder (Chapter 1)**
- c1-l1 introduces `say-it` and `leaf-match`
- c1-l2 introduces `sentence-garden`
- c1-l3 introduces `session-choices`
- From c1-l4 on, every lesson mixes 2–3 known games. c1-l8 uses all four.

---

## IDs and tags

**Vocab id:** `v-<lemma>`, global across all chapters. Lowercase, spaces → hyphens (`v-eye-contact`, `v-next-to`). The same word always keeps the same id, so mastery accumulates. A later lesson that reuses a word reuses its id; it is not counted again as new vocab.

**Item id:** `<lessonId>-<say|leaf|ses|sg>-<nn>`, two-digit `nn` per lesson per game (`c1-l3-say-02`, `c1-l5-ses-03`). Session-choice replies add `-a/-b/-c` (`c1-l5-ses-03-b`). Leaf items are pairs, one per vocab id.

**Client ids:** `client-clover` (shy rabbit, c1-l3 … c1-l6), `client-gearwell` (old wooden watering robot, c1-l7), `client-bramble` (young hedgehog, c1-l8). Names come from storyline.md.

**Skill tags** (`session-choices`, defined in games.md): `rapport` (l1–l3) → + `active-listening` (l4) → + `open-question` (l5) → + `empathy` (l6). c1-l7 and c1-l8 score all four. Anti-pattern tags are as in games.md.

**Grammar tags** (`grammarTag`, fixed list; games.md groups mistakes by these). Only tags whose lesson is reached may be used.

| grammarTag | Introduced | Meaning |
|---|---|---|
| `be-verb` | c1-l1 | am / is / are, *I'm from …* |
| `article-a-an` | c1-l1 | *a trainee, an office* |
| `there-is-are` | c1-l2 | *There is a desk / There are two chairs* |
| `plural-s` | c1-l2 | *two chairs, three plants* |
| `preposition-place` | c1-l2 | *in, on, at, next to, near, by* |
| `can-could-request` | c1-l3 | *How can I help you? Could you tell me …?* |
| `imperative` | c1-l3 | *Please come in. Tell me more.* |
| `sound-adjective` | c1-l4 | *That sounds hard.* |
| `yes-no-question` | c1-l5 | *Do you …? Are you …?* |
| `wh-question` | c1-l5 | *What / How do you …?* |
| `frequency-adverb` | c1-l5 | *usually, often, sometimes* (position before the main verb) |
| `feel-adjective-because` | c1-l6 | *You feel worried because …* |
| `present-simple-vs-continuous` | c1-l7 | *I water plants every day / I am watering the garden these days* |
| `subject-verb-agreement` | c1-l7 | *he waters, people smile* |
| `like-ing` | c1-l7 | *I like talking to the bees.* |
| `past-simple` | c2 | (reserved) |
| `comparative-superlative` | c2 | (reserved) |
| `good-at-ing` | c2 | (reserved) |
| `present-perfect` | c3 | (reserved) |
| `going-to` | c3 | (reserved) |
| `have-to` | c3 | (reserved) |
| `passive` | c4 | (reserved) |
| `modal-prediction` | c4 | (reserved) |
| `conditional-1` | c5 | (reserved) |
| `conditional-2` | c5 | (reserved) |
| `should-could-advice` | c5 | (reserved) |
| `relative-clause` | c5 | (reserved) |
| `past-continuous` | c6 | (reserved) |
| `present-perfect-continuous` | c6 | (reserved) |
| `reported-speech` | c6 | (reserved) |

---

## Chapter 1 lessons in full

Each lesson uses the same fields in the same order so D2 can turn it into typed data. Game items for each lesson are in **Chapter 1 game items** below.

### c1-l1 · Welcome to the Isles

- **id:** `c1-l1`
- **Title (JA):** ようこそ、島へ
- **Scene:** `{{player}}` arrives on Seedling Isle and meets `{{companion}}`, a small AI partner who is unsure about humans.
- **CEFR can-do:** I can say hello, say where I am from and what I do, and ask the same questions. (A1–A2 social language)
- **Grammar:** *be* in the present: *I am / I'm*, *You are*, *Are you …?*, *Where are you from?*; *a / an* + job (*a trainee*).
- **Vocab (14):**

| id | English | Japanese |
|---|---|---|
| `v-hello` | hello | こんにちは |
| `v-welcome` | welcome | ようこそ |
| `v-name` | name | 名前 |
| `v-meet` | meet | 会う |
| `v-nice` | nice | うれしい・すてきな |
| `v-friend` | friend | 友達 |
| `v-partner` | partner | パートナー・相棒 |
| `v-island` | island | 島 |
| `v-town` | town | 町 |
| `v-today` | today | 今日 |
| `v-morning` | morning | 朝 |
| `v-trainee` | trainee | 研修生 |
| `v-consultant` | consultant | コンサルタント |
| `v-career` | career | キャリア（人生と仕事の道） |

- **Key phrases (5):**

| English | Japanese |
|---|---|
| Hello! My name is ___. *(learner says her own name; not a say-it target)* | こんにちは！私の名前は〇〇です。 |
| Nice to meet you. | はじめまして。会えてうれしいです。 |
| I'm from Japan. | 日本から来ました。 |
| Where are you from? | どこの出身ですか？ |
| I'm a trainee career consultant. | 私はキャリアコンサルタントの研修生です。 |

- **Pronunciation focus:** word stress: **ca-REER** (not キャ-リア), **con-SUL-tant**, **TRAI-nee**. Silent *s* in *island* (/ˈaɪlənd/). /l/ in *hello* (tongue touches the top of the mouth).
- **Games:** `say-it`, `leaf-match`
- **Career concept (easy English):** A career is not only a job. It is your whole life road: study, work, family and hobbies. A career consultant helps people think about their work and life. In Japan, キャリアコンサルタント is a national qualification (国家資格) since April 2016.
- **Reuses from previous lesson:** none (first step).
- **New this lesson:** greetings and self-introduction (name, where from, what you do), with *be*.

### c1-l2 · Opening the Office

- **id:** `c1-l2`
- **Title (JA):** 相談室をひらこう
- **Scene:** `{{player}}` and `{{companion}}` set up `{{office}}` at a tiny wooden desk in a corner of the greenhouse in `{{town}}`.
- **CEFR can-do:** I can describe a room and say where things are, using simple words.
- **Grammar:** *There is / There are* + place prepositions (*in, on, next to, near, by*); plural *-s*; adjective after *be*.
- **Vocab (14):**

| id | English | Japanese |
|---|---|---|
| `v-office` | office | 事務所・相談室 |
| `v-room` | room | 部屋 |
| `v-desk` | desk | 机 |
| `v-chair` | chair | いす |
| `v-window` | window | 窓 |
| `v-door` | door | ドア |
| `v-plant` | plant | 植物 |
| `v-sign` | sign | 看板 |
| `v-small` | small | 小さい |
| `v-big` | big | 大きい |
| `v-bright` | bright | 明るい |
| `v-quiet` | quiet | 静かな |
| `v-safe` | safe | 安全な・安心な |
| `v-next-to` | next to | 〜の隣に |

- **Key phrases (5):**

| English | Japanese |
|---|---|
| This is our office. | ここが私たちの相談室です。 |
| There is a desk next to the window. | 窓の隣に机があります。 |
| There are two chairs. | いすが2つあります。 |
| The room is small but bright. | 部屋は小さいけれど明るいです。 |
| It's a quiet, safe place. | 静かで安心できる場所です。 |

- **Pronunciation focus:** voiced *th* /ð/ in *this, that, there* (tongue between the teeth, not ザ). No extra vowel at the end: *desk* (not デスク), *sign*, *plant*.
- **Games:** `leaf-match`, `sentence-garden` (first time)
- **Career concept (easy English):** Before you talk, make a good place. The room is quiet and private. The client feels safe. The consultant keeps the client's story secret (守秘義務). This is part of the first process step, 相談場面の設定 (setting up the consultation).
- **Reuses from previous lesson:** greetings and self-introduction (`{{companion}}` introduces itself to the desk; `{{player}}` introduces the office), with *be*.
- **New this lesson:** describing places and things (*There is / There are*, prepositions of place, simple adjectives).

### c1-l3 · First Client (a shy rabbit)

- **id:** `c1-l3`
- **Title (JA):** はじめての相談者
- **Scene:** Clover, a shy rabbit, peeks in holding a paper bag of flour. `{{companion}}` hides behind a plant.
- **CEFR can-do:** I can welcome a visitor and ask simple polite questions.
- **Grammar:** *can / could* for polite requests and offers: *How can I help you?*, *Could you tell me a little more?*; *please* + imperative (*Please come in. Please have a seat.*)
- **Vocab (12):**

| id | English | Japanese |
|---|---|---|
| `v-client` | client | 相談者・クライアント |
| `v-help` | help | 助ける・手伝う |
| `v-worry` | worry | 心配ごと |
| `v-problem` | problem | 問題 |
| `v-question` | question | 質問 |
| `v-ask` | ask | たずねる |
| `v-tell` | tell | 話す・伝える |
| `v-seat` | seat | 座席（have a seat = お座りください） |
| `v-shy` | shy | 恥ずかしがりの |
| `v-polite` | polite | ていねいな |
| `v-kind` | kind | やさしい |
| `v-first-time` | first time | 初めて |

- **Key phrases (6):**

| English | Japanese |
|---|---|
| Hello. Please come in. | こんにちは。どうぞお入りください。 |
| Please have a seat. | どうぞお座りください。 |
| Is this your first time here? | ここは初めてですか？ |
| How can I help you today? | 今日はどうされましたか？（どのようにお手伝いできますか？） |
| Could you tell me a little more? | もう少し教えてもらえますか？ |
| Take your time. | ゆっくりで大丈夫ですよ。 |

- **Pronunciation focus:** linking: *Can I* → "ca-nai", *help you* → "hel-pyu", *Could you* → "cu-dju". Intonation: yes/no question rises ↗ (*Is this your first time here?*), Wh-question falls ↘ (*How can I help you today?*).
- **Games:** `say-it`, `session-choices` (first time), `leaf-match`
- **Career concept (easy English):** The first minutes are very important. The consultant smiles, says hello and explains, "This is your time." Trust between client and consultant is called **rapport** (ラポール). Rapport starts here.
- **Reuses from previous lesson:** describing the office (offering the seat by the plants), plus greetings and self-introduction (*Welcome to `{{office}}`. I'm `{{player}}`.*).
- **New this lesson:** polite questions and session opening (*How can I help you today? Could you …? Please have a seat.*).

### c1-l4 · Just Listen

- **id:** `c1-l4`
- **Title (JA):** まずは聴こう
- **Scene:** Same afternoon, mint tea. Clover tells a small worry. `{{companion}}` wants to give answers fast; `{{player}}` shows it how to just listen.
- **CEFR can-do:** I can show that I understand, using short reactions while another person talks.
- **Grammar:** *sound* + adjective (*That sounds hard.*); short fixed responses (*I see. Mm-hm. And then? Really?*)
- **Vocab (13):**

| id | English | Japanese |
|---|---|---|
| `v-listen` | listen | 聴く |
| `v-hear` | hear | 聞こえる・聞く |
| `v-understand` | understand | 理解する |
| `v-story` | story | 話 |
| `v-hard` | hard | 大変な |
| `v-difficult` | difficult | 難しい |
| `v-really` | really | 本当に |
| `v-nod` | nod | うなずく |
| `v-smile` | smile | ほほえむ |
| `v-voice` | voice | 声 |
| `v-eye-contact` | eye contact | アイコンタクト |
| `v-rapport` | rapport | ラポール（信頼関係） |
| `v-active-listening` | active listening | 傾聴 |

- **Key phrases (6):**

| English | Japanese |
|---|---|
| I see. | なるほど。 |
| Mm-hm. And then? | ええ。それで？ |
| Really? Please go on. | そうなんですね。続けてください。 |
| That sounds hard. | それは大変ですね。 |
| I understand. | わかります。 |
| Thank you for your story. | お話ししてくださってありがとうございます。 |

- **Pronunciation focus:** warm falling intonation on *I see ↘* and *That sounds hard ↘* (a flat or rising tone sounds cold or surprised). /l/ vs /r/: *listen*, *really* (r: lips round, tongue does not touch).
- **Games:** `say-it` (speaking-heavy: shadow backchannels with the right tone), `session-choices` (choose listen vs advise)
- **Career concept (easy English):** Active listening (傾聴) means: listen with your whole body. Look at the client (eye contact), use a kind voice, nod, and stay on the client's topic. In Ivey's micro-skills this is called 「かかわり行動」 (attending behaviour). Short words like "I see" and "Mm-hm" tell the client, "Please talk more." (はげまし / minimal encouragers). Silence is also listening. Do not give advice too fast.
- **Reuses from previous lesson:** polite questions from c1-l3 (*Could you tell me about yesterday?*).
- **New this lesson:** active listening and backchannelling (*I see. Mm-hm. That sounds hard. And then?*).

### c1-l5 · Open the Door

- **id:** `c1-l5`
- **Title (JA):** 心のドアをひらく質問
- **Scene:** `{{companion}}` draws two doors on the greenhouse glass: a small YES/NO door and a big round WHAT/HOW door. Clover answers more when the big door opens.
- **CEFR can-do:** I can ask simple questions about daily life and ask for more information.
- **Grammar:** present simple questions: closed *Do you …? / Are you …?* vs open *What …? / How …?*; frequency adverbs (*usually, often, sometimes*); imperative *Tell me more about …*
- **Vocab (12):**

| id | English | Japanese |
|---|---|---|
| `v-open-question` | open question | 開かれた質問 |
| `v-closed-question` | closed question | 閉ざされた質問 |
| `v-answer` | answer | 答え・答える |
| `v-more` | more | もっと |
| `v-example` | example | 例 |
| `v-detail` | detail | 詳しいこと |
| `v-usually` | usually | ふだん |
| `v-often` | often | よく |
| `v-sometimes` | sometimes | ときどき |
| `v-every-day` | every day | 毎日 |
| `v-weekend` | weekend | 週末 |
| `v-free-time` | free time | 自由な時間 |

- **Key phrases (6):**

| English | Japanese |
|---|---|
| Do you like baking? *(closed)* | パン作りは好きですか？（閉ざされた質問） |
| What do you like about baking? *(open)* | パン作りのどんなところが好きですか？（開かれた質問） |
| What do you usually do on weekends? *(open)* | 週末はふだん何をしますか？ |
| How do you feel about that? *(open)* | それについてどう感じますか？ |
| Tell me more about that. | もう少し詳しく教えてください。 |
| Can you give me an example? | 例を教えてもらえますか？ |

- **Pronunciation focus:** reductions: *Do you* → /dəjə/, *What do you* → "wha-da-ya". Linking: *Tell me more about it* → "tel-me-mo-ra-bou-tit". Stress the question word: **WHAT** do you like?
- **Games:** `sentence-garden` (build open questions; fix question errors), `session-choices` (pick the open question)
- **Career concept (easy English):** A **closed question** (閉ざされた質問) gets "yes" or "no". It checks facts. An **open question** (開かれた質問) starts with *What* or *How*. It invites a story. Use both. Be careful with *Why …?*: it can sound like blame. Try *What happens when …?* instead.
- **Reuses from previous lesson:** active listening (backchannels between answers: *I see. And then?*).
- **New this lesson:** open vs closed questions (*What / How / Tell me more* vs *Do / Are / Is*).

### c1-l6 · Feelings Garden

- **id:** `c1-l6`
- **Title (JA):** 気持ちの庭
- **Scene:** The greenhouse garden beds; each flower has a feeling word on a tag. Clover finds two feelings at once (nervous and excited). `{{companion}}` learns that two feelings can live together.
- **CEFR can-do:** I can name common feelings and say back a person's feeling and its reason.
- **Grammar:** *feel* + adjective + *because* + clause: *You feel nervous because the work is new.*; *at / about* + noun (*lonely at work, worried about work*)
- **Vocab (14):**

| id | English | Japanese |
|---|---|---|
| `v-feeling` | feeling | 気持ち |
| `v-happy` | happy | うれしい |
| `v-sad` | sad | 悲しい |
| `v-angry` | angry | 怒っている |
| `v-worried` | worried | 心配している |
| `v-nervous` | nervous | 緊張している |
| `v-calm` | calm | 落ち着いている |
| `v-tired` | tired | 疲れている |
| `v-lonely` | lonely | さびしい |
| `v-excited` | excited | わくわくしている |
| `v-proud` | proud | 誇らしい |
| `v-confused` | confused | 混乱している |
| `v-relieved` | relieved | ほっとしている |
| `v-because` | because | なぜなら・〜だから |

- **Key phrases (5):**

| English | Japanese |
|---|---|
| How do you feel today? | 今日はどんな気持ちですか？ |
| You feel nervous because talking to customers is new. | お客さんと話すのが初めてなので、緊張しているのですね。 |
| You feel lonely at work. | 職場でさびしく感じているのですね。 |
| It's OK to feel nervous. | 緊張するのは自然なことですよ。 |
| I'm happy for you. | よかったですね（私もうれしいです）。 |

- **Pronunciation focus:** /l/ vs /r/: *lonely, relieved, really, worried*. /v/ vs /b/: *nervous, relieved* (top teeth on the bottom lip for v). Word stress: **NER-vous**, **LONE-ly**, re-**LIEVED**, con-**FUSED**. Adjectives in *-ed* end softly: *tired* /taɪərd/, *worried* /ˈwɜːrid/ (no extra vowel).
- **Games:** `leaf-match` (feeling word ↔ picture), `sentence-garden` (fill the gap / fix: *You feel ___ because ___*), `say-it` (say the reflection with a kind voice)
- **Career concept (easy English):** **Reflecting feelings** (感情の反映) means: say the client's feeling back in simple words. The client thinks, "You understand me." Carl Rogers called this **empathic understanding** (共感的理解): feel the client's world "as if" it is your own, but do not lose yourself.
- **Reuses from previous lesson:** open questions (*How do you feel when …? What is the hardest part?*).
- **New this lesson:** emotion words and empathy: reflecting a feeling (*You feel ___ because ___*).

### c1-l7 · The Robot Who Wants a New Job

- **id:** `c1-l7`
- **Title (JA):** 新しい仕事がほしいロボット
- **Scene:** Gearwell, an old wooden garden-watering robot with a copper watering can for a hand, sits very carefully on the client chair (it creaks). He has watered the same garden for thirty years and now feels bored. `{{companion}}` is surprised: a robot with feelings, like itself.
- **CEFR can-do:** I can talk about jobs, what people like and dislike, and what is happening these days.
- **Grammar:** present simple (habits, facts: *I water plants every day.*) vs present continuous (now / these days: *These days I am watering the same garden.*); *he/she* + verb-*s*; *like / don't like* + *-ing* (*I like talking to the bees.*)
- **Vocab (14):**

| id | English | Japanese |
|---|---|---|
| `v-job` | job | 仕事（職） |
| `v-work` | work | 働く・仕事 |
| `v-water` | water (verb) | 水をやる |
| `v-watering-can` | watering can | じょうろ |
| `v-garden` | garden | 庭 |
| `v-gardener` | gardener | 庭師 |
| `v-bee` | bee | ハチ |
| `v-bored` | bored | 退屈している |
| `v-cook` | cook | 料理人 |
| `v-nurse` | nurse | 看護師 |
| `v-mail-carrier` | mail carrier | 郵便配達員 |
| `v-skill` | skill | スキル・技能 |
| `v-change` | change | 変える・変化 |
| `v-these-days` | these days | 最近 |

- **Key phrases (6):**

| English | Japanese |
|---|---|
| What do you do? | お仕事は何をされていますか？ |
| I water plants every day. | 毎日、植物に水をやっています。（習慣＝現在形） |
| These days I'm watering the same garden. | 最近は同じ庭に水をやっています。（最近＝現在進行形） |
| What are you doing these days? | 最近は何をしていますか？ |
| What do you like about your work? | 仕事のどんなところが好きですか？ |
| I like talking to the bees, but I don't like standing in one place. | ハチと話すのは好きですが、一か所に立っているのは好きではありません。 |

- **Pronunciation focus:** *-ing* ends in /ŋ/ (not イング-u): *watering, talking, standing*. *work* /wɜːrk/ vs *walk* /wɔːk/. /w/ + /ɔː/ in *water* (not ウォーター with a strong t; American /ˈwɔːtər/ often has a soft "d"-like t).
- **Games:** `sentence-garden` (gap + fix: present simple vs continuous), `leaf-match` (jobs and garden words), `session-choices` (respond without judging)
- **Career concept (easy English):** Accept the client as they are. Do not judge ("A robot can't change jobs!"). Rogers called this **unconditional positive regard** (無条件の肯定的配慮). Also: a job is one part of a career. Gearwell's likes (plants, bees, walking, talking) are clues for his next step (this leads to 自己理解, Chapter 2; Gearwell returns in Chapter 4).
- **Reuses from previous lesson:** emotion words and empathy (*You feel bored because you stand in one place all day.*), plus open questions.
- **New this lesson:** jobs and likes/dislikes, with present simple (habits: *I water plants every day*) vs present continuous (now / these days: *I am feeling bored*).

### c1-l8 · Session Day (finale)

- **id:** `c1-l8`
- **Title (JA):** セッションデー（第1章フィナーレ）
- **Scene:** Morning, the greenhouse is clean and bright. Bramble, a young hedgehog with a mail bag that is too big for him, wants to join the island mail team but worries he is too slow. `{{companion}}` helps for the first time. After it: promotion ceremony to **Assistant Consultant**, the desk moves into a real office room, Riverbend opens, `bonus-c1` unlocks (story details in storyline.md).
- **CEFR can-do:** I can hold a short, simple conversation from hello to goodbye: welcome, listen, ask, reflect a feeling, talk about work and close.
- **Grammar:** review of c1-l1 … c1-l7 only. Two closing chunks are learned as whole phrases (no new grammar): *So, you feel …* and *See you next time.*
- **Vocab (8 new + review):** the finale `leaf-match` deck is 100% review. New words are only those needed to close a session:

| id | English | Japanese |
|---|---|---|
| `v-session` | session | 面談・セッション |
| `v-summary` | summary | まとめ |
| `v-step` | step | 一歩・段階 |
| `v-next-time` | next time | 次回 |
| `v-together` | together | 一緒に |
| `v-practice` | practice | 練習する |
| `v-promotion` | promotion | 昇進 |
| `v-assistant` | assistant | アシスタント |

- **Key phrases (6):**

| English | Japanese |
|---|---|
| Good morning! Please have a seat by the window. | おはようございます！窓のそばの席へどうぞ。 |
| How can I help you today? | 今日はどうされましたか？ |
| What do you like about mail work? | 郵便の仕事のどんなところが好きですか？ |
| What are you doing these days to practice? | 最近はどんな練習をしていますか？ |
| So, you feel worried because you are slow. | つまり、自分が遅いので心配なのですね。 |
| Thank you for coming. See you next time. | 来てくださってありがとうございます。また次回。 |

- **Pronunciation focus:** sentence rhythm: stress the content words (*THANK you for COMing*). Unvoiced *th* /θ/ in *thank you* (not サンキュー). Voiced *th* /ð/ review in *together*, *these days*.
- **Games:** all four, as **4 rounds in this order**: `leaf-match` → `say-it` → `session-choices` → `sentence-garden` (games.md section 7; `finaleSegment` 1–4).
  1. `leaf-match`: warm-up, review leaves from l1–l7.
  2. `say-it`: the session's spoken lines from greeting to goodbye (opening, listening, open question, these-days question, summary, goodbye). The summary and goodbye are folded into this round as its last two items.
  3. `session-choices`: Bramble's session, all four skills scored.
  4. `sentence-garden`: build the reflection, fix a job sentence.
- **Career concept (easy English):** A simple session has an order: welcome → listen → ask → reflect the feeling → summarize (要約) → goodbye and a next time. Be honest and real; if you do not understand, ask again. Rogers called this **congruence** (自己一致). Chapter 1 = the first official process step, 相談場面の設定 (setting up the consultation and building rapport).
- **Reuses from previous lesson:** everything from c1-l1 … c1-l7.
- **New this lesson:** none (the finale combines all seven skills, as in storyline.md).

---

## Chapter 1 game items

Compact source for the typed content files. Field names map onto the games.md schemas (3.4 say-it, 4.4 leaf-match, 5.4 session-choices, 6.4 sentence-garden). `why_ja` and `clientReaction` for session choices are written at D2/D5 from the tags given here; story wording follows storyline.md.

### Item counts per lesson per game

| Lesson | `say-it` | `leaf-match` (pairs) | `session-choices` (turns) | `sentence-garden` (order / gap / fix) |
|---|---|---|---|---|
| c1-l1 | 6 | 8 | — | — |
| c1-l2 | — | 8 | — | 6 (3 / 0 / 3) |
| c1-l3 | 6 | 6 | 5 | — |
| c1-l4 | 6 | — | 5 | — |
| c1-l5 | — | — | 5 | 6 (3 / 0 / 3) |
| c1-l6 | 5 | 8 | — | 6 (0 / 3 / 3) |
| c1-l7 | — | 8 | 5 | 7 (0 / 3 / 4) |
| c1-l8 | 8 | 8 | 6 | 6 (2 / 1 / 3) |
| **Total** | **31** (need ≥20 ✓) | **46** | **26** (need ≥25 ✓) | **31** items, **16 fix** (need ≥14 ✓) |

Rounds per lesson = number of games listed: l1 2, l2 2, l3 3, l4 2, l5 2, l6 3, l7 3, l8 4 (total 21 rounds).

### say-it items

Rules: no tokens, 2–12 words, numbers as words, `accept` for natural variants.

| id | text | accept | vocabIds |
|---|---|---|---|
| `c1-l1-say-01` | Hello, nice to meet you. | Hello. Nice to meet you. | v-hello, v-nice, v-meet |
| `c1-l1-say-02` | I'm from Japan. | I am from Japan. | — |
| `c1-l1-say-03` | Where are you from? | — | — |
| `c1-l1-say-04` | I'm a trainee career consultant. | I am a trainee career consultant. | v-trainee, v-career, v-consultant |
| `c1-l1-say-05` | Welcome to the island. | — | v-welcome, v-island |
| `c1-l1-say-06` | Good morning, my friend. | Good morning, friend. | v-morning, v-friend |
| `c1-l3-say-01` | Hello. Please come in. | — | v-hello |
| `c1-l3-say-02` | Please have a seat. | — | v-seat |
| `c1-l3-say-03` | How can I help you today? | — | v-help, v-today |
| `c1-l3-say-04` | Is this your first time here? | — | v-first-time |
| `c1-l3-say-05` | Could you tell me a little more? | Can you tell me a little more? | v-tell, v-more |
| `c1-l3-say-06` | Take your time. | — | — |
| `c1-l4-say-01` | I see. | — | — |
| `c1-l4-say-02` | I see. And then? | — | — |
| `c1-l4-say-03` | That sounds hard. | That sounds difficult. | v-hard |
| `c1-l4-say-04` | I understand. | — | v-understand |
| `c1-l4-say-05` | Really? Please go on. | — | v-really |
| `c1-l4-say-06` | Thank you for your story. | — | v-story |
| `c1-l6-say-01` | How do you feel today? | — | v-today |
| `c1-l6-say-02` | You feel nervous because it is new. | You feel nervous because it's new. | v-nervous, v-because |
| `c1-l6-say-03` | You feel lonely at work. | — | v-lonely |
| `c1-l6-say-04` | It's OK to feel nervous. | It is OK to feel nervous. | v-nervous |
| `c1-l6-say-05` | You feel excited because you love baking. | — | v-excited, v-because |
| `c1-l8-say-01` | Good morning, nice to meet you. | — | v-morning, v-meet |
| `c1-l8-say-02` | Please have a seat by the window. | — | v-seat, v-window |
| `c1-l8-say-03` | How can I help you today? | — | v-help |
| `c1-l8-say-04` | I see. That sounds hard. | — | v-hard |
| `c1-l8-say-05` | What do you like about mail work? | — | v-work |
| `c1-l8-say-06` | What are you doing these days to practice? | — | v-these-days, v-practice |
| `c1-l8-say-07` | So, you feel worried because you are slow. | So you feel worried because you're slow. | v-worried, v-because |
| `c1-l8-say-08` | Thank you for coming. See you next time. | — | v-next-time |

Note: `c1-l4-say-01`/`-02` are very short; the games planner may merge them or use them as tone-only practice. "Mm-hm" is taught in phrases but is not a speech target (recognizers do not transcribe it reliably).

### leaf-match decks

| Lesson | mode | Pairs (item ids `<lessonId>-leaf-01 … nn` in this order) |
|---|---|---|
| c1-l1 | `en-ja` | v-hello, v-welcome, v-name, v-friend, v-partner, v-island, v-town, v-career |
| c1-l2 | `picture-word` | v-office, v-room, v-desk, v-chair, v-window, v-door, v-plant, v-sign (pictures `pic/<lemma>`, original art) |
| c1-l3 | `en-ja` | v-client, v-help, v-worry, v-problem, v-question, v-shy |
| c1-l6 | `picture-word` | v-happy, v-sad, v-angry, v-worried, v-nervous, v-tired, v-lonely, v-excited (pictures `pic/feel-<lemma>`) |
| c1-l7 | `audio-word` | v-job, v-water, v-watering-can, v-garden, v-gardener, v-bee, v-bored, v-mail-carrier |
| c1-l8 | `en-ja` (review) | v-consultant, v-desk, v-client, v-listen, v-open-question, v-nervous, v-job, v-these-days |

Vocab not in a leaf deck is practised through `vocabIds` in the other games and appears in Ch2 review decks.

### session-choices turns

Format per turn: client line (JA) · then replies **a / b / c** with quality and tags. Exactly one `best`, at least one `poor`.

**c1-l3** · `client-clover` · scoredSkills: `rapport`
- `c1-l3-ses-01` Clover: "H-hello… Is this the career office?" (こ、こんにちは…ここはキャリア相談室ですか？)
  - a best `rapport`: "Yes, it is. Welcome! Please come in."
  - b good `rapport` / too-casual: "Yes."
  - c poor / too-casual: "What do you want?"
- `c1-l3-ses-02` Clover: (stands by the door, ears down) "Um…" (えっと…)
  - a best `rapport`: "Please have a seat. This chair is for you."
  - b good / too-casual: "Sit there."
  - c poor / judging: "Why are you so quiet?"
- `c1-l3-ses-03` Clover: "I'm Clover." (クローバーです。)
  - a best `rapport`: "Nice to meet you, Clover. I'm a career consultant."
  - b good / too-casual: "OK, Clover."
  - c poor / talking-about-self: "I am very busy today. Please be quick."
- `c1-l3-ses-04` Clover: "I don't know what to say." (何を話せばいいかわからなくて。)
  - a best `rapport`: "It's OK. Take your time."
  - b good `rapport`: "It's OK. Can you tell me your worry?"
  - c poor / advice-too-soon: "Talk more, please. It's easy."
- `c1-l3-ses-05` Clover: "I… I have a small worry." (小さな心配ごとがあって…)
  - a best `rapport`: "Could you tell me a little more?"
  - b good `rapport`: "OK. How can I help?"
  - c poor / judging: "Small worries are not a problem."

**c1-l4** · `client-clover` · scoredSkills: `rapport`, `active-listening`
- `c1-l4-ses-01` Clover: "I start work at the bakery next week." (来週からパン屋で働きます。)
  - a best `active-listening`: "I see. Please go on."
  - b good `active-listening`: "Mm-hm."
  - c poor / talking-about-self: "I love bread too! My favourite is melon bread."
- `c1-l4-ses-02` Clover: "I'm shy. Talking to customers is scary." (人見知りで、お客さんと話すのがこわいんです。)
  - a best `active-listening`: "That sounds hard."
  - b good `active-listening`: "I see."
  - c poor / advice-too-soon: "It's easy! Just smile."
- `c1-l4-ses-03` Clover: "Yesterday I said 'Good morning' to a duck. My voice was very small." (昨日アヒルに「おはよう」と言ったけど、声がとても小さくて。)
  - a best `active-listening`: "Mm-hm. And then?"
  - b good `active-listening`: "Really?"
  - c poor / changing-topic: "Ducks are funny animals!"
- `c1-l4-ses-04` Clover: "The duck didn't hear me." (アヒルには聞こえませんでした。)
  - a best `active-listening`: "I see. That sounds difficult."
  - b good `active-listening`: "Uh-huh."
  - c poor / advice-too-soon: "Speak louder next time."
- `c1-l4-ses-05` Clover: "And then I dropped a bun." (それからパンを落としてしまって。)
  - a best `active-listening`: "I understand. Please go on."
  - b good `active-listening`: "Oh, I see."
  - c poor / judging: "That is a big mistake."

**c1-l5** · `client-clover` · scoredSkills: `rapport`, `active-listening`, `open-question`
- `c1-l5-ses-01` Clover: "I like baking." (パン作りが好きです。)
  - a best `open-question`: "What do you like about baking?"
  - b good / closed-question: "Do you bake every day?"
  - c poor / judging: "Baking is easy."
- `c1-l5-ses-02` Clover: "I like the smell in the morning." (朝のにおいが好きなんです。)
  - a best `open-question`: "Tell me more about the morning."
  - b good / closed-question: "I see. Is it a nice smell?"
  - c poor / talking-about-self: "I don't like mornings."
- `c1-l5-ses-03` Clover: "The bakery is quiet before customers come." (お客さんが来る前のパン屋は静かなんです。)
  - a best `open-question`: "How do you feel in the quiet time?"
  - b good / closed-question: "Mm-hm. Is it a big bakery?"
  - c poor / ignoring-feeling: "Customers are not scary."
- `c1-l5-ses-04` Clover: "Then customers come… and I don't talk." (それからお客さんが来ると…話せなくて。)
  - a best `open-question`: "What happens when customers come?"
  - b good / closed-question: "Do you say hello?"
  - c poor / judging: "Why don't you talk?"
- `c1-l5-ses-05` Clover: "I'm not sure." (よくわかりません。)
  - a best `open-question`: "Can you give me an example?"
  - b good / closed-question: "Are you OK?"
  - c poor / changing-topic: "OK. Next question."

**c1-l7** · `client-gearwell` · scoredSkills: `rapport`, `active-listening`, `open-question`, `empathy`
- `c1-l7-ses-01` Gearwell: "I water plants. Every day. For thirty years." (植物に水をやっています。毎日。30年間。)
  - a best `active-listening`, `open-question`: "I see. What are you doing these days?"
  - b good / closed-question: "Thirty years! Do you like it?"
  - c poor / judging: "Robots can't change jobs."
- `c1-l7-ses-02` Gearwell: "These days I am watering the same garden. I am feeling bored." (最近は同じ庭に水をやっています。退屈しています。)
  - a best `empathy`: "You feel bored because the work is the same every day."
  - b good `active-listening`: "That sounds hard."
  - c poor / judging: "Bored? But you have a job!"
- `c1-l7-ses-03` Gearwell: "Is that strange for a robot?" (ロボットなのに変でしょうか？)
  - a best `empathy`, `rapport`: "No, it's not strange. Your feelings are OK."
  - b good `rapport`: "Many people feel bored too."
  - c poor / judging: "A little strange, yes."
- `c1-l7-ses-04` Gearwell: "I like plants. I like talking to the bees." (植物が好きです。ハチと話すのも好きです。)
  - a best `open-question`: "What do you like about talking to the bees?"
  - b good `active-listening`: "I see. You like bees."
  - c poor / changing-topic: "Bees are dangerous."
- `c1-l7-ses-05` Gearwell: "I don't like standing in one place. Maybe a job with walking?" (一か所に立っているのは好きじゃない。歩く仕事がいいかな？)
  - a best `active-listening`: "So you're looking for a job with walking. Let's think about it together."
  - b good `rapport`: "That's a good start."
  - c poor / judging: "Watering is your only skill."

**c1-l8** · `client-bramble` · scoredSkills: `rapport`, `active-listening`, `open-question`, `empathy` (round 3 of the finale)
- `c1-l8-ses-01` Bramble: (holding a big mail bag) "Good morning… Is this the office?" (おはようございます…ここが相談室ですか？)
  - a best `rapport`: "Good morning! Yes, please come in and have a seat."
  - b good / too-casual: "Yes."
  - c poor / judging: "You are late."
- `c1-l8-ses-02` Bramble: "I want to join the mail team. But I'm slow. My legs are short." (郵便チームに入りたいけど、足が短くて遅いんです。)
  - a best `active-listening`: "I see. That sounds hard."
  - b good `active-listening`: "Mm-hm."
  - c poor / advice-too-soon: "Then try a different job."
- `c1-l8-ses-03` Bramble: "Yes… I worry a lot." (はい…とても心配で。)
  - a best `open-question`: "What do you like about mail work?"
  - b good / closed-question: "Do you like mail work?"
  - c poor / ignoring-feeling: "Don't worry about it!"
- `c1-l8-ses-04` Bramble: "I like carrying happy news. People smile when letters come." (うれしい知らせを運ぶのが好き。手紙が届くとみんな笑顔になるんです。)
  - a best `empathy`: "You feel worried because you are slow, but you feel happy when people smile."
  - b good `active-listening`: "That's nice."
  - c poor / judging: "Fast animals are better for mail."
- `c1-l8-ses-05` Bramble: "Yes… exactly." (はい…そのとおりです。)
  - a best `open-question`: "What are you doing these days to practice?"
  - b good / closed-question: "Do you practice?"
  - c poor / changing-topic: "OK, that's all for today."
- `c1-l8-ses-06` Bramble: "I'm walking the hill road every morning. I know every house now!" (毎朝、丘の道を歩いています。もう全部の家を知ってるんです！)
  - a best `active-listening`: "So, you know every house. That is very useful for the mail team."
  - b good `active-listening`: "Wow, every morning!"
  - c poor / judging: "But you are still slow."

### sentence-garden items

Order items: tiles are punctuation-free, case-neutral (games.md 6.4). Fix items: the wrong word is **bold**; `errorIndex` is 0-based.

| id | mode | item | answer / correction | grammarTag |
|---|---|---|---|---|
| `c1-l2-sg-01` | order | There is a desk next to the window. | (answer) | `there-is-are` |
| `c1-l2-sg-02` | order | The room is small but bright. | (answer) | `be-verb` |
| `c1-l2-sg-03` | order | There are two chairs. | (answer) | `there-is-are` |
| `c1-l2-sg-04` | fix | There **is** two chairs. (errorIndex 1) | are · options: are, am, be | `there-is-are` |
| `c1-l2-sg-05` | fix | There **are** a desk next to the window. (errorIndex 1) | is · options: is, am, be | `there-is-are` |
| `c1-l2-sg-06` | fix | There are three **plant**. (errorIndex 3) | plants · options: plants, plant's, a plant | `plural-s` |
| `c1-l5-sg-01` | order | What do you usually do on weekends? | (answer) | `frequency-adverb` |
| `c1-l5-sg-02` | order | How do you feel about that? | (answer) | `wh-question` |
| `c1-l5-sg-03` | order | Tell me more about that. | (answer) | `imperative` |
| `c1-l5-sg-04` | fix | Do you **likes** your work? (errorIndex 2) | like · options: like, to like, liked | `yes-no-question` |
| `c1-l5-sg-05` | fix | What **does** you do on weekends? (errorIndex 1) | do · options: do, is, are | `wh-question` |
| `c1-l5-sg-06` | fix | **Are** you like baking? (errorIndex 0) | Do · options: Do, Is, Can | `yes-no-question` |
| `c1-l6-sg-01` | gap | You feel ___ because the work is new. | worried · options: worried, worry, worries | `feel-adjective-because` |
| `c1-l6-sg-02` | gap | You feel nervous ___ the work is new. | because · options: because, but, so | `feel-adjective-because` |
| `c1-l6-sg-03` | gap | You feel lonely ___ work. | at · options: at, on, to | `preposition-place` |
| `c1-l6-sg-04` | fix | You feel **worry** because the work is new. (errorIndex 2) | worried · options: worried, worries, worrier | `feel-adjective-because` |
| `c1-l6-sg-05` | fix | You **feels** lonely at work. (errorIndex 1) | feel · options: feel, to feel, felt | `feel-adjective-because` |
| `c1-l6-sg-06` | fix | You feel nervous **so** the work is new. (errorIndex 3) | because · options: because, and, but | `feel-adjective-because` |
| `c1-l7-sg-01` | gap | Gearwell ___ plants every day. | waters · options: waters, is watering, water | `present-simple-vs-continuous` |
| `c1-l7-sg-02` | gap | These days he ___ the same garden. | is watering · options: is watering, waters, water | `present-simple-vs-continuous` |
| `c1-l7-sg-03` | gap | I like ___ to the bees. | talking · options: talking, talk, talks | `like-ing` |
| `c1-l7-sg-04` | fix | Gearwell **water** plants every day. (errorIndex 1) | waters · options: waters, watering, is | `subject-verb-agreement` |
| `c1-l7-sg-05` | fix | I am **water** the same garden these days. (errorIndex 2) | watering · options: watering, waters, watered | `present-simple-vs-continuous` |
| `c1-l7-sg-06` | fix | I like **talk** to the bees. (errorIndex 2) | talking · options: talking, talks, talked | `like-ing` |
| `c1-l7-sg-07` | fix | What **do** you doing these days? (errorIndex 1) | are · options: are, does, is | `present-simple-vs-continuous` |
| `c1-l8-sg-01` | order | How can I help you today? | (answer) | `can-could-request` |
| `c1-l8-sg-02` | order | You feel worried because you are slow. | (answer) | `feel-adjective-because` |
| `c1-l8-sg-03` | gap | What ___ you doing these days to practice? | are · options: are, do, is | `present-simple-vs-continuous` |
| `c1-l8-sg-04` | fix | How can I **helps** you today? (errorIndex 3) | help · options: help, helping, helped | `can-could-request` |
| `c1-l8-sg-05` | fix | You feel happy because people **smiles**. (errorIndex 5) | smile · options: smile, smiling, smiled | `subject-verb-agreement` |
| `c1-l8-sg-06` | fix | I am **walk** the hill road every morning. (errorIndex 2) | walking · options: walking, walks, walked | `present-simple-vs-continuous` |

Distractor note: options like *liked / felt / watered* are wrong-form distractors only; they are never the answer before Ch2 (past simple).

### Chapter 1 totals

| Lesson | Vocab (new) | Phrases | Games | Speaking-heavy |
|---|---|---|---|---|
| c1-l1 | 14 | 5 | `say-it`, `leaf-match` | yes |
| c1-l2 | 14 | 5 | `leaf-match`, `sentence-garden` | no |
| c1-l3 | 12 | 6 | `say-it`, `session-choices`, `leaf-match` | yes |
| c1-l4 | 13 | 6 | `say-it`, `session-choices` | yes (heaviest) |
| c1-l5 | 12 | 6 | `sentence-garden`, `session-choices` | no |
| c1-l6 | 14 | 5 | `leaf-match`, `sentence-garden`, `say-it` | medium |
| c1-l7 | 14 | 6 | `sentence-garden`, `leaf-match`, `session-choices` | no |
| c1-l8 | 8 | 6 | all four (4 rounds) | yes |
| **Total** | **101** unique vocab ids | **45** | 21 rounds | |

---

## Later chapters outline

Lesson 8 of every chapter is "Session Day" (finale using all that chapter's skills) + promotion ceremony.

### Chapter 2 · Riverbend Village (A2+) · Self-understanding with Holland's RIASEC

- **Grammar:** past simple (regular/irregular, *Did you …?*), *enjoy / be good at* + -ing, comparatives & superlatives, *can / could* for ability.
- **Clients:** Ripple (river otter: tried five part-time jobs, "likes nothing"), Wren (Session Day). Clover sends a thank-you bun.
- **Theory:** Holland's six types (RIASEC) and the hexagon; people and work environments described with the same six types; a 2–3 letter code. RIASEC is a mirror, not a box.
- **Lessons:**
  1. River Welcome: *What did you do yesterday?* (past simple)
  2. When I Was Little: childhood likes (*What did you like as a child?*)
  3. Doers and Thinkers: Realistic & Investigative
  4. Creators and Helpers: Artistic & Social
  5. Persuaders and Organizers: Enterprising & Conventional
  6. The Hexagon Map: comparatives (*closer, more similar, the most*)
  7. Strengths Tree: *I'm good at …*, *I could … when I was …*
  8. Session Day: **Wren** (songbird) — everyone says "You should sing", but she is not sure what *she* likes → promotion to Junior Consultant

### Chapter 3 · Tidepool Harbor (B1) · Life roles with Super's life-career rainbow

- **Grammar:** present perfect (*Have you ever …? for / since*), *be going to*, *too much / not enough*, *have to / don't have to*; agreeing and disagreeing politely (group session).
- **Clients:** Clover returns (first returning client; her problem is time, not interests), Marlo (Session Day).
- **Theory:** Super's life-span, life-space theory; nine life roles (Super, 1980) and five life stages; the rainbow shows how much time and energy each role takes.
- **Lessons:**
  1. Many Hats: life roles (child, student, worker, citizen …)
  2. The Rainbow Chart: drawing your roles
  3. Tides of Life: the five life stages (present perfect: *I have finished school*)
  4. Time Pie: *too much / not enough* time
  5. Worker and Parent: two roles collide (*have to / don't have to*)
  6. Group Session: polite agreeing and disagreeing
  7. Balance Plan: *I'm going to …*
  8. Session Day: **Marlo** (sea turtle) — harbor master plus caring for his elderly mother; draws his rainbow and finds one small balance step → promotion to Consultant

### Chapter 4 · Circuit Grove (B1) · Understanding work and the future of work

- **Grammar:** simple passive (*is done by machines*), *will / might / may* for predictions, *need to*, *Have you tried …?*
- **Clients:** Gearwell returns (sensors now water automatically: reskilling), Ripple returns (wants a green job, plans a learning path), Kibi (Session Day).
- **Theory:** 仕事の理解 (job information: tasks, skills, conditions) and 自己啓発の支援 (trying things: job shadowing, internships, short courses); reskilling (リスキリング); green jobs. Labour-market facts must be checked at writing time (no fixed numbers in this outline).
- **Lessons:**
  1. Gears and Jobs: industries and job information
  2. How Work Changes: passive voice
  3. AI Helpers: *will / might* predictions
  4. Learning New Skills: reskilling, *need to*
  5. Green Jobs
  6. Job Hunt Map: reading a simple job ad
  7. Try It First: *Have you tried …?* (short experiences)
  8. Session Day: **Kibi** (delivery robot) — his route is changing because of new AI logistics; research how the work is changing and list skills that transfer → promotion to Senior Consultant

### Chapter 5 · Mistpeak Ridge (B1+) · Values and decisions with Schein's career anchors

- **Grammar:** first & second conditional, *should / could* for advice and options, verb + to-infinitive (*decide to, plan to*), relative clauses (*a job which …, a person who …*).
- **Clients:** Bramble returns (two job offers: lead the Seedling mail team or a delivery-drone project), Marlo returns (promotion means moving away from his mother), Hazel (Session Day). **Tansy** (young squirrel) is the trainee `{{player}}` mentors all chapter (not a client).
- **Theory:** Schein's eight career anchors (what you will not give up); decision-making support; simple, concrete goal setting.
- **Lessons:**
  1. What Matters Most: values words
  2. Eight Anchors I: competence, management, autonomy, security
  3. Eight Anchors II: entrepreneurial creativity, service, challenge, lifestyle
  4. Two Paths: pros and cons
  5. What If …?: first & second conditional
  6. Choosing Well: *should / could*, deciding
  7. Goal Steps: small, clear goals with a date (*I plan to … by …*)
  8. Session Day: **Hazel** (mountain goat) — mountain guide or cliff-school teacher? Name anchors, compare two paths, write one small clear goal; Tansy observes and helps → promotion to Lead Consultant

### Chapter 6 · Lantern Bay (B2−) · Action, change and chance with Krumboltz

- **Grammar:** past continuous + past simple (*I was working when …*), present perfect continuous, reported speech (*You said that …*), *I wish …*
- **Clients:** Wren returns (moved away and came back; a chance meeting opens a new path), Kibi (follow-up on his own new career), Hazel (guest speaker who now does both jobs), Clover (final client).
- **Theory:** planned happenstance (five skills), action plans (方策の実行), adapting to new work (新たな仕事への適応), follow-up and closing the process (相談過程の総括).
- **Lessons:**
  1. Lucky Surprises: chance events (*I was … when …*)
  2. Curiosity and Persistence
  3. Flexibility, Optimism and Risk-taking
  4. Action Plan: steps and timeline
  5. New Place, New Job: adapting (*I've been working …*)
  6. Follow-up Call: reported speech (*Last time you said that …*)
  7. Looking Back: summarizing the whole process
  8. Session Day: **Clover** (final client, returning from Ch1) — a storm has flooded her bakery; every skill from Ch1–6; she leads part of the talk herself and `{{companion}}` runs the follow-up alone → promotion to Certified Career Consultant

---

## Career theory notes

### 1. Counselling basics (カウンセリングの基礎)

- **Rapport (ラポール):** trust and a safe feeling between client and consultant. It comes first; without it, the client does not talk openly.
- **Active listening (傾聴):** listen to understand, not to answer. The 厚生労働省 mental-health portal explains 傾聴 with Rogers' three attitudes (below).
- **Ivey's micro-skills (アイビイのマイクロカウンセリング):** Allen Ivey organized skills that many counselling schools share into a hierarchy (階層表). The base is **attending behaviour (かかわり行動)**: eye contact, body language, voice, and staying on the client's topic, and the **basic listening sequence (基本的傾聴の連鎖)**: open and closed questions, encouraging (はげまし), paraphrasing (いいかえ), reflecting feelings (感情の反映) and summarizing (要約). The MHLW 能力評価 text lists かかわり行動 and 基本的傾聴の連鎖 as concrete techniques for building rapport.
- **Open vs closed questions (開かれた質問／閉ざされた質問):** closed = short answer (yes/no, a fact); open = *What / How*, lets the client talk freely.
- **Reflecting feelings (感情の反映):** say the client's feeling back (*You feel ___ because ___*).
- **Rogers' client-centred approach (来談者中心療法, Carl Rogers):** In 1957 Rogers proposed **six** conditions that are "necessary and sufficient" for personality change. Three are about the counsellor and are now called the **core conditions**:
  1. **Congruence (自己一致 / 純粋性):** be real and honest; do not pretend.
  2. **Unconditional positive regard (無条件の肯定的配慮 / 無条件の尊重):** accept the client without judging.
  3. **Empathic understanding (共感的理解):** understand the client's world "as if" it were your own.
  - Note: the label "core conditions" was not Rogers' own; it was popularized later by Truax and Carkhuff. Japanese translations vary (肯定的配慮 / 尊重, 自己一致 / 純粋性).

### 2. Holland's RIASEC (ホランドの六角形 / RIASEC)

John L. Holland: people and work environments can both be described by **six types**. A good match between person and environment is linked to satisfaction. A person's result is a 2–3 letter code (e.g. *SA*).

| Type | Easy English | Informal label | 日本語 (VPI/VRT) |
|---|---|---|---|
| Realistic | likes using tools, machines, outdoors | Doers | 現実的 |
| Investigative | likes thinking, science, solving puzzles | Thinkers | 研究的 |
| Artistic | likes creating, art, music, writing | Creators | 芸術的 |
| Social | likes helping, teaching, caring | Helpers | 社会的 |
| Enterprising | likes leading, selling, persuading | Persuaders | 企業的 |
| Conventional | likes order, data, clear rules | Organizers | 慣習的 |

- **Hexagon:** the order R–I–A–S–E–C goes around a hexagon. Neighbours are similar (e.g. S and E); opposites are least similar (e.g. S and R).
- In Japan, JIL's **VPI職業興味検査** (university students and adults) and **職業レディネス・テスト (VRT)** (junior/senior high school) measure these six areas.

### 3. Super's life-career rainbow (スーパーのライフ・キャリア・レインボー)

Donald E. Super, life-span, life-space theory; the rainbow diagram is from 1980. **Career = the combination of roles a person plays across life.** The width of each band shows how much time and energy goes into that role at each age.

- **Life roles (ライフロール):** Super's 1980 paper (*Journal of Vocational Behavior* 16, 282–298) says **nine major roles** describe most people's life space: child (子ども; also "son or daughter"), student (学生), leisurite (余暇人), citizen (市民), worker (職業人／労働者), spouse (配偶者; also "partner"), homemaker (家庭人), parent (親), pensioner (年金生活者). He also names **four theatres** where roles are played: home, community, school, workplace. Not everyone plays every role. Simplified rainbow drawings often show only some of the roles (commonly six: child, student, leisurite, citizen, worker, homemaker), which is why Japanese glossaries say "6–9 roles". **In-app, teach "nine roles (Super, 1980)" and draw any subset only as a simplified example.**
- **Life stages (ライフステージ), five:** Growth 成長期 (about 0–14), Exploration 探索期 (15–24), Establishment 確立期 (25–44), Maintenance 維持期 (45–64), Decline / Disengagement 衰退期／解放期 (65+). Age ranges are approximate and flexible; sources differ by a year.

### 4. Schein's career anchors (シャインのキャリア・アンカー)

Edgar H. Schein: a career anchor is the thing (ability, motive, value) you would **not give up** when making a career choice. **Eight anchors**; most people have one main anchor.

| Anchor | Easy English | 日本語 (MHLW ジョブ・カード講習テキスト H30.10 wording, via a secondary page) |
|---|---|---|
| Technical / Functional competence | I want to be an expert in my field. | 専門・職能的コンピタンス |
| General managerial competence | I want to lead people and be responsible for results. | 全般管理コンピタンス |
| Autonomy / Independence | I want to work my own way, with freedom. | 自律・独立 |
| Security / Stability | I want a safe, stable job. | 保障・安定 |
| Entrepreneurial creativity | I want to make my own new business or product. | 起業家的創造性 |
| Service / Dedication to a cause | I want to help people and society. | 奉仕・社会貢献 |
| Pure challenge | I want to beat very hard problems. | 純粋な挑戦 |
| Lifestyle | I want work that fits my whole life and family. | ライフスタイル |

- History (verified, Wikipedia "Edgar Schein", Career anchors section): Schein's original mid-1970s research found five anchors (autonomy/independence, security/stability, technical-functional competence, general managerial competence, entrepreneurial creativity). Follow-up studies in the 1980s added three (service or dedication to a cause, pure challenge, lifestyle), giving **eight**. Key book: *Career Anchors: Discovering Your Real Values* (1990). A 2008 study split entrepreneurship and creativity (nine constructs); this course uses the standard 8.

### 5. Krumboltz's planned happenstance (クランボルツの計画された偶発性理論)

Mitchell, Levin & Krumboltz (1999), "Planned Happenstance: Constructing Unexpected Career Opportunities", *Journal of Counseling & Development* 77, 115–124. Main idea: unplanned events are normal in careers. Instead of fearing them, people can **create and use** chance events. The counsellor helps the client build **five skills**:

| Skill | Easy English | 日本語 |
|---|---|---|
| Curiosity | Look for new things to learn. | 好奇心 |
| Persistence | Keep trying after a setback. | 持続性 |
| Flexibility | Change your ideas and plans when things change. | 柔軟性 |
| Optimism | Believe new chances can happen and you can reach them. | 楽観性 |
| Risk-taking | Act even when the result is not sure. | 冒険心 |

- Caution: the popular line "80% of a career is decided by chance" is often quoted in Japanese articles; this course does **not** state it as fact.

### 6. The career-consulting process in the Japanese qualification (キャリアコンサルティングのプロセス)

**Official list (primary source):** 職業能力開発促進法施行規則 別表第11の3の2, the curriculum for the キャリアコンサルタント養成講習 (current version effective 令和2年4月1日), lists under 「キャリアコンサルティングを行うために必要な技能」:

- **一 基本的な技能:** 1 カウンセリングの技能 / 2 グループアプローチの技能 / 3 キャリアシートの作成指導及び活用の技能 / 4 相談過程全体の進行の管理に関する技能
- **二 相談過程において必要な技能 (8 steps):**
  1. 相談場面の設定: set up the consultation, build rapport, agree what to work on
  2. 自己理解の支援: help the client understand themselves (interests, values, abilities)
  3. 仕事の理解の支援: help the client understand jobs and work
  4. 自己啓発の支援: help the client try real experiences (e.g. internships, job shadowing)
  5. 意思決定の支援: help the client decide
  6. 方策の実行の支援: help the client carry out the plan
  7. 新たな仕事への適応の支援: help the client adapt to the new job
  8. 相談過程の総括: review and close the whole process

**Commonly taught related model:** the six steps of career formation (キャリア形成の6ステップ): 自己理解 → しごと理解 → 啓発的経験 → 意思決定 → 方策の実行 → 新たな環境への適応 (MHLW technique-development report). Note the wording: 新たな**環境**への適応 here vs 新たな**仕事**への適応 in the 養成講習 list.

**Chapter ↔ official step mapping**

| Chapter | Step(s) |
|---|---|
| 1 | 1 相談場面の設定 (+ 基本的な技能: カウンセリングの技能) |
| 2 | 2 自己理解の支援 |
| 3 | deepens 2 自己理解の支援 (life roles); no separate official step |
| 4 | 3 仕事の理解の支援, 4 自己啓発の支援 |
| 5 | 5 意思決定の支援 |
| 6 | 6 方策の実行の支援, 7 新たな仕事への適応の支援, 8 相談過程の総括 |

**Qualification facts (verified):** キャリアコンサルタント has been a national qualification under 職業能力開発促進法 since 平成28年4月 (April 2016). It is a 名称独占 (title-protected) qualification with a duty of confidentiality (守秘義務); renewal every 5 years.

### To verify

- Super: **nine roles verified** (CERIC article, read in full: child, student, leisurite, citizen, worker, spouse, homemaker, parent, pensioner) + four theatres (from the 1980 paper's snippet). Still open after a second search: exactly which roles the original rainbow *figure* draws. Sources disagree (6, 7, 8 or 9 bands in secondary drawings), so the app keeps teaching 'nine roles (Super, 1980)' and labels any drawing a simplified example. Life stages and their age ranges are also still from secondary memory; the CERIC page gives none.
- Schein: **8 anchors verified**. JA names now follow the MHLW ジョブ・カード講習テキスト (平成30年10月版) as quoted by asuene.com (2026): 専門・職能的コンピタンス, 全般管理コンピタンス, 自律・独立, 保障・安定, 起業家的創造性, 奉仕・社会貢献, 純粋な挑戦, ライフスタイル. NOT read from the MHLW PDF itself (the full text PDF is over the 10 MB fetch limit; the two smaller MHLW PDFs did not contain it). Other sites differ (kaonavi: 管理能力, ワークライフバランス, チャレンジ), so the names vary by text. Ch5 is not built yet; re-check against the PDF before writing Ch5 JA copy.
- Short descriptions of each official process step (the parenthetical English above) are my plain-English glosses of the step names, not quotations.
- Ivey hierarchy order (exact tiers) was not read from the figure; only the basic tiers named above are used.

---

## Sources

**Read / fetched in this pass**
- MHLW, キャリアコンサルタント講習の概要①（養成講習）, 職業能力開発促進法施行規則 別表第11の3の2 (text extracted from PDF): https://www.mhlw.go.jp/content/11801000/001728861.pdf
- Wikipedia, Life-span, life-space theory (stages + ages): https://en.wikipedia.org/wiki/Life-span,_life-space_theory
- Tahatū Career Navigator, Super's life-span life-space theory (five stages incl. "Decline/disengagement"): https://tahatu.govt.nz/career-practice-hub/best-practice/career-theories-and-models/donald-supers-life-span-life-space-theory/
- Toolshero, Life Career Rainbow (role list and stages; role names not adopted): https://www.toolshero.com/psychology/life-career-rainbow/
- University of Liverpool Prosper, Career anchors page (partial / inconsistent list; not relied on): https://prosper.liverpool.ac.uk/postdoc-resources/reflect/career-anchors-values-and-drivers-assessment/
- Wikipedia, Edgar Schein (Career anchors section: 5 original + 3 later = 8): https://en.wikipedia.org/wiki/Edgar_Schein
- CERIC, An introduction to life roles (Super's nine roles): https://ceric.ca/2003/09/an-introduction-to-life-roles/
- Semantic Scholar record for Super (1980), "A life-span, life-space approach to career development" (bibliographic data only; abstract withheld): https://doi.org/10.1016/0001-8791(80)90056-1

**Checked via search results (snippets read, page not opened)**
- MHLW, キャリアコンサルティング技法開発報告書 (6 steps of career formation): https://www.mhlw.go.jp/file/06-Seisakujouhou-11800000-Shokugyounouryokukaihatsukyoku/0000198697.pdf
- MHLW, ジョブ・カード講習テキスト (平成30年10月版): https://www.mhlw.go.jp/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/jobcard_system/jobcard_koshu/pdf/text_seido-H3010-1.pdf
- MHLW, キャリアコンサルタント 名称独占について: https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000198324.html
- MHLW, キャリアコンサルタント制度資料 (national qualification since 平成28年4月, 守秘義務, 5-year renewal): https://www.mhlw.go.jp/file/06-Seisakujouhou-11800000-Shokugyounouryokukaihatsukyoku/0000191289.pdf
- MHLW, 能力評価テキスト h24text-15 (Ivey: かかわり行動, 基本的傾聴の連鎖 for rapport): https://www.mhlw.go.jp/bunya/nouryoku/kyarikon/dl/h24text-15.pdf
- MHLW こころの耳, 来談者中心療法 glossary (three attitudes): https://kokoro.mhlw.go.jp/glossaries/word-1701
- Alberta ALIS, Planned happenstance (five skills): https://alis.alberta.ca/plan-your-career/learn-more-about-yourself/planned-happenstance-make-your-own-career-luck/
- Tahatū, Krumboltz's theory of planned happenstance: https://tahatu.govt.nz/career-practice-hub/best-practice/career-theories-and-models/krumboltzs-theory-of-planned-happenstance/
- @IT, クランボルツ理論の「計画された偶然」 (Japanese names of the five skills): https://atmarkit.itmedia.co.jp/ait/articles/0811/19/news151_2.html
- University of Göttingen, Edgar Schein's Career Anchors: https://www.uni-goettingen.de/en/447017.html
- University of Edinburgh, Career anchors table and chart: https://institute-academic-development.ed.ac.uk/sites/default/files/2024-02/Career%20anchors%20table%20and%20chart.pdf
- @IT, シャイン博士と8つの職業人タイプ: https://atmarkit.itmedia.co.jp/ait/articles/0809/11/news153.html
- Simply Psychology, Person-centred therapy: https://www.simplypsychology.org/client-centred-therapy.html
- Wikipedia, Person-centered therapy: https://en.wikipedia.org/wiki/Person-centered_therapy
- Wikipedia, Holland Codes (RIASEC): https://en.wikipedia.org/wiki/Holland_Codes
- Troy University career-development review sheet (Super: nine roles, four theatres): https://spectrum.troy.edu/mmatise/CompsPreparationProgram/5%20Career%20Development%20Comps%20Review.pdf
- Tahatū, Holland's theory of career choice: https://tahatu.govt.nz/career-practice-hub/best-practice/career-theories-and-models/hollands-theory-of-career-choice/
- JIL, VPI職業興味検査: https://www.jil.go.jp/institute/seika/tools/VPI.html
- JIL, 職業レディネス・テスト: https://www.jil.go.jp/institute/seika/tools/VRT.html
- Mynavi キャリアリサーチ用語集, ライフキャリアレインボー (6–9 roles, five stages in Japanese): https://career-research.mynavi.jp/?p=17028
