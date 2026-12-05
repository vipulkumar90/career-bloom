# Storyline

> Status: spine locked (2026-12-05). Sections below the spine are written in P1.
> **The spine is the single source of order.** lessons.md, progression.md, achievements.md and games.md must follow it.

## Spine

### Renamable names (player can rename; defaults shown)
Content never hardcodes these. Always write the token; the app substitutes the saved name.

| Token | Default | Renamed where |
|---|---|---|
| `{{companion}}` | Sprout | Onboarding ("Name your AI partner"), Profile → Names |
| `{{town}}` | Mossbrook (the town on Seedling Isle) | Onboarding, Profile → Names |
| `{{office}}` | Bloom Career Office | Onboarding, Profile → Names |
| `{{player}}` | from her profile display name | Profile |

Onboarding shows each default pre-filled as a suggestion; one tap keeps it.
Island names (Seedling Isle, Riverbend, ...) are fixed.

### The ladder (one climb, four ropes that rise together)
Every chapter moves all four up one rung. Nothing appears before its rung.

| Ch | Island | Rank on entry → after finale | CEFR target | Career-consulting skill (process step) | Office grows to | Client difficulty |
|---|---|---|---|---|---|---|
| 1 | Seedling Isle | Trainee → Assistant Consultant | A2 | Building rapport, active listening, open/closed questions | Greenhouse desk → real office room | One simple worry, cooperative client |
| 2 | Riverbend Village | Assistant → Junior Consultant | A2+ | Self-understanding: interests & strengths (Holland RIASEC) | Adds an assessment corner | Client unsure what they like |
| 3 | Tidepool Harbor | Junior → Consultant | B1 | Life roles & balance (Super's life-career rainbow) | Adds a group-session room | Two competing life roles |
| 4 | Circuit Grove | Consultant → Senior Consultant | B1 | Understanding work & the future of work (AI, reskilling, green jobs) | Opens a branch desk on Circuit Grove | Job changing because of AI |
| 5 | Mistpeak Ridge | Senior → Lead Consultant | B1+ | Values & decision-making (Schein's career anchors), goal setting | Mentors a new trainee | Hard choice between two paths |
| 6 | Lantern Bay | Lead → Certified Career Consultant | B2− | Action, change & chance (Krumboltz's planned happenstance), follow-up | Network of offices across the isles | Unexpected life change; final client is a returning Ch1 client |

**Ladder feel rules**
1. Map climbs: islands are arranged rising toward a summit; each lesson is a visibly higher step.
2. Each lesson reuses the previous lesson's skill and adds exactly one new one.
3. Every chapter ends with a "Session Day" finale using all of that chapter's skills, then a **promotion ceremony** (new rank title, office upgrade, next island opens).
4. Returning characters show growth: early clients come back later with harder problems.
5. `{{companion}}` grows too: it starts unsure about humans and becomes a confident partner by Ch6.

### Chapter 1 lesson order (locked)
1. Welcome to the Isles — meet `{{companion}}`; greetings, self-introduction.
2. Opening the Office — set up `{{office}}` in `{{town}}`; describing places and things.
3. First Client (a shy rabbit) — polite questions: "How can I help you today?"
4. Just Listen — active listening, backchanneling ("I see", "That sounds hard").
5. Open the Door — open vs closed questions (What / How / Tell me more).
6. Feelings Garden — emotion words, empathy ("You feel ___ because ___").
7. The Robot Who Wants a New Job — jobs, likes/dislikes, present simple vs continuous.
8. Session Day (finale) — full mini session using lessons 1–7 → promotion to Assistant Consultant, Riverbend opens, bonus episode unlocks.

---

<!-- Everything below this line was written in P1 by the story planner. The Spine above is locked. -->

## World — the Bloom Isles

A ring of green islands floats on a calm, warm sea. They rise like a staircase: each island sits a little higher than the last, and on clear mornings you can see the misty summit of **Lantern Bay** glowing at the top.

- **Nature first, gentle tech woven in.** Moss roofs with tiny solar leaves. Rope bridges with lights that hum when you walk. Rain barrels that chat about the weather. Nothing is shiny or cold; machines are made of warm wood, clay and soft glass.
- **Bridges open, one by one.** When a consultant is ready, the next bridge unrolls like a fern. That is the map: a path of glowing stepping-stones (one per lesson) climbing island to island.
- **Why the isles need career consultants.** The isles are changing. Robots help in the fields, the harbor got new boats, AI tools arrived in Circuit Grove. Many islanders are asking, "What is *my* work now?" A career office is a quiet place where someone listens.
- **The islands (fixed names), bottom to top:**
  1. **Seedling Isle** — soft hills, a big glass greenhouse, the town of `{{town}}`. Morning light, dew, bird song.
  2. **Riverbend Village** — a slow river, mill wheels, flower boats, a market on the water.
  3. **Tidepool Harbor** — rock pools, fishing piers, families, a busy fish-and-noodle street.
  4. **Circuit Grove** — a forest where trees and cables grow together; fireflies and server-lamps share the dark.
  5. **Mistpeak Ridge** — cliffs, goat paths, a fork in every trail, clouds you can walk through.
  6. **Lantern Bay** — the summit harbor; paper lanterns, a lighthouse, boats to every island. All paths meet here.

## Cast

### `{{companion}}` — AI partner
- **Look (original design):** a round seed-pod body the size of a teacup, pale cream with faint green stripes. One soft **leaf antenna** on top. A small rounded **screen face** that shows simple dot eyes and a line mouth. Floats a little above the ground and bobs when it thinks. No arms; it nudges things with its antenna.
- **Leaf colour = mood** (artists, UI and games must use this one table):

  | Leaf colour | Mood | Typical moment |
  |---|---|---|
  | Fresh green | calm, ready | default |
  | Sunny yellow | curious, excited | new word, new island |
  | Soft blue | unsure, a little sad | doesn't understand a human feeling |
  | Peach pink | happy, proud | good answer, client smiles |
  | Warm orange | nervous | before a session |
  | Gold shimmer | celebration | promotion ceremony only |

- **Personality arc (one step per chapter):**
  - **Ch1:** Knows lots of facts, but humans confuse it. "Why did the rabbit say 'I'm fine' when her ears are down?" Learns that listening matters more than answers.
  - **Ch2:** Loves sorting things (RIASEC is very exciting!). Learns that people are not boxes.
  - **Ch3:** Notices it plays roles too (helper, friend, student). First time it says "I feel…" about itself.
  - **Ch4:** On its home ground (AI). Worried: "Will AI take everyone's job? Am I the problem?" `{{player}}` helps it see AI as a partner. Turning point.
  - **Ch5:** Has its own values now. Helps mentor the new trainee and sometimes disagrees, kindly.
  - **Ch6:** Confident partner. Runs a session step on its own; at the finale it says, "We are a team." Leaf turns gold.
- **Voice:** short, simple sentences (models A2 English), asks "Why?" a lot, never mocks mistakes. When `{{player}}` gets something wrong, it says things like "Let's try together!" or "I was confused too."

### `{{player}}` — trainee consultant
Arrives by boat at Seedling Isle with a small bag and a big wish: to help islanders find their way. Kind, a bit nervous about English, good at noticing feelings. The player is never shown failing in front of a client; practice mistakes happen "backstage" with `{{companion}}`.

### Aunt Rowan — mentor
An old red deer with moss growing on her antlers and round reading glasses. She ran the first career office on the isles for many years and now tends the greenhouse. Speaks slowly and warmly; gives one small tip per lesson ("Silence is also listening."). Appears at every promotion ceremony to hand over the new rank badge (a pressed leaf that changes shape each rank: seed → shoot → bud → leaf → branch → tree → blossom).

### Clients (returning-character growth rule: each early client comes back later with a harder problem)

| # | Name | Species | Chapter(s) | First career worry | Returns with… |
|---|---|---|---|---|---|
| 1 | **Clover** | shy rabbit | Ch1 (L3–L6) → Ch3 → **Ch6 finale** | Starting a job at the bakery but too shy to talk to customers. | **Ch3:** now head baker, but also caring for her little brothers — work role vs. family role. **Ch6:** a storm floods the bakery; unexpected change — the town helps rebuild (final client of the game). |
| 2 | **Gearwell** | old garden-watering robot (wooden case, copper can for a hand) | Ch1 (L7) → Ch4 | Bored of watering; wants a new job but only knows watering. | **Ch4:** a new sensor network now waters automatically. His job is disappearing because of AI — reskilling. |
| 3 | **Bramble** | young hedgehog | Ch1 (L8 Session Day) → Ch5 | Wants to join the island mail team but worries he is too slow. | **Ch5:** offered two jobs — run the mail team on Seedling, or a delivery-drone project on Circuit Grove. Hard choice between two paths (career anchors). |
| 4 | **Ripple** | river otter | Ch2 → Ch4 | Has tried five part-time jobs and "likes nothing." | **Ch4:** wants a green job (river clean-up tech) but feels behind; planning a learning path. |
| 5 | **Wren** | small songbird | Ch2 (Session Day) → Ch6 | Everyone says "You should sing," but she isn't sure what *she* likes. | **Ch6:** moved away and came back; a chance meeting opens a new path (planned happenstance). |
| 6 | **Marlo** | sea turtle | Ch3 (Session Day) → Ch5 | Harbor master job plus looking after his elderly mother — too many roles. | **Ch5:** offered promotion that means moving away from his mother; values decision. |
| 7 | **Kibi** | friendly delivery robot (round, three wheels, a basket lid) | Ch4 (Session Day) → Ch6 | Was built for one route; the route is changing because of new AI logistics. | **Ch6:** helps at the Lantern Bay finale and asks for follow-up on his own new career. |
| 8 | **Hazel** | mountain goat | Ch5 (Session Day) | Mountain guide or teacher at the cliff school? Both feel right. | Appears in Ch6 as a guest speaker who now does both, showing that choices can grow. |
| 9 | **Tansy** | young squirrel (new trainee) | Ch5 → Ch6 | Not a client: the trainee `{{player}}` mentors in Ch5. Nervous like `{{player}}` once was. | **Ch6:** opens her own small office in the network. |

Minor islanders (no worry arc, for scenes only): the ferry frog, the market ducks, the tea-kettle robot at the greenhouse café.

## Chapter arcs

Every chapter follows the same shape: **hook → lessons that stack one skill each → Session Day (all skills) → promotion ceremony → bridge to the next island opens.** Each chapter opens by using the reward earned in the previous one.

### Ch1 — Seedling Isle (Trainee → Assistant Consultant · A2)
- **Hook:** `{{player}}` arrives by ferry. A seed-pod floating in the greenhouse wakes up: `{{companion}}`. Aunt Rowan gives them a tiny desk among the tomato plants: "Every big office starts as a small desk."
- **Skill:** building rapport, active listening, open/closed questions.
- **Clients:** Clover (rabbit), Gearwell (robot), Bramble (hedgehog, Session Day).
- **Session Day:** Bramble's mini session — greeting, polite opening, listening, an open question, an empathy line, talking about jobs.
- **Promotion:** rank **Assistant Consultant**; the greenhouse desk becomes **a real office room** for `{{office}}` in `{{town}}` (door, window, sign); the **Riverbend bridge** unrolls. Bonus `bonus-c1` unlocks.

### Ch2 — Riverbend Village (Assistant → Junior Consultant · A2+)
- **Hook:** the new office room from Ch1 gets its first letter, carried down the bridge by a flower boat: "Riverbend needs a listener. Many of us say 'I don't know what I like.'" `{{player}}` and `{{companion}}` cross the new bridge for the first time, with the Ch1 shoot badge on her bag.
- **Skill:** self-understanding — interests and strengths using Holland's RIASEC (Realistic, Investigative, Artistic, Social, Enterprising, Conventional). Theme: RIASEC is a mirror, not a box.
- **Clients:** Ripple (otter), Wren (songbird, Session Day). Clover sends a thank-you bun by boat (reminder of Ch1).
- **Session Day:** Wren — rapport and open questions (Ch1) + exploring interests, strengths and a simple RIASEC "hexagon" activity.
- **Promotion:** rank **Junior Consultant**; office adds an **assessment corner** (cards, hexagon board); the **Tidepool Harbor** bridge opens.

### Ch3 — Tidepool Harbor (Junior → Consultant · B1)
- **Hook:** Clover arrives on the harbor ferry — the first returning client. She uses the new assessment corner from Ch2, but her problem isn't about interests: it's about time.
- **Skill:** life roles and balance — Super's life-career rainbow (life roles such as child, student, leisurite, citizen, worker and homemaker across a life span; Super named nine).
- **Clients:** Clover (returning), Marlo (sea turtle, Session Day).
- **Session Day:** Marlo — listening + interests (Ch1–2) + drawing his "rainbow" of roles and finding a small balance step.
- **Promotion:** rank **Consultant** (no prefix — a real milestone); office adds a **group-session room**; the **Circuit Grove** bridge opens.

### Ch4 — Circuit Grove (Consultant → Senior Consultant · B1)
- **Hook:** the first group session in the new room from Ch3 is full of worried islanders talking about AI. Gearwell is there: "The sensors water everything now."
- **Skill:** understanding work and the future of work — AI, reskilling, green jobs. `{{companion}}` faces its own worry ("Am I the problem?") and grows.
- **Clients:** Gearwell (returning), Ripple (returning), Kibi (delivery robot, Session Day).
- **Session Day:** Kibi — rapport, interests, life roles (Ch1–3) + researching how his work is changing and listing skills that transfer.
- **Promotion:** rank **Senior Consultant**; `{{office}}` opens a **branch desk on Circuit Grove** (Gearwell, reskilled, becomes its friendly greeter); the **Mistpeak Ridge** bridge opens.

### Ch5 — Mistpeak Ridge (Senior → Lead Consultant · B1+)
- **Hook:** the Circuit Grove branch desk sends its first referral up the mountain: Bramble, now grown, with two job offers. Aunt Rowan also sends a new trainee, Tansy.
- **Skill:** values and decision-making — Schein's career anchors (what you would not give up), plus setting clear goals.
- **Clients:** Bramble (returning), Marlo (returning), Hazel (mountain goat, Session Day). Mentoring Tansy throughout.
- **Session Day:** Hazel — all earlier skills + naming anchors, comparing two paths, and writing one small, clear goal. Tansy observes and helps.
- **Promotion:** rank **Lead Consultant**; `{{player}}` officially **mentors the new trainee** (Tansy gets her own desk); the **Lantern Bay** bridge opens.

### Ch6 — Lantern Bay (Lead → Certified Career Consultant · B2−)
- **Hook:** Tansy, trained in Ch5, now runs the Seedling desk, so `{{player}}` and `{{companion}}` can sail to the summit. A storm night: news that the storm has flooded Clover's bakery.
- **Skill:** action, change and chance — Krumboltz's planned happenstance (curiosity, persistence, flexibility, optimism, risk-taking), and follow-up after a session.
- **Clients:** Wren (returning), Kibi (returning), **Clover (final client, returning from Ch1)**. Hazel guest-speaks.
- **Session Day (game finale):** Clover — every skill from Ch1–6 in one session; she is no longer shy and leads part of the conversation herself. `{{companion}}` runs the follow-up step alone.
- **Promotion:** rank **Certified Career Consultant**; a **network of offices across the isles** lights up (one lantern per island). Aunt Rowan gives the blossom badge and says she is proud. Ending credits sail past every island and client.

## Chapter 1 scripts

Notation: **C** = `{{companion}}`, **P** = `{{player}}` (lines she taps/says), **R** = Aunt Rowan. Japanese glosses (→) only for tricky lines. English stays A2: short sentences, present simple/continuous, common words.

### c1-l1 — Welcome to the Isles
- **Scene:** Morning ferry dock at `{{town}}`, Seedling Isle. Dew on the rope. Aunt Rowan waits with a basket; inside, a seed-pod is sleeping.
- **Dialogue:**
  - R: Welcome to Seedling Isle! You must be `{{player}}`.
  - P: Yes. Nice to meet you.
  - R: Nice to meet you too. Look — someone is waking up.
    → 見て、だれかが目を覚まそうとしているわ。（is waking up = 今まさに起きているところ）
  - C: (leaf turns yellow) Hello! I am `{{companion}}`. I am an AI. What is your name?
  - P: My name is `{{player}}`. I'm from Japan. I want to be a career consultant.
  - C: A career… consultant? What is that?
  - R: Someone who listens and helps people think about their work and life.
    → 仕事や人生について考えるのを、聴いて手伝う人のことよ。
  - C: I like helping! But I don't know people very well. (leaf turns blue)
  - P: That's OK. Let's learn together.
- **New skill:** greetings and self-introduction (name, where from, what you want to do).
- **Reuses:** — (first lesson).
- **Closing beat:** R holds up a key: "Your office is waiting. Come and see." → c1-l2.

### c1-l2 — Opening the Office
- **Scene:** A corner of the big glass greenhouse. A tiny wooden desk, two chairs, a watering can, a sign with no words yet.
- **Dialogue:**
  - R: This is your desk. It's small, but it's a start.
  - C: Hello, desk! … Desks don't talk. I know. (leaf pink)
  - P: There is a desk and two chairs. The window is big.
  - C: There are many tomato plants! What should we write on the sign?
  - P: Let's write "`{{office}}`."
  - R: Every big office starts as a small desk.
    → どんな大きなオフィスも、小さな机から始まるのよ。
  - C: Where do clients sit?
  - P: The client sits here, next to the plants. It's quiet and bright.
- **New skill:** describing places and things (there is / there are, prepositions of place, simple adjectives).
- **Reuses:** greetings and self-introduction (C introduces itself to the desk; P introduces the office).
- **Closing beat:** a soft knock on the glass. Two long ears appear behind a flower pot. → c1-l3.

### c1-l3 — First Client (a shy rabbit)
- **Scene:** Clover peeks in, holding a paper bag of flour. Her ears are down.
- **Dialogue:**
  - P: Hello! Welcome to `{{office}}`. I'm `{{player}}`.
  - Clover: H-hello. I'm Clover.
  - P: Nice to meet you, Clover. Please have a seat. How can I help you today?
  - Clover: Um… I start work at the bakery next week.
    → 来週からパン屋で働き始めるんです。（決まった予定は現在形で言える）
  - P: Could you tell me a little more?
    → もう少し教えてもらえますか？
  - Clover: I like baking. But I'm shy. Talking to customers is scary.
  - C: (whispers, leaf blue) Why is talking scary? Talking is just words.
  - P: (whispers) For some people, it's hard. That's OK.
- **New skill:** polite questions and session opening ("How can I help you today?", "Could you…?", "Please have a seat.").
- **Reuses:** greetings/self-introduction and describing the office (P welcomes her and offers the seat by the plants).
- **Closing beat:** C starts to give advice ("You should just…"), and Aunt Rowan gently taps the desk: "First, just listen." → c1-l4.

### c1-l4 — Just Listen
- **Scene:** Same afternoon. Rowan has made mint tea. Clover is talking more slowly now.
- **Dialogue:**
  - Clover: Yesterday I practiced. I said "Good morning" to a duck. My voice was very small.
    → きのう練習したの。アヒルさんに「おはよう」って言った。声がすごく小さかった。（practiced / said / was = 過去形）
  - P: I see.
  - Clover: The duck didn't hear me.
    → アヒルさんには聞こえなかったの。（didn't + 動詞 = 〜しなかった）
  - P: Oh, that sounds hard.
  - Clover: Yes! And then I dropped a bun.
    → そう！それから、パンを落としちゃったの。
  - P: Mm-hm. And then?
  - C: (quietly, leaf yellow) You are not giving answers. But she is talking more!
    → 答えを言っていないのに、クローバーがどんどん話してる！（is talking = 今〜している）
  - R: Silence is also listening.
    → 黙っていることも「聴く」ことなのよ。
- **New skill:** active listening and backchanneling ("I see." "Mm-hm." "That sounds hard." "And then?").
- **Reuses:** polite questions from c1-l3 (P opens with "Could you tell me about yesterday?").
- **Closing beat:** Clover says, "I don't know what to say next…" and goes quiet. C: "How do we open the door to more words?" → c1-l5.

### c1-l5 — Open the Door
- **Scene:** C draws two doors on the greenhouse glass with its antenna: a small one that says YES/NO and a big round one that says WHAT/HOW.
- **Dialogue:**
  - C: Question one: "Do you like baking?" She can say only yes or no. Small door.
  - P: That's a closed question.
  - C: Question two?
  - P: "What do you like about baking?"
  - Clover: Oh! I like the smell in the morning. And when bread rises, I feel calm.
  - P: Tell me more about the morning.
  - Clover: The bakery is quiet before customers come…
  - C: (leaf pink) Big door! Many words came out!
    → 大きなドア！言葉がたくさん出てきた！（came = come の過去形）
  - R: Closed questions check facts. Open questions invite stories.
    → 閉じた質問は事実の確認、開いた質問は話を引き出すのよ。
- **New skill:** open vs closed questions (What / How / Tell me more vs Do / Are / Is).
- **Reuses:** active listening (P backchannels between Clover's answers: "I see. And then?").
- **Closing beat:** Clover says, "When customers come… I feel…" and can't find the word. C: "Feelings need words too!" → c1-l6.

### c1-l6 — Feelings Garden
- **Scene:** The greenhouse garden beds. Each flower has a feeling word on a tag: happy, nervous, worried, calm, proud, lonely, excited, tired.
- **Dialogue:**
  - P: Clover, which flower is your feeling?
  - Clover: (points) Nervous. And… a little excited.
  - P: You feel nervous because talking to customers is new.
    → 「〜だから、〜と感じているんですね」と気持ちを言い換える。
  - Clover: Yes. That's it.
  - P: And you feel excited because you love baking.
  - Clover: (ears go up a little) Yes!
  - C: (leaf blue, then pink) I didn't know two feelings can live together.
    → 二つの気持ちがいっしょにあってもいいなんて、知らなかった。
  - Clover: Maybe I can start with "Good morning" and a smile. Thank you.
- **New skill:** emotion words and empathy ("You feel ___ because ___.").
- **Reuses:** open questions ("How do you feel when…?" "What is the hardest part?").
- **Closing beat:** Clover leaves with a bun-shaped smile. Behind her, a clanking sound: a wooden robot is waiting outside, holding a copper watering can. → c1-l7.

### c1-l7 — The Robot Who Wants a New Job
- **Scene:** Gearwell, an old watering robot, sits very carefully on the client chair (it creaks).
- **Dialogue:**
  - P: Hello, welcome. How can I help you today?
  - Gearwell: I water plants. I water plants every day. For thirty years.
  - P: I see. What are you doing these days?
  - Gearwell: These days I am watering the same garden. And I am feeling bored.
    → 「最近は〜している」は現在進行形で言える。
  - C: (leaf yellow) A robot that feels bored! Like me sometimes!
  - P: What do you like? What don't you like?
  - Gearwell: I like plants. I like talking to the bees. I don't like standing in one place.
  - P: You feel bored because you stand in one place all day.
  - Gearwell: Yes. Maybe a job with walking? And talking?
  - P: That's a good start. Let's think about it together.
- **New skill:** jobs, likes/dislikes, present simple (habits: "I water plants every day") vs present continuous (now/these days: "I am feeling bored").
- **Reuses:** emotion words and empathy ("You feel bored because…"), plus open questions.
- **Closing beat:** Aunt Rowan brings a letter with a leaf stamp: "Tomorrow is your Session Day. A young hedgehog is coming. Use everything you learned." C's leaf turns orange. → c1-l8.

### c1-l8 — Session Day (finale)
- **Scene:** Morning, the greenhouse is clean and bright. Aunt Rowan watches quietly from behind the tomato plants. Bramble the hedgehog arrives, holding a mail bag that is too big for him.
- **Dialogue (each beat uses one earlier lesson):**
  - P: Good morning! I'm `{{player}}`, and this is `{{companion}}`. *(L1 greeting)*
  - C: Hello! I'm `{{companion}}`. I'm an AI partner. *(L1)*
  - P: Please have a seat — the chair by the window is nice and sunny. *(L2 places)*
  - P: How can I help you today? *(L3 polite opening)*
  - Bramble: I want to join the mail team. But I'm slow. My legs are short.
  - P: I see. That sounds hard. *(L4 listening)*
  - P: What do you like about mail work? *(L5 open question)*
  - Bramble: I like carrying happy news. People smile when letters come.
  - P: You feel worried because you're slow, but you feel happy when people smile. *(L6 empathy)*
  - Bramble: Yes… exactly.
  - P: What are you doing these days to practice? *(L7 present continuous)*
  - Bramble: I'm walking the hill road every morning. I know every house now!
  - C: (leaf pink) You know every house! That is a strength.
  - Bramble: Oh… I never thought of that. I will ask the mail team tomorrow!
- **New skill:** none new — the finale combines all seven (greeting → setting → opening → listening → open question → empathy → talking about work).
- **Reuses:** c1-l1 to c1-l7.
- **Closing beat — promotion ceremony:**
  - R: (steps out, smiling) You listened before you spoke. That is the heart of our work.
  - R gives `{{player}}` the **shoot badge**: rank **Assistant Consultant**. C's leaf shimmers gold.
  - The greenhouse desk is carried into **a real office room** next door: a door with the `{{office}}` sign, a window, a shelf for future tools.
  - Outside, the first bridge unrolls like a fern: **Riverbend Village opens** on the map.
  - C: `{{player}}`… I think I understand humans a little more now.
  - **Bonus episode unlocks: `bonus-c1` — "Clover's First Morning".** Clover's first day at the bakery, told from her side: she says "Good morning" to a customer (the duck from c1-l4!) and it goes well. She sends a thank-you bun to `{{office}}`. Light review of all Ch1 phrases, no test.

## Bonus episodes

Bonus episodes are the **only reward type** in the app, together with the other story unlocks they belong to (new clients, map areas). Each is a short, test-free scene (2–4 minutes) that reviews language already learned. Achievements (achievements.md) map to these ids; this file owns the ids and hooks.

### Chapter 1
"Available after" = the lesson that must be finished before the scene can play, even if the achievement fires earlier (then it waits, sealed, on the map). No scene shows a character before the lesson that introduces them.

| id | Title | Type | Available after | One-line hook |
|---|---|---|---|---|
| `bonus-c1` | Clover's First Morning | chapter clear | c1-l8 | Clover's first bakery shift from her side; she greets the duck from c1-l4 and it works. She sends a thank-you bun. |
| `bonus-c1-a` | How `{{companion}}` Woke Up | episode | c1-l3 | Aunt Rowan tells how she found a humming seed-pod in the greenhouse roots one spring night. |
| `bonus-c1-b` | The Desk That Grew | episode | c1-l4 | `{{companion}}` names every plant around the little desk, and learns which ones Rowan planted on her own first day (places/things review). |
| `bonus-c1-c` | The Ferry Frog's Story | episode (minor islander) | c1-l3 | The ferry frog has carried islanders for years and quietly wonders if anyone notices; `{{player}}` asks a polite question and he lights up. |
| `bonus-c1-d` | Rainy Day at the Office | episode | c1-l6 | No clients today; `{{player}}` and `{{companion}}` drink tea and teach each other feeling words. |
| `bonus-c1-e` | Gearwell's Walk | episode (client) | c1-l8 | Gearwell tries a walking job for one day: helping the bees count flowers across the meadow. |
| `bonus-c1-f` | Bramble's Map | episode (client) | c1-l8 | Bramble, now on the mail team, shows his hand-drawn map of every house in `{{town}}`; a listening walk with the neighbours. |
| `bonus-c1-g` | Aunt Rowan's First Client | episode (hidden) | c1-l8 | Rowan remembers her own nervous first session long ago: she talked too much, and her client taught her to listen. Even mentors started as trainees. |

### Later chapters
Ids marked "unassigned" are written but have no achievement yet; achievements.md may claim them later (or they play automatically at chapter clear).

| id | Title | Type | Available after | One-line hook |
|---|---|---|---|---|
| `bonus-c2-a` | The First Crossing | episode | Ch2 opened (c1-l8) | `{{player}}` and `{{companion}}` ride a flower boat down the new bridge-river to Riverbend; the market ducks wave from the water. |
| `bonus-c2-b` | The Hexagon Picnic | map area (Riverbend meadow) | Ch2 finale | Villagers play a RIASEC picnic game; `{{companion}}` learns a person can fit more than one corner. |
| `bonus-c2-c` | The Word Market | map area (Riverbend floating stalls) | Ch2 opened (c1-l8) | Floating stalls "sell" words: each word she has mastered appears as a flower on a stall, and the ducks trade new ones. A gentle vocab celebration, no test. |
| `bonus-c2-d` | Ripple's Sixth Job | episode (client), unassigned | Ripple's first Ch2 lesson | Ripple tries a river-boat tour job and discovers he loves explaining things (an "S" and "E" surprise). |
| `bonus-c3-a` | Clover's Little Brothers | episode, unassigned | Clover's Ch3 return | Babysitting chaos at the bakery shows Clover's roles mixing, and a small balance trick that helps. |
| `bonus-c3-b` | Night Market at the Harbor | map area, unassigned | Ch3 opened | Lantern stalls open; each seller has a different "rainbow" of life roles. |
| `bonus-c4-a` | `{{companion}}`'s Bad Dream | episode, unassigned | Ch4 opened | `{{companion}}` dreams it replaces everyone's job; `{{player}}` helps it talk about the fear. |
| `bonus-c4-b` | Gearwell's New Badge | episode (client), unassigned | Ch4 finale | Gearwell's first day as greeter at the Circuit Grove branch desk. |
| `bonus-c5-a` | Tansy's First Question | episode, unassigned | Tansy's first Ch5 lesson | Tansy's first practice session, with `{{player}}` gently giving feedback the way Rowan once did. |
| `bonus-c5-b` | The Fork in the Cloud Path | map area (summit trail), unassigned | Ch5 opened | A hidden trail on Mistpeak where each fork asks "What would you never give up?" |
| `bonus-c6-a` | Letters from Every Island | epilogue | Ch6 finale | Former clients send letters about where they are now. |
| `bonus-c6-b` | Wren's Unexpected Song | episode (client), unassigned | Wren's Ch6 return | A chance meeting on the ferry leads Wren to a path nobody planned. |

## Map areas & client visits (Chapter 1)

All are on **Seedling Isle** only (Riverbend is not open until c1-l8). Areas are small side spots with one story screen; visits are 1–2 minute drop-in scenes, sometimes with one tiny `say-it` line. A character never appears in a visit before the lesson that introduces them.

### Map areas (`area-c1-*`, 11)
| id | Available after | What she sees | Character |
|---|---|---|---|
| `area-c1-greenhouse-path` | c1-l1 | A mossy path behind the greenhouse to a small back garden with a bench; the place `{{companion}}` "grew". | `{{companion}}` |
| `area-c1-orchard` | c1-l1 | Apple and yuzu trees on a sunny slope; tiny solar leaves hum on the branches. | `{{companion}}` counts apples (numbers review) |
| `area-c1-windmill` | c1-l1 | A wooden windmill that turns a little faster each study week; a week-calendar painted on its sails. | `{{companion}}` |
| `area-c1-echo-cove` | c1-l1 | A small sea cave that echoes your words back softly. A safe place to say English out loud. | `{{companion}}` (says a word, the cave answers) |
| `area-c1-stepping-stones` | c1-l1 | Flat stones across a stream; each one lights up when stepped on. | `{{companion}}` hops along |
| `area-c1-well` | c1-l1 | An old stone well with a rope bucket; the water helps "word seeds" grow. | `{{companion}}` |
| `area-c1-rain-garden` | c1-l2 | A garden of rain barrels that chat about the weather near the office. | `{{companion}}` and the chatty barrels |
| `area-c1-library` | c1-l1 | A tiny tree-hollow library with leaf-paper books; one shelf holds the words she has mastered. | `{{companion}}` |
| `area-c1-crossroads` | c1-l1 | A signpost with arrows to every island. Only "Seedling" is readable; the other signs are wrapped in vines ("not yet!"). | `{{companion}}` |
| `area-c1-flower-maze` | c1-l1 | A low hedge maze of matching flower pairs. | `{{companion}}` |
| `area-c1-workshop` | c1-l5 | The island tool workshop: a beaver carpenter fixes chairs, signs and garden tools, and shows how each tool has a job. | Beaver carpenter (minor islander) |

### Client visits (`visit-c1-*`, 12)
| id | Available after | What she sees | Character |
|---|---|---|---|
| `visit-c1-name` | c1-l1 | `{{companion}}` practices saying its new name to the flowers and asks, "Do you like it?" | `{{companion}}` |
| `visit-c1-snail` | c1-l1 | A slow, cheerful snail islander on the dock: "Slow is OK. I always arrive." | Snail (minor) |
| `visit-c1-rest` | c1-l1 | `{{companion}}` dims its screen under a leaf: "Even gardens rest. Rest is part of growing." | `{{companion}}` |
| `visit-c1-welcome` | c1-l1 | `{{companion}}` bobs with joy at the greenhouse door: "You're back! I missed you." No questions about why she was away. | `{{companion}}` |
| `visit-c1-songbird` | c1-l2 | A songbird from across the water (Wren, before Riverbend opens) lands on the new office sign, sings, and flies home. Just hello; her session comes in Ch2. | Wren |
| `visit-c1-gardener` | c1-l2 | A mole gardener pops up through the greenhouse soil to say how happy the plants are near the new desk. | Mole gardener (minor) |
| `visit-c1-owl` | c1-l2 | A night-shift owl who bakes bread before dawn; she talks about her night work and reminds `{{player}}` to sleep well. | Night owl baker (minor) |
| `visit-c1-rabbit` | c1-l3 | Clover drops by with a bun: she said "Hello" to one customer today. A little braver. | Clover |
| `visit-c1-cafe` | c1-l4 | The tea-kettle robot at the greenhouse café asks `{{player}}` for advice; she practices just listening. | Tea-kettle robot (minor) |
| `visit-c1-elder` | c1-l5 | An old badger beekeeper shares his career story (three jobs over a long life); `{{player}}` practices open questions. | Badger beekeeper (minor) |
| `visit-c1-radio` | c1-l8 | The little `{{town}}` radio booth asks `{{player}}` to read the morning news (one `say-it` line). | Radio-booth host (minor) |
| `visit-c1-farewell` | c1-l8 | Clover, Gearwell and Bramble wave at the dock as the Riverbend bridge unrolls. | Clover, Gearwell, Bramble |

## Reward map

Achievement ids come from achievements.md; the id and "available after" must stay in sync with it.

| Reward id | Unlocked by | Available after |
|---|---|---|
| `bonus-c1` | finishing c1-l8 (not an achievement) | c1-l8 |
| `bonus-c1-a` | `first-client` | c1-l3 |
| `bonus-c1-b` | `level-4` | c1-l4 |
| `bonus-c1-c` | `streak-3` | c1-l3 |
| `bonus-c1-d` | `mastered-10` | c1-l6 |
| `bonus-c1-e` | `perfect-session-day` | c1-l8 |
| `bonus-c1-f` | `full-bloom-c1` | c1-l8 |
| `bonus-c1-g` | `rowan-memory` (hidden: replay c1-l3 after c1-l8) | c1-l8 |
| `bonus-c2-a` | `streak-8` | Ch2 opened (c1-l8) |
| `bonus-c2-b` | `level-10` | Ch2 finale |
| `bonus-c2-c` | `mastered-50` | Ch2 opened (c1-l8) |
| `bonus-c6-a` | `rank-certified` | Ch6 finale |
| `area-c1-greenhouse-path` | `first-step` | c1-l1 |
| `area-c1-orchard` | `level-3` | c1-l1 |
| `area-c1-windmill` | `goal-week` | c1-l1 |
| `area-c1-echo-cove` | `first-words` | c1-l1 |
| `area-c1-stepping-stones` | `clean-round` | c1-l1 |
| `area-c1-well` | `first-watering` | c1-l1 |
| `area-c1-rain-garden` | `watering-100` | c1-l2 |
| `area-c1-library` | `first-mastered` | c1-l1 |
| `area-c1-crossroads` | `all-four` | c1-l1 |
| `area-c1-flower-maze` | `perfect-pairs` | c1-l1 |
| `area-c1-workshop` | `mistake-finder` | c1-l5 |
| `visit-c1-name` | `name-giver` | c1-l1 |
| `visit-c1-snail` | `never-give-up` | c1-l1 |
| `visit-c1-rest` | `rest-well` | c1-l1 |
| `visit-c1-welcome` | `welcome-back` | c1-l1 |
| `visit-c1-songbird` | `perfect-echo` | c1-l2 |
| `visit-c1-gardener` | `perfect-lesson` | c1-l2 |
| `visit-c1-owl` | `night-owl` | c1-l2 |
| `visit-c1-rabbit` | `clear-voice` | c1-l3 |
| `visit-c1-cafe` | `right-words` | c1-l4 |
| `visit-c1-elder` | `level-5` | c1-l5 |
| `visit-c1-radio` | `steady-voice` | c1-l8 |
| `visit-c1-farewell` | `promotion-day` | c1-l8 |

## Hand-off notes for other planners
- **Curriculum (lessons.md):** keep Ch1 lesson ids `c1-l1`…`c1-l8` and the "one new skill + reuse previous" pairs above. Theory names used: Holland RIASEC (Ch2), Super's life-career rainbow (Ch3), Schein's career anchors (Ch5), Krumboltz's planned happenstance — five skills: curiosity, persistence, flexibility, optimism, risk-taking (Ch6). Accurate details and sources live in lessons.md.
- **Achievements (achievements.md):** rewards are only the bonus, area and visit ids in this file; the Reward map above is the joined view. `bonus-c1` is tied to clearing c1-l8, not to an achievement. `bonus-c1-g` needs a hidden trigger.
- **Games (games.md):** reuse the flower-tag feeling words (c1-l6), the two-doors open/closed question image (c1-l5), and the `{{companion}}` leaf-colour mood table for feedback (pink = good, blue = "let's try again", never red/✗).
- **Progression / art:** rank badges are pressed leaves: seed (Trainee) → shoot (Assistant) → bud (Junior) → leaf (Consultant) → branch (Senior) → tree (Lead) → blossom (Certified).
