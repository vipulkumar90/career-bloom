# Games

> Status: P5 revised after the cross-file consistency pass (2026-12-05, see decisions.md). Follows the locked Spine in `storyline.md`.
> **Single source of truth**: this file owns the result event, the leaves rule (2.4) and all game scoring, including `say-it` attempts, normalization and matching (3.5–3.6). `progression.md` and `achievements.md` reference these rules and only consume `score`, `leaves`, `mistakes` and `meta`; they do not restate or override them.
> This file defines the 4 v1 mini-games, the shared game shell, and the Session Day finale mode.
> It covers the score (0–100) and leaves (1–3) only. **XP, levels, streaks and mastery come later from these
> results and are defined in `progression.md`**, not here.
> Example phrases, words and dialogue lines below are **illustrative only**. The real content comes from `lessons.md` (P2).
> Content always uses the tokens `{{companion}}`, `{{town}}`, `{{office}}`, `{{player}}`, never the default names.

## Contents
1. Design principles
2. Shared game shell (section 2)
3. `say-it`: Grow It by Saying It
4. `leaf-match`: Leaf Match
5. `session-choices`: Session Choices
6. `sentence-garden`: Sentence Garden
7. Finale mode for Session Day (`c1-l8`) (section 7)
8. Alignment points for other planners

---

## 1. Design principles

- **Calm, not timed.** No countdown affects the score in any chapter. The learner is an A2 adult, and pressure kills speaking.
- **The garden is the feedback.** Every correct action makes something grow: a sprout, a leaf, a bud, a bloom. Mistakes never wilt or kill anything. The plant just waits, and `{{companion}}` helps.
- **Kind mistakes.** Every wrong answer gets a short reason in Japanese (and the model English). There are no red X screens and no buzzer sounds.
- **One new thing per lesson** (Spine ladder rule 2). A game only tests skills and words that the current lesson or earlier lessons have introduced.
- **Every action has a non-drag, non-voice path.** Tap works everywhere. Drag is an extra. Voice has typed and self-rate fallbacks.
- **Short rounds.** Each game takes about 3–5 minutes, so a lesson (intro, 1–2 games, story beat) fits in about 10 minutes.

### Shared vocabulary used in this file
- **Item**: one scored unit (a phrase in `say-it`, a pair in `leaf-match`, a turn in `session-choices`, a sentence in `sentence-garden`).
- **Hint levels** (the same across all games; the exact cost is set per game):
  - **H1 nudge**: `{{companion}}` gives a tip (a grammar reminder or a skill reminder).
  - **H2 narrow**: removes options or highlights the area to look at.
  - **H3 show**: shows the answer. The player still performs the action (places the tiles, taps the reply) so the motor memory still forms.

---

## Shared game shell

Every game renders inside one `GameShell` component, so the lesson player, the finale and the dev sandbox all treat games the same way.

### 2.1 Layout (phone portrait first, 375px baseline)
```
┌──────────────────────────────┐
│ ⏸  ●●●○○○  (progress)    3/6 │  ← top bar: pause button, progress seeds, item counter
│                              │
│        game stage            │  ← game-specific area
│                              │
│ [companion]  hint bubble     │  ← bottom-left: {{companion}} mini, tap = ask for hint
│ ───────── action bar ─────── │  ← primary action(s), min 48px tall, thumb zone
└──────────────────────────────┘
```
- **Progress bar**: a row of seeds, one per item. Unplayed = seed outline. Done = sprout icon whose size reflects how well that item went (small / medium / full). The seeds use **shape, not just colour**. There is also an `aria-label` such as `進行状況: 6問中3問完了`.
- **Item counter**: `3/6` text, always visible.
- **Pause button** (top-left, 48×48, `aria-label="一時停止"`). The `Escape` key and the Android back gesture also pause, and never exit the game directly.
- In landscape or at ≥768px the stage is centred with max-width 560px. The companion moves to the side.

### 2.2 Pause sheet
A bottom sheet with focus trapped inside. It contains:
- **つづける** (Resume): default focus.
- **最初からやり直す** (Restart): asks for confirmation.
- **設定** (Settings), inline toggles:
  - Voice speed (ゆっくり / ふつう)
  - Sound effects on/off
  - Vibration on/off
  - Hints: automatic offer / only when I ask
  - Japanese help text on/off (Ch4+ default off; see the difficulty tables)
- **レッスンを出る** (Exit): asks for confirmation. Progress inside the game is **checkpointed after each item** in IndexedDB (key prefix `cb-`), so "Resume later" restarts at the next unplayed item.

While paused: TTS is cancelled, speech recognition is aborted, the duration timer stops, and the companion shows its sleeping face.
The app also pauses automatically on `visibilitychange → hidden` (an incoming call or switching apps).

### 2.3 Results screen
Shown after the last item.
1. **The plant**: a garden pot that grew during the game. Its final stage matches the leaves earned (1 = sprout, 2 = leafy plant, 3 = flowering plant). Reduced motion: a static final image, no growth animation.
2. **Score** as a number `82 / 100` and **leaves** as 1–3 leaf icons, plus text `葉っぱ 2枚`. The leaves count up one by one with a soft chime (no motion under reduced motion).
3. **`{{companion}}` line**: one sentence chosen by score band (EN, with JA below), e.g. "You helped the garden grow!" The tone grows with the chapter (see 2.6).
4. **Look back** (振り返り): a list of mistakes. Each row has the item, what was expected, what was given, a 🔊 replay button, and a one-line JA explanation. Collapsed if there were no mistakes.
5. Buttons: **つぎへ** (Continue: primary, default focus) · **まちがいを練習** (Practice mistakes: replays only the missed items, unscored, no event) · **もう一度** (Retry the whole game: it emits a new event; how repeated results are kept, whether best, latest or all, is decided in progression.md, see 8).

### 2.4 Leaves rule (identical for every game and the finale) — single source of truth
`progression.md` references this rule; it is not redefined anywhere else.
```
leaves = score >= 90 ? 3 : score >= 70 ? 2 : 1
```
- Finishing a game always gives at least 1 leaf. There is no fail state; the player never "loses".
- `score` is always an integer in `0..100` after `Math.round`, then clamped.

### 2.5 Result hand-off event (XP hand-off)
Fired once when the results screen opens (not for "Practice mistakes" replays). The lesson player passes it to the progression store, which works out XP, mastery and achievements.

**Core shape (fixed, do not change):**
```ts
type GameId = 'say-it' | 'leaf-match' | 'session-choices' | 'sentence-garden';
type LessonId = `c${1|2|3|4|5|6}-l${number}`;      // v1: 'c1-l1' … 'c1-l8'

interface GameResultEvent {
  gameId: GameId;
  lessonId: LessonId;
  score: number;         // integer 0..100
  leaves: 1 | 2 | 3;     // from score via the leaves rule (2.4)
  durationMs: number;    // active play time only; excludes pause, permission dialogs, results screen
  mistakes: GameMistake[];
}

interface GameMistake {
  itemId: string;                 // content item id (see 8. id convention)
  kind:
    | 'mispronounced'             // say-it: best attempt < 70
    | 'skipped'                   // any game: item skipped / no attempt scored
    | 'mismatch'                  // leaf-match: a counted wrong pair
    | 'wrong-choice'              // session-choices: first pick was not 'best'
    | 'wrong-order' | 'wrong-gap' | 'missed-error'   // sentence-garden modes
    | 'hint-reveal';              // H3 used on this item
  vocabIds?: string[];            // words involved → Leitner mastery (progression.md)
  expected?: string;              // model answer (EN)
  given?: string;                 // what the player said / chose / built (EN, normalized for say-it)
  skill?: SkillTag;               // session-choices only
  grammarTag?: string;            // sentence-garden only, e.g. 'present-simple-vs-continuous'
}
```
Each item produces **at most one mistake entry**, carrying the worst kind for that item. That keeps the mastery input clean.

**`meta` (accepted, 2026-12-05 consistency pass).** It is optional on the event type, but the shell always fills it in where the field applies:
```ts
interface GameResultEvent {
  // …core fields above…
  meta?: {
    inputMode?: 'speech' | 'typed' | 'self-rated' | 'mixed';  // say-it only
    hintsUsed?: number;
    finaleSegment?: 1 | 2 | 3 | 4;                             // set when played inside Session Day
    skillScores?: Partial<Record<SkillTag, number>>;           // session-choices, 0..100 per in-scope skill
  };
}
```
- **`meta.inputMode` is required on every `say-it` event.** Speaking achievements count a `say-it` result only when `meta.inputMode === 'speech'`. `'mixed'` means some items used a fallback, and it does **not** count as speech.
- `finaleSegment` is set on the four Session Day events. `skillScores` is set on every `session-choices` event. `hintsUsed` is set on every event.

### 2.6 `{{companion}}` inside games
- **Position**: bottom-left mini avatar (56px), tap = request a hint, `aria-label="{{companion}}にヒントをもらう"`.
- **Mood → antenna leaf colour.** These follow storyline.md's leaf-colour table (the one table for art, UI and games) until DESIGN.md sets the exact tokens. Colour is never the only signal: the face changes and a text label is announced. **Never red, never ✗.**

| Game moment | Leaf colour (storyline mood) | Face | When |
|---|---|---|---|
| idle | fresh green (calm, ready) | blinking | default |
| listening | fresh green, gently pulsing | ear-dots | mic is open |
| thinking | fresh green, body bobs | "…" eyes | waiting for recognition / processing |
| curious | sunny yellow (curious, excited) | wide eyes | new item or new word appears |
| happy | peach pink (happy, proud) | smile | correct / best answer |
| proud | peach pink, brighter | sparkle eyes | 3 leaves, or a streak of 3 good items |
| try-again | soft blue (unsure) | soft concerned eyes | after a mistake; paired with ↺ and "let's try again", never "sad" or "angry" |
| nervous | warm orange (nervous) | wobbly mouth | Session Day intro, before the client arrives |
| sleepy | fresh green, dimmed | closed eyes | paused |
| ceremony | gold shimmer | big smile | **promotion ceremony only**; never used inside games |

- **Hint offers**: after the player has been idle for `idleHintSec` (see each game's difficulty table), the companion's antenna wiggles and a bubble says `ヒントいる？`. Tapping it gives H1. Repeat requests step up H1 → H2 → H3, and each step needs its own confirming tap.
- **Companion growth (Spine rule 5)**:
  - Ch1: "We'll learn humans together!" It hints readily and celebrates loudly.
  - Ch3: it is calmer and gives hints a little later.
  - Ch6: it acts like a colleague. It never offers hints on its own (on request only) and talks to the player as a peer.

### 2.7 Shared accessibility rules
- An `aria-live="polite"` region announces each item result (e.g. `正解。ことばが4つ中4つ一致しました`), the hints, and the final score. `assertive` is never used.
- All interactive targets are ≥48×48px. Focus outlines are always visible (a 3px ring using a token colour).
- Feedback always uses **three channels**: an icon shape (✓ leaf / ↺ curled leaf), text, and optional haptics (`navigator.vibrate(20)` for correct, `[10,40,10]` for try again, when enabled). Colour is never the only signal.
- **Reduced motion** (`prefers-reduced-motion: reduce` OR the in-app setting): growth animations become 150ms crossfades between still frames. No particles, confetti, bounce, card-flip 3D, or screen shake. Sounds stay unless turned off.
- Keyboard: all games are fully playable with Tab / Shift+Tab / Enter / Space / arrows / Escape (useful with a Bluetooth keyboard and for desktop testing).
- The UI is Japanese, with `lang="ja"`. English content is wrapped in `lang="en"` so screen readers switch voice.

---

## 3. `say-it`: Grow It by Saying It

### 3.1 Goal
Shadowing and pronunciation. The player hears a short consultant phrase, says it aloud, and a plant grows according to how closely the recognized words match. The aim is confident, intelligible phrases, not native accent. The scoring measures **word intelligibility to a recognizer**, and the UI never calls it "pronunciation accuracy" in a strict sense.

### 3.2 Round flow
Per game: `items.length` phrases (default 5). Per phrase:
1. **Show.** A card shows the English phrase, the JA meaning under it (if enabled for the chapter), and a small context line (`context_ja`, e.g. `お客さんを迎えるとき`). Focus words are underlined with a dotted line.
2. **Listen.** TTS plays the phrase automatically once at **normal** speed (rate 0.95). Buttons: 🔊 ふつう / 🐢 ゆっくり (rate 0.7). Each replay is unlimited and free. While TTS plays, the mic button is disabled. The app calls `speechSynthesis.cancel()` before opening the mic.
3. **Speak.** The player taps the big mic button (seed-shaped, 72px). The companion's mood becomes *listening* and the seed pulses. Recognition stops on its own after silence, or when the player taps again.
4. **Score.** The companion becomes *thinking*. The best match across the recognizer's alternatives and the item's `accept` variants is chosen (3.6).
5. **Grow.** The plant in the pot grows to the stage for that score (3.7). The phrase is redrawn word by word: matched words get a ✓ leaf under them, near words get a half-leaf, and missed words get a dotted circle outline. Then "We heard: …" shows the recognized text.
6. **Retry or continue.** If the score is under 90 and attempts < 3, the player sees **もう一回** (try again) and **つぎへ** (next). After 3 scored attempts, only つぎへ is available. The item keeps its **best** attempt.

### 3.3 Inputs
| Action | Touch | Keyboard |
|---|---|---|
| Play normal / slow | tap 🔊 / 🐢 | `N` / `S`, or Tab + Enter |
| Start/stop mic | tap seed button | `Space` (when focused) or `M` |
| Try again / next | tap | Enter on focused button |
| Switch to typed | tap ⌨ (always visible, small) | `T` |
| Hint | tap companion | `H` |

### 3.4 Content schema
```ts
interface SayItItem {
  id: string;                 // e.g. 'c1-l3-say-02'
  text: string;               // model phrase, EN, may contain tokens: "Hello, I'm {{player}}."
  ja: string;                 // meaning in Japanese
  context_ja?: string;        // when you'd say it
  accept?: string[];          // extra correct variants: ["Hi, I am {{player}}."]
  focusWords?: string[];      // words to underline / hint on, e.g. ['help', 'today']
  vocabIds?: string[];        // for mastery, e.g. ['v-help', 'v-today']
  speaker?: 'player' | 'companion' | 'client';   // whose line it is in the story (visual only)
  tip_ja?: string;            // H1 hint text, e.g. 'today は「トゥデイ」、後ろを強く'
}

interface SayItContent {
  gameId: 'say-it';
  lessonId: LessonId;
  items: SayItItem[];         // 3..8
  intro?: string;             // companion line before the game (EN, tokens allowed)
}
```
**Content rules**:
- Write numbers as words in `text` ("two", not "2"). Avoid homophone-only phrases ("too/two/to" alone).
- Phrases are 2–12 words, and tokens are expanded before matching.
- Token values (the player's name, the companion's name) are usually not English words the recognizer knows. So **token words are excluded from scoring**: they are shown and spoken, but they do not count in |T| (3.6).

### 3.5 Scoring — single source of truth (progression.md references it)
- **Per attempt**: `attemptScore = matchScore(target, heard)` (3.6) → 0..100, or `null` if nothing was recognized. A `null` result does not use up an attempt.
- **Per item**: `itemScore = max(attemptScores)`. An item with no scored attempt (skipped) = 0 with a `skipped` mistake.
- **Game**: `score = round(mean(itemScore over all items))`. Leaves come from the shared rule.
- **Mistake**: if `itemScore < 70`, log `mispronounced` with `expected = text` and `given = normalized best heard`. `vocabIds` holds the vocab ids of the missed target words.
- **Hints**: free. Listening is never penalised.
- **Fallback scores**:
  - Typed answers use the same `matchScore` (it tests whether the player can produce the phrase).
  - Self-rated items get fixed values: 言えた! = 80, まあまあ = 60, むずかしい = 40. This means a fully self-rated game tops out at 2 leaves, which is intentional: it is honest but kind.

### 3.6 Text normalization and matching (spec for D3 + Vitest)
Both the target and the heard text pass through `normalize()`:

1. **Tokens**: for matching, replace each `{{token}}` in the target with the sentinel word `zztokenzz`. It survives every later step and is excluded from T. The real saved value is substituted only for display and TTS. Heard text gets no sentinel.
2. `String.prototype.normalize('NFKC')`. This turns full-width IME input (`Ｉ’ｍ`, `？`, `１０`) into ASCII forms.
3. Lowercase.
4. Unify apostrophes: `’ ‘ ‛ ´ ` ＇` → `'`.
5. Replace hyphens, dashes and slashes `- – — /` with a space.
6. **Expand contractions** with a fixed table, applied to both sides, so "I'm" equals "I am":
   - i'm→i am, you're/we're/they're→… are
   - it's→it is, that's→that is, what's→what is, there's→there is, here's→here is, how's→how is, he's/she's→… is
   - let's→let us
   - i've/you've/we've/they've→… have, i'll/you'll/…→… will, i'd/you'd/…→… would
   - can't/cannot→can not, won't→will not, shan't→shall not
   - then a generic `n't`→` not` (don't, doesn't, didn't, isn't, aren't, wasn't, weren't, haven't, hasn't, couldn't, wouldn't, shouldn't)

   An ambiguous `'s` / `'d` always expands the same way on both sides, so the result is consistent even when it is grammatically odd. Possessive `'s` on nouns is not expanded. Its apostrophe is removed in step 9, giving `rabbit's` → `rabbits` on both sides.
7. **Numbers to words**:
   - Integers 0–9999 become words (`21` → `twenty one`, `2026` → `two thousand twenty six`).
   - Clock times `h:mm` → `ten thirty`; `:00` → `o'clock`.
   - Ordinals `1st`–`31st` → `first` … `thirty first`; `%` → ` percent`.
   - The content rule (3.4) keeps targets in word form, so this mainly normalizes recognizer output.
8. **Spelling and abbreviation map**: ok→okay, colour→color, favourite→favorite, centre→center, mr→mister, mrs→missus, ms→miz, dr→doctor, etc→et cetera.
9. Remove all characters except `[a-z0-9 ]` (this also drops the remaining apostrophes). Collapse whitespace and split into tokens.
10. **Heard side only**: drop the fillers `um, uh, er, erm, ah, hmm, mm`.

**Matching** uses a word-level weighted edit distance between target tokens T (token-derived words removed) and heard tokens H:
- Deletion (a target word missing) = **1**
- Insertion (an extra heard word) = **0.5**, so politely adding "please" or "so" barely hurts.
- Substitution = **0.5** if the two words are *near*, otherwise **1**. Words are near when their char-level similarity `1 - lev(a,b)/max(len)` is ≥ `nearThreshold` from the chapter table in 3.8 (Ch1 = 0.70; e.g., question/questions = 0.89).

`matchScore = clamp(round(100 × (1 − d / |T|)), 0, 100)`. If heard is empty after normalization → `null`. If `|T| = 0` the content validator rejects the item at build time.

The best score is taken over: every recognizer alternative (`maxAlternatives = 3`) × every accepted target (`text` + `accept[]`). The word alignment of the winning pair drives the per-word ✓ / half / ○ display.

**Worked examples (to become unit tests)**: these give the same results at `nearThreshold` 0.70 and 0.75. The tests use 0.70 (Ch1).

| # | Target | Heard | Normalized T / H | d | Score |
|---|---|---|---|---|---|
| 1 | I'm a career consultant. | I am a career consultant | `i am a career consultant` / same | 0 | **100** |
| 2 | I have two questions. | I have 2 question | `i have two questions` / `i have two question` (near sub 0.5) | 0.5 | 1−0.5/4 → **88** |
| 3 | How can I help you today? | Ｈｏｗ ｃａｎ Ｉ ｈｅｌｐ ｙｏｕ ｔｏｄａｙ？ (typed, full-width) | NFKC → identical | 0 | **100** |
| 4 | That sounds hard. | that sounds heart | `hard`/`heart` sim 0.6 → full sub | 1 | 1−1/3 → **67** |
| 5 | Tell me more. | um tell me more please | filler dropped; `please` insertion 0.5 | 0.5 | 1−0.5/3 → **83** |
| 6 | I don't like Mondays. | I do not like Monday | `i do not like mondays` / `… monday` (near) | 0.5 | 1−0.5/5 → **90** |
| 7 | Nice to meet you. | *(empty / only "um")* | H = [] | n/a | **null** → "nothing heard" path |
| 8 | Hello, I'm {{player}}. (player = "Aoi") | hello i'm a oi | T = `hello i am` (token excluded); H = `hello i am a oi` → tail trimmed to `hello i am` | 0 | **100** |

**Token rule** (example 8): `zztokenzz` sentinels are removed from T before alignment, because the recognizer mangles names.
- Sentinel at the **end** of the target: heard words after the last aligned target word are trimmed before scoring.
- Sentinel in the **middle**: the heard words between the aligned neighbouring target words are ignored.
- Without the trim, example 8 would score 67 (2 insertions × 0.5).

### 3.7 Feedback and animation moments
| Score | Plant stage | Companion | Sound |
|---|---|---|---|
| null | seed stays, small "?" bubble | try-again: `聞こえなかったよ。もう一回どうぞ` | none |
| 0–39 | seed cracks, tiny shoot | try-again + a tip that targets the first missed word | soft tap |
| 40–69 | sprout with 2 leaves | happy-ish: `いい感じ！` | leaf rustle |
| 70–89 | leafy stem with a bud | happy | two-note chime |
| 90–100 | bud opens into a flower | proud (if the 3rd ≥90 in a row) | three-note chime |

- The plant never shrinks. A retry only grows it further if the new attempt is better.
- On the results screen, all the phrase pots sit side by side as a small garden row.
- Reduced motion: stages swap with a 150ms crossfade. The pulsing mic becomes a static "listening" badge with the text `聞いています…`.

### 3.8 Difficulty scaling (Ch1 → Ch6)
| | Ch1 | Ch2 | Ch3 | Ch4 | Ch5 | Ch6 |
|---|---|---|---|---|---|---|
| Phrase length (words) | 2–6 | 3–8 | 5–10 | 6–12 | 8–14 | 8–16, 2 sentences |
| Items per game | 4–5 | 5 | 5–6 | 6 | 6 | 6–7 |
| Auto-play speed | slow first, then normal | normal | normal | normal | normal | normal; slow on request |
| JA meaning shown | always | always | tap to show | tap to show | tap to show | hidden (tap to show) |
| Text visible while speaking | yes | yes | yes | fades after 3s ("memory mode" optional) | fades after 2s | **listen-only** first try (text appears after attempt 1) |
| Near-match threshold | 0.70 | 0.75 | 0.75 | 0.80 | 0.80 | 0.85 |
| `idleHintSec` | 12 | 15 | 20 | 25 | 30 | off |

### 3.9 `{{companion}}` hint behaviour
- **H1**: shows `tip_ja` (stress, a linking sound, a mouth-shape tip written in plain JA) and plays the slow audio.
- **H2**: plays only the focus words slowly, one at a time.
- **H3** (only after 2 low attempts): a "say it with me" mode. TTS plays slowly and the words light up in time, karaoke style, as a timing guide. The player speaks right after.
- Hints are free in `say-it`.
- After a `null` result the companion explains the likely reason (`もう少し大きな声で` / `スマホに近づいて`), never "you were wrong".

### 3.10 Accessibility
- Mic button: `aria-label="話す（タップで録音開始）"`. While listening it changes to `aria-label="録音中。タップで停止"` with `aria-pressed="true"`.
- Results are announced: `4語中3語一致。スコア75。` The per-word results are also a list with ✓/△/○ glyphs and text.
- Screen-reader users: TTS model audio may overlap the screen reader's speech. So the phrase auto-plays only on the first item. After that, play is manual.
- Colour-independent: leaf ✓ / half-leaf △ / empty circle ○ glyphs plus underline styles (solid / dashed / dotted).
- Reduced motion: see 3.7.
- Keyboard: see 3.3.

### 3.11 Mic permission flow
1. **First `say-it` ever**: before the first `recognition.start()`, a pre-permission card explains: `{{companion}}があなたの声を聞いて植物を育てます。声は文字にするために使われ、アプリには保存されません。` It also notes that Chrome may send the audio to Google's speech service to convert it, which is *to verify* in P7 (3.16).
   - Buttons: **マイクを使う** (primary) / **マイクなしで遊ぶ** (go to the fallback chooser).
2. Tapping **マイクを使う** calls `recognition.start()` inside the tap handler (a user gesture). Chrome then shows its own prompt.
3. Where supported, `navigator.permissions.query({name:'microphone'})` is used to skip the card when the state is already `granted`, or to go straight to the denied help when it is `denied`. Support for this is *to verify*, so the code must work without it.
4. The choice is stored in `cb-mic-pref` (`'granted-once' | 'declined' | 'denied'`). If the player chose "マイクなしで遊ぶ", the app does not ask again automatically. A small `🎤 マイクを試す` button stays on every `say-it` screen.

### 3.12 Fallback chooser (shared by all failure paths)
When speech can't be used, a sheet offers:
- **⌨ 書いて答える (Typed)**: a text field (`lang="en"`, `autocapitalize="off"`, `autocomplete="off"`, `spellcheck="false"`). It is scored by `matchScore`. Gboard's own voice-typing key still works here. That is fine and even good. The event `meta.inputMode` stays `'typed'`.
- **👂 聞いて自分で評価 (Listen & self-rate)**: the player listens, says it aloud, and taps 言えた! / まあまあ / むずかしい. Scores are as in 3.5.
- The choice persists for the rest of this game. The player can switch at any time via the ⌨ button or `🎤 マイクを試す`.

### 3.13 Failure paths
| Situation | Detection | Behaviour |
|---|---|---|
| **Unsupported** | `!('SpeechRecognition' in window) && !('webkitSpeechRecognition' in window)` | No mic button. A banner says `このブラウザは音声認識に対応していません`. The fallback chooser opens directly. TTS still works if `speechSynthesis` exists. If TTS is missing too, the text is shown with the hint "read it aloud", and self-rate is the default. |
| **Offline** | `navigator.onLine === false` at game start, or `onerror` `network` | Banner `オフラインです。書いて答えるか、自分で評価してね`. The fallback chooser opens. When `online` fires, `🎤 マイクを試す` becomes active again. (Whether Android Chrome can recognize offline is *to verify*.) |
| **Mic denied** | `onerror` `not-allowed` / `service-not-allowed`, or permission state `denied` | A help card with JA steps: Chrome ⋮ → 設定 → サイトの設定 → マイク → this site → 許可. For an installed PWA: long-press the app icon → アプリ情報 → 権限. The exact menu path is *to verify*. Then the fallback chooser. Never loop the prompt. |
| **Nothing heard** | `onerror` `no-speech`, or `onend` with no result, or heard normalizes to empty | `null` attempt (not counted). The companion gives a tip. After **3 nulls in a row** on one item, it offers the fallback chooser for that item only. |
| **No mic hardware** | `onerror` `audio-capture` | Same as denied, but the message is `マイクが見つかりません`. |
| **Wrong language / garbage** | Very low score, and the **raw** heard text (before step 9 strips it) contains kana/kanji after NFKC | Tip: `英語で話してみてね`. It counts as a normal low attempt. |
| **Recognition hangs** | No `onresult`/`onend` within 10s of `onspeechend` | `abort()`, treated as `null`. |
| **Aborted** | `onerror` `aborted` (our own pause/abort) | Ignored silently. |
| **TTS unavailable / no en voice** | `speechSynthesis.getVoices()` has no `en-*` voice after `voiceschanged` + 2s | Use the default voice with `lang='en-US'`. If speaking fails, show the text plus a note `音声が使えません`. The game still works. |

### 3.14 Recognition config (starting values; tune after P7)
```ts
rec.lang = 'en-US';
rec.interimResults = true;     // only for the live "listening" text preview; score final result only
rec.maxAlternatives = 3;
rec.continuous = false;        // one utterance per tap
```
- Always `speechSynthesis.cancel()` before `start()`.
- Never call `start()` while a previous session is still active: wait for `onend`.
- The mic must not open while TTS is speaking (see the checklist).

### 3.15 Privacy note
No audio is recorded or stored by the app. Only the normalized best "heard" string of a missed item may be saved in `mistakes[].given` (it syncs to Supabase with the progress row). This must appear in the pre-permission card wording and in PRODUCT.md.

### 3.16 P7 tech-spike checklist: Android Chrome quirks (all **to verify on device**; nothing here is assumed)
Test in a Chrome tab **and** as an installed PWA, on her phone, with Wi-Fi, mobile data and airplane mode. Record each result in `test-report.md`.
- [ ] `webkitSpeechRecognition` exists, and an unprefixed `SpeechRecognition` does or doesn't. *To verify on device.*
- [ ] Recognition works only over HTTPS (CF Pages) and fails on a LAN IP over http. *To verify on device.*
- [ ] Recognition needs a network connection, or Chrome has on-device recognition for en-US on this phone. What error does airplane mode produce (`network`? `service-not-allowed`?). *To verify on device.*
- [ ] Whether the first `start()` must be inside a user gesture, and whether later starts can be programmatic. *To verify on device.*
- [ ] Does the permission prompt persist after a grant: per origin in a tab vs in the installed PWA? Does the PWA re-prompt after reinstall? *To verify on device.*
- [ ] `navigator.permissions.query({name:'microphone'})` is supported and its state matches reality. *To verify on device.*
- [ ] Android plays a system "beep" on start/stop. Is it audible, and does it get captured into the result? *To verify on device.*
- [ ] Silence timeout: how long after speech ends before `onend` (expected a few seconds), and is there a timeout if nothing is said at all? *To verify on device.*
- [ ] Interim results arrive duplicated or growing ("how", "how can", "how can I…"), and final results are sent once. Check `continuous=false` vs `true` (repeated final segments have been reported on Android). *To verify on device.*
- [ ] `maxAlternatives = 3` returns more than one alternative on Android, or only one. *To verify on device.*
- [ ] `confidence` values are meaningful or always 0 / 1 (the design does not depend on confidence). *To verify on device.*
- [ ] Recognized output style: does it give digits ("2") or words ("two"), auto-capitalisation, punctuation, "OK" vs "okay", contractions ("I'm" vs "I am")? Feed the samples into the normalizer tests. *To verify on device.*
- [ ] Phone UI language is Japanese while `lang='en-US'`: does recognition stay English? Does a Japanese-accented "I'm fine" come back as English or katakana? *To verify on device.*
- [ ] `speechSynthesis.getVoices()` is empty at first and needs `voiceschanged`. Which `en-US` / `en-GB` voices exist, and is the Google en-US voice natural enough at rate 0.7? *To verify on device.*
- [ ] TTS keeps playing when the screen locks or the app is backgrounded, or stops (we pause anyway). Does `cancel()` followed by an immediate `speak()` drop the new utterance? *To verify on device.*
- [ ] Do long utterances (>15s) get cut off? (Not expected with v1 phrase lengths.) *To verify on device.*
- [ ] Opening recognition right after TTS ends: is there any echo or self-recognition of the TTS voice through the speaker? Is a delay (e.g., 300ms after `onend` of the utterance) needed? *To verify on device.*
- [ ] Bluetooth earbuds: is the mic input routed through the earbuds, and does TTS output switch correctly? *To verify on device.*
- [ ] Gboard voice typing in the typed fallback works as an alternative speech route when Web Speech fails. *To verify on device.*
- [ ] Battery/thermal: 5 recognitions in a row cause no lag on her device. *To verify on device.*

---

## 4. `leaf-match`: Leaf Match

### 4.1 Goal
Fast, low-stress vocabulary recall. The player matches English words or short phrases to their Japanese meaning, a picture, or their sound. Every English card speaks when touched, so the sound is linked to the word every time.

### 4.2 Round flow
Per game: one board of `pairs.length` pairs (default 6), on two branches of a small tree.
1. **Board appears.** Left branch: English leaves. Right branch: partner leaves (JA / picture / 🔊). Each side is shuffled. In `hidden` reveal mode, every leaf is face-down (a plain leaf back).
2. **Pick one.** Tapping a leaf selects it (it lifts slightly with a thicker outline and a ✓-dot badge). If it is an English leaf, TTS says the word.
3. **Pick its partner** on the other branch.
   - **Match**: the two leaves glide together and join into one leaf on the tree's trunk. A small bud appears on the tree, and TTS says the English word once more.
   - **No match**: both leaves curl gently and return (in hidden mode they flip back after 900ms, or wait for a tap if reduced motion is on). The companion turns *try-again* (soft blue) and may name what the chosen card means (`それは「相談」だよ`).
4. Tapping the selected leaf again deselects it. Selecting another leaf on the same side switches the selection.
5. When all pairs are joined, the tree **blooms** with one flower per pair, then the results screen opens.

### 4.3 Inputs
| Action | Touch | Keyboard |
|---|---|---|
| Select / match | tap a leaf | arrow keys move between leaves within a branch, `Tab` switches branch, `Enter`/`Space` selects |
| Drag alternative | drag a leaf onto its partner (dnd-kit; optional, the same result as two taps) | n/a |
| Replay a word | long-press English leaf (500ms) or 🔊 icon on it | `R` on focused leaf |
| Hint | tap companion | `H` |

### 4.4 Content schema
```ts
interface LeafMatchPair {
  id: string;            // 'c1-l2-leaf-04'
  vocabId: string;       // 'v-desk' (global, for mastery)
  en: string;            // 'desk' or short phrase 'I see'
  ja: string;            // '机'
  picture?: string;      // asset key, e.g. 'pic/desk' (original illustration; required for picture-word mode)
  ttsText?: string;      // if pronunciation text differs from display (rare)
}

interface LeafMatchContent {
  gameId: 'leaf-match';
  lessonId: LessonId;
  mode: 'en-ja' | 'picture-word' | 'audio-word';  // audio-word: right branch shows 🔊 only, tap plays the word
  reveal: 'open' | 'hidden';                       // hidden = memory-style face-down leaves
  pairs: LeafMatchPair[];                          // 4..10
  distractors?: Array<{ en?: string; ja?: string; picture?: string }>; // extra unmatched leaves (Ch3+)
}
```
- Picture assets must be original art for this project.
- In `audio-word` mode the left branch shows English text and the right branch shows 🔊 icons. Tapping one plays a word, and the player matches sound to spelling.

### 4.5 Scoring
- `P` = number of pairs.
- `M` = counted mismatches:
  - **open** mode: every mismatch counts.
  - **hidden** mode: a mismatch counts **only if the partner of the first-flipped leaf had already been seen face-up earlier** (the player could have known). First-sight guesses are free.
- `Hn` = hints of level H2 or higher used.
- `score = clamp(round(100 × (1 − (M + 0.5·Hn) / (2·P))), 0, 100)`

Examples with P = 6: M=0 → 100 · M=1 → 92 · M=2 → 83 · M=4 → 67 · M=12+ → 0.
- Mistakes: one `mismatch` entry per pair that was involved in at least one counted mismatch. `itemId` and `vocabIds` refer to the pair whose correct partner was expected (the first-selected leaf). `expected` is the correct partner and `given` is the chosen one.
- Distractor leaves never match. Tapping a distractor as the second leaf counts as a mismatch under the same rules.

### 4.6 Feedback and animation moments
- **Select**: lift 4px plus outline plus a ✓-dot badge. Reduced motion: outline and badge only.
- **Match**: the two leaves glide to the trunk (250ms ease-out) and a bud pops. A text toast `desk = 机 ✓`.
- **Mismatch**: the leaves curl and return (200ms). An icon ↺ and the text `ちがうペアだよ` (or the meaning hint). No shake.
- **Streak of 3 matches**: a small leaf-shaped spark appears near the companion (nothing under reduced motion), and the companion becomes *proud*.
- **Board clear**: the tree flowers. Reduced motion: an instant swap to the flowering image.
- In hidden mode under reduced motion, the flip becomes a crossfade between back and front.

### 4.7 Difficulty scaling
| | Ch1 | Ch2 | Ch3 | Ch4 | Ch5 | Ch6 |
|---|---|---|---|---|---|---|
| Pairs | 4–6 | 6 | 6–8 | 8 | 8–10 | 10 |
| Modes used | en-ja, picture-word | + audio-word | all | all | all | mostly audio-word |
| Reveal | open | open, hidden on review | hidden allowed | hidden | hidden | hidden |
| Content | single words | words + 2-word phrases | phrases (life roles) | collocations ("reskill workers") | abstract nouns (values) | phrases + near-synonyms |
| Distractors | 0 | 0 | 1 | 2 | 2 | 3 (look-alike words) |
| JA side | always | always | always | sometimes EN definition instead of JA (`en-def`, P2 to confirm) | EN definition | EN definition |
| `idleHintSec` | 10 | 12 | 15 | 20 | 25 | off |

(The EN definition partner for Ch4+ would need a schema field `def?: string`; it is added in the Ch4 content phase, not v1.)

### 4.8 `{{companion}}` hint behaviour
- **H1 (free)**: says a memory tip for the selected English leaf, e.g. its first sound or the lesson scene where it appeared (`お店の場面で出てきたね`).
- **H2 (0.5 penalty)**: the correct partner glows softly with a dotted outline (not colour alone).
- **H3 (0.5 penalty, also logged as `hint-reveal`)**: the companion joins the pair itself while the player watches. TTS says the word.
- With no leaf selected, H1 suggests where to start: `{{companion}}: "Start with a word you know!"`

### 4.9 Accessibility
- Each leaf is a `button`:
  - Face-up: `aria-label="英語: desk。タップで音声"` / `aria-label="日本語: 机"` / `aria-label="絵: 机のイラスト"` (pictures have JA alt text in content).
  - Face-down: `aria-label="葉っぱ 3、裏向き"`.
  - Selected: `aria-pressed="true"`. Matched leaves are removed from the tab order and announced: `desk と 机、ペア成立。残り4組`.
- Branches are `role="group"` with `aria-label="英語の葉"` / `aria-label="意味の葉"`.
- Hidden mode with a screen reader: memory load is unfair via audio. A web page cannot detect a screen reader, so **the pause-menu toggle "めくりなしモード" (also offered in onboarding accessibility settings) forces open mode**, and hidden-mode content plays open. Scoring is unchanged.
- Colour-independent: selected, matched and hinted states each have a distinct outline style plus a glyph.

### 4.10 Failure and fallback paths
- **No TTS**: words are still shown. In `audio-word` mode the game falls back to `en-ja` for that game, with a one-line notice.
- **Missing picture asset**: that pair falls back to `en-ja` display. A console warning appears in dev, and the content validator flags it.
- **Too few pairs for the board** (content error): the content validator fails the build. At runtime, if <2 pairs, the game is skipped and the lesson continues (no event).
- **Interrupted**: the checkpoint saves which pairs are matched and the counts. Resume rebuilds the board with those pairs already joined.

---

## 5. `session-choices`: Session Choices

### 5.1 Goal
Practise real career-consulting replies. A client speaks, and the player picks the best consultant reply from 3–4 options. The game teaches *why* a reply is good (empathy, open questions, active listening, rapport), and wrong choices get a kind explanation, never a "fail".

### 5.2 Round flow
Per game: one short dialogue of `turns.length` turns (default 5).
1. **Scene.** The `{{office}}` room is shown with the client character (from lessons.md) and the client's **trust plant**, a small potted plant beside them that grows as rapport grows.
2. **Client line.** It appears in a speech bubble and TTS reads it (🔊 to replay, 🐢 slow). JA translation is available behind a `訳` button (shown by default in Ch1).
3. **Choose.** 3–4 reply cards (EN), stacked vertically, full width. Each card has a 🔊 to hear it before choosing. Tapping a card selects it, and **決定** (Confirm) commits it. The two steps prevent accidental taps.
4. **Reaction.**
   - **best**: the client reacts warmly (`clientReaction`), the trust plant grows a leaf, and the companion is *happy*. A ✓ panel shows the skill earned: `✓ 共感 (empathy)` plus a one-line JA why.
   - **good**: the client responds okay, and the trust plant grows a small leaf. A △ panel: `いいね！でも、もっといい返し方があるよ` plus the why. **つぎへ** continues. **ベストを見る** shows the best reply (unscored) before continuing.
   - **poor**: the client hesitates (a gentle body-language change, never crying or anger), and the trust plant stays the same (it never shrinks). An ↺ panel gives a **kind explanation** in JA plus the model idea (`アドバイスはまだ早いかも。まずは気持ちを聞いてみよう`). The poor card is greyed out with `↺ 試した` and the player picks again from the remaining cards. Repeat until a best or good reply is chosen.
5. After the last turn: a closing line by the client. The trust plant flowers by the result band, then the results screen with a **skill breakdown**.

Branching: v1 is **linear**. Every choice leads to the same next turn, and `clientReaction` differs per choice. The `next` field is reserved for later chapters (5.4).

### 5.3 Inputs
| Action | Touch | Keyboard |
|---|---|---|
| Hear client / reply | tap 🔊 | `L` (client), `1`–`4` + `P` (preview reply) |
| Select reply | tap card | `1`–`4`, or arrows + Enter |
| Confirm | tap 決定 | Enter |
| Show translation | tap 訳 | `J` |
| Hint | tap companion | `H` |

### 5.4 Content schema
```ts
type SkillTag =
  | 'rapport'            // c1-l1..l3: greeting, polite opening
  | 'active-listening'   // c1-l4: backchannel, paraphrase
  | 'open-question'      // c1-l5
  | 'empathy'            // c1-l6: naming feelings
  // later rungs (not used in v1 content):
  | 'interests-strengths' | 'life-roles' | 'future-of-work' | 'values-decision' | 'goal-setting' | 'action-planning';

type AntiPatternTag =    // used to explain poor choices; never scored as "skills"
  | 'advice-too-soon' | 'closed-question' | 'judging' | 'changing-topic' | 'talking-about-self' | 'too-casual' | 'ignoring-feeling';

interface SessionChoice {
  id: string;                    // 'c1-l5-ses-03-b'
  text: string;                  // EN reply, tokens allowed
  quality: 'best' | 'good' | 'poor';
  skills: SkillTag[];            // what a best/good reply demonstrates (must be ⊆ content.scoredSkills)
  antiPatterns?: AntiPatternTag[];  // why a poor/good reply is weaker
  why_ja: string;                // kind explanation (all qualities)
  clientReaction: string;        // client's EN response to this choice
  clientReaction_ja?: string;
  next?: string;                 // reserved: turn id for branching (Ch3+)
}

interface SessionTurn {
  id: string;                    // 'c1-l5-ses-03'
  clientLine: string;            // EN
  clientLine_ja: string;
  clientMood?: 'shy' | 'worried' | 'calm' | 'hopeful' | 'relieved';  // drives client art/pose
  choices: SessionChoice[];      // 3..4; exactly one 'best'; at least one 'poor'
  hint_ja?: string;              // H1 text; default generated from the best choice's skill
  vocabIds?: string[];
}

interface SessionChoicesContent {
  gameId: 'session-choices';
  lessonId: LessonId;
  clientId: string;              // character from storyline/lessons, e.g. 'client-shy-rabbit'
  scoredSkills: SkillTag[];      // ladder scope: only skills taught up to this lesson
  openingLine?: string;          // client's first line before turn 1 (unscored)
  closingLine: string;
  turns: SessionTurn[];          // 3..8
}
```

**Ladder scope rule (Spine "nothing appears before its rung")**:
- `scoredSkills` for a lesson may only include skills introduced in that lesson or earlier.

| Lesson | `scoredSkills` |
|---|---|
| `c1-l3` | `['rapport']` |
| `c1-l4` | `['rapport', 'active-listening']` |
| `c1-l5` | `['rapport', 'active-listening', 'open-question']` |
| `c1-l6` and later | all four |

(`c1-l1`, `c1-l2` do not use this game. P2 confirms the exact mapping.)
- The content validator checks: every `choice.skills ⊆ scoredSkills`, exactly one `best` per turn, and at least one `poor` per turn.
- Poor choices are explained with `antiPatterns` that must also be fair at that rung. In `c1-l3`, a poor choice can be `too-casual` or `changing-topic`, not "you failed to empathise", because empathy has not been taught yet.

### 5.5 Scoring
- Points per turn, based on the **first** confirmed pick only: **best = 3, good = 1, poor = 0**.
- If H2 was used on the turn before the first pick, best is worth **2** (good and poor are unchanged).
- If H3 was used before the first pick, the turn is worth **0** (and logs `hint-reveal`).
- `score = round(100 × Σ points / (3 × N))`, where N = number of turns.
- Example with N = 5: best, best, good, best, poor → 3+3+1+3+0 = 10 / 15 → **67** (1 leaf).
- **Skill breakdown** (results screen and `meta.skillScores`): for each skill k in `scoredSkills`, `skillScore_k = round(100 × points on turns whose best choice has skill k / (3 × count of those turns))`. Skills with no turns are not shown.
- **Mistakes**: one `wrong-choice` per turn whose first pick was not best. `skill` = the best choice's first skill, `expected` = best text, `given` = first-pick text.

### 5.6 Feedback and animation moments
- **Trust plant**: grows one stage per best (half stage per good). It flowers at the end if score ≥ 90, buds at ≥ 70, and stays leafy otherwise. It never wilts.
- **Client poses** (original art):
  - shy: looks down
  - worried: hands together
  - calm: sits back
  - hopeful: leans in
  - relieved: smiles

  Poses change on best replies. These are visual only and duplicated in the alt text.
- **Skill badge** fly-in on best: a ✓ chip with the skill name in JA and EN (fades in place under reduced motion).
- **Kind-explanation panel** for poor: a soft-blue card with an ↺ icon, the companion in its *try-again* mood, and the explanation. The player dismisses it with **もう一度えらぶ**.
- At the end, the client's closing line plays with a small sparkle in the `{{office}}` window (a static image under reduced motion).

### 5.7 Difficulty scaling
| | Ch1 | Ch2 | Ch3 | Ch4 | Ch5 | Ch6 |
|---|---|---|---|---|---|---|
| Turns | 3–5 | 5 | 5–6 | 6 | 6–7 | 7–8 |
| Choices per turn | 3 | 3 | 4 | 4 | 4 | 4 |
| Option closeness | best vs clearly poor | 1 near-miss "good" | 2 plausible options | subtle (both kind; one more open) | subtle | very subtle, culturally aware |
| Client line length | 1 short sentence | 1–2 | 2 | 2–3 | 2–3 | 3, with hesitation, filler |
| JA translation | shown | shown | behind 訳 | behind 訳 | behind 訳 | behind 訳, reply cards EN only |
| Reply preview audio | yes | yes | yes | yes | yes | yes |
| Branching (`next`) | no | no | yes (2 paths) | yes | yes | yes, returning Ch1 client |
| Skills in scope | rapport → +listening → +open Q → +empathy | + interests/strengths (RIASEC) | + life roles | + future of work | + values/decision, goals | + action planning, all |
| `idleHintSec` | 15 | 20 | 25 | 30 | 30 | off |

### 5.8 `{{companion}}` hint behaviour
- **H1 (free)**: reminds the player of the skill without naming the answer: `What や How で始まる質問はどれかな？` (open-question) / `まず気持ちを言葉にしてあげよう` (empathy).
- **H2 (best capped at 2 points)**: one poor choice fades out with the label `これはちがうかも`.
- **H3 (turn counts as a mistake, `hint-reveal`)**: the best reply gets a dotted outline and a 🌱 icon. The player still taps it.
- Ch1 companion phrasing is curious and learning too (`人間って、こういうとき何て言うんだろう？`). In Ch6 it is a peer (`I'd go with an open question here. What do you think?`).

### 5.9 Accessibility
- The dialogue history is an `ol` with `aria-label="会話"`. New lines are announced via the live region: `お客さん: I don't know what job is right for me.`
- Reply cards are a `radiogroup` (`aria-label="返事をえらぶ"`) with radio items, plus a separate 決定 button. Arrow keys move between them.
- Result panels have an icon (✓ / △ / ↺), a text label (`ベスト` / `いいね` / `もう一度`), and explanation text. They never rely on colour alone.
- Client mood is given in alt text (`ウサギのお客さん、少し安心した様子`).
- Reduced motion: no fly-ins. The plant swaps stages with a crossfade.

### 5.10 Failure and fallback paths
- **No TTS**: text only. The 🔊 buttons are hidden, with a one-time notice.
- **Content error** (no best / no poor / skill outside scope): build-time validator failure. At runtime, a malformed turn is skipped and excluded from N.
- **All choices tried down to the best by elimination**: allowed. The score already uses the first pick.
- **Interrupted**: checkpoint after each confirmed turn.

---

## 6. `sentence-garden`: Sentence Garden

### 6.1 Goal
Build accurate sentences. Each item uses one of three modes, all tied to the lesson's grammar point:
- **order**: arrange word tiles (seeds) into a correct sentence (garden row).
- **gap**: fill the missing word.
- **fix**: find and correct the one mistake.

### 6.2 Round flow
Per game: `items.length` items (default 6), and modes can be mixed. Each item card shows the JA meaning at the top (if enabled) and a 🔊 button that is **disabled until the item is solved** (otherwise the audio gives away the answer). In Ch1 there is an option to enable it early as a hint (H2).

**order mode**
1. Seed tiles (words) lie shuffled in a seed tray. Above them is an empty garden row (furrow) with N soil spots.
2. Tap a seed → it hops to the next empty spot. Tap a placed seed → it returns to the tray. Drag also works: drag into any spot, or reorder within the row.
3. When all spots are full, **チェック** becomes enabled.
4. Check:
   - **Correct** (matches `answer` or any `acceptAlso`): every seed sprouts in a wave left to right, and TTS reads the sentence.
   - **Wrong**: the seeds that are in the correct position stay planted with a ✓ mark. The others hop back to the tray with an ↺ mark, and the player tries again.

**gap mode**
1. A sentence with one blank (a soil hole). Below it are 3–4 word options, or a text field in later chapters (typed).
2. Tap an option → it fills the hole → **チェック**.
3. Correct: a sprout grows from the hole. Wrong: a JA reason (`grammarTag` explanation), then the player tries again (the wrong option is greyed out with ↺).

**fix mode**
1. A sentence with exactly one wrong word (a weed). Every word is a tappable chip.
2. Step 1: tap the weed. If the wrong word is tapped, that chip gets a ↺ mark and the companion gives a gentle nudge.
3. Step 2: once the right word is found, choose the correction from options (Ch1–3) or type it (Ch4+).
4. Correct: the weed turns into a flower, and TTS reads the corrected sentence.

Up to **3 checks per item**. After the 3rd wrong check, H3 is applied automatically: the answer is shown and the player places it.

### 6.3 Inputs
| Action | Touch | Keyboard |
|---|---|---|
| Place / remove tile | tap tile | arrows to move focus in tray/row, `Enter` places/removes; `Alt+←/→` moves a placed tile within the row |
| Drag tile | drag (dnd-kit pointer + touch sensors; 8px activation distance so taps still register) | dnd-kit keyboard sensor: `Space` pick up, arrows move, `Space` drop, `Esc` cancel |
| Choose gap option | tap | `1`–`4` or arrows + Enter |
| Type (gap/fix later chapters) | on-screen keyboard | physical keyboard |
| Select weed word | tap chip | arrows + Enter |
| Check | tap チェック | `Enter` when the row is full |
| Clear row | tap ↺ リセット | `Backspace` returns last placed tile |
| Hint | tap companion | `H` |

### 6.4 Content schema
```ts
interface SGBase {
  id: string;                 // 'c1-l7-sg-04'
  ja: string;                 // meaning / instruction
  grammarTag: string;         // e.g. 'present-simple-vs-continuous', 'wh-question', 'be-verb'
  explain_ja: string;         // kind explanation shown on wrong check
  vocabIds?: string[];
}

interface SGOrderItem extends SGBase {
  mode: 'order';
  answer: string;             // 'What do you like about your job?'
  tiles?: string[];           // default: normalize(answer) split on spaces → lowercase, no punctuation
                              // (proper nouns / 'I' keep their display case via the tile label)
  distractors?: string[];     // extra tiles not in the answer (Ch3+)
  acceptAlso?: string[];      // other correct orders: 'Today I am tired.' for 'I am tired today.'
}

interface SGGapItem extends SGBase {
  mode: 'gap';
  before: string;             // 'The robot '
  after: string;              // ' a new job.'
  answer: string;             // 'wants'
  options?: string[];         // ['want', 'wants', 'is wanting']; omit → typed input
  acceptAlso?: string[];      // typed alternatives
}

interface SGFixItem extends SGBase {
  mode: 'fix';
  sentence: string;           // with the error: 'She work at a bakery.'
  errorIndex: number;         // 0-based word index of the weed: 1
  correction: string;         // 'works'
  fixOptions?: string[];      // ['works', 'working', 'worked']; omit → typed
  acceptAlso?: string[];
}

type SentenceGardenItem = SGOrderItem | SGGapItem | SGFixItem;

interface SentenceGardenContent {
  gameId: 'sentence-garden';
  lessonId: LessonId;
  items: SentenceGardenItem[];  // 4..8
}
```
- Comparisons for typed answers use the `say-it` `normalize()` steps 2–9 (no filler removal).
- **Order tiles are punctuation-free and case-neutral.** The row display capitalises the first word automatically and adds the answer's final punctuation (`.` / `?` / `!`) after the last spot. The check is `normalize(tiles joined) === normalize(answer or any acceptAlso)`, so `Today I am tired.` is buildable from `i / am / tired / today`.

### 6.5 Scoring
- Per item:
  - Correct on check 1 = **100**, check 2 = **60**, check 3 = **30**, solved after H3 = **20**.
  - If H2 was used before the correct check, the item's value is capped at **70**.
  - Fix mode: tapping the wrong word in step 1 does **not** use up a check. Only the correction submission counts. The first two wrong taps are free, and a third wrong tap triggers H2 automatically (cap 70).
- `score = round(mean(itemScore))`.
- Mistakes: if the item was not correct on check 1, log one entry. Its kind is `wrong-order` / `wrong-gap` / `missed-error` by mode, or `hint-reveal` if H3 was used. Include `grammarTag`, `expected` (the answer) and `given` (the first wrong attempt).

### 6.6 Feedback and animation moments
- **Tile placement**: a seed hops in a 120ms arc into the soil (an instant move under reduced motion), with a soft "pip" sound.
- **Correct**: seeds sprout in a wave (40ms stagger). The full sentence is read aloud and a ✓ banner says `正解！`. Under reduced motion all sprout at once with a crossfade.
- **Partly correct order**: correctly placed seeds keep a ✓ leaf. Misplaced ones return with ↺. The companion turns *try-again* (soft blue) and shows `explain_ja`.
- **Fix mode**: the weed chip has a subtle wavy underline only *after* the player finds it. Before that, all chips look identical (no visual give-away). Weed → flower morph on success.
- **Item streak**: 3 first-try items in a row add a butterfly to the garden scene (static under reduced motion).

### 6.7 Difficulty scaling
| | Ch1 | Ch2 | Ch3 | Ch4 | Ch5 | Ch6 |
|---|---|---|---|---|---|---|
| Items | 4–6 | 6 | 6 | 6–7 | 7 | 8 |
| Order: tiles | 3–6 | 5–7 | 6–9 + 1 distractor | 8–10 + 2 | 10–12 + 2 | 12+ two clauses + 3 |
| Gap | options (3) | options (3) | options (4) | typed with first letter shown | typed | typed, two gaps |
| Fix | options, error in a highlighted half | options | options | typed correction | typed | typed; subtle errors (articles, tense agreement) |
| Mode mix | mostly order | order + gap | all three | all three | fix-heavy | all, weighted to fix |
| JA meaning | shown | shown | shown | tap to show | tap to show | hidden |
| Grammar | be-verb, wh-questions, present simple/continuous (per lessons.md) | likes/strengths, can | frequency, balance | future, comparatives | conditionals, should/might | past experiences, plans |
| `idleHintSec` | 12 | 15 | 20 | 25 | 30 | off |

(The grammar per chapter is indicative only. lessons.md owns the real grammar points.)

### 6.8 `{{companion}}` hint behaviour
- **H1 (free)**: shows the grammar reminder (`explain_ja` shortened), e.g. `主語が he/she のときは動詞に s がつくよ`.
- **H2 (cap 70)**:
  - order: the first word plants itself (and is locked).
  - gap: options are reduced to 2.
  - fix: highlights the half of the sentence that has the weed.
  - In Ch1 it also unlocks the 🔊 audio.
- **H3 (20 pts, `hint-reveal`)**: shows the full answer for 3s (or until tapped under reduced motion). The row then resets, and the player rebuilds it, with the correct next tile gently outlined at each step.

### 6.9 Accessibility
- Tiles are `button`s:
  - In the tray: `aria-label="単語: like。タップで並べる"`.
  - In the row: `aria-label="3番目: like。タップで戻す"`.
  - The row is `role="list"` with `aria-label="文の並び"` and is read in order after each change: `今の文: What do you like`.
- Drag is never required. Tap and keyboard achieve everything (6.3), and the dnd-kit keyboard sensor has screen-reader announcements set in JA.
- Gap/fix options are a `radiogroup`. The typed field has `aria-describedby` pointing at the sentence.
- Feedback per tile: ✓ / ↺ glyph plus text, not colour alone.
- Reduced motion: see 6.6.

### 6.10 Failure and fallback paths
- **Duplicate words in the answer** (e.g., two "the" tiles): tiles are interchangeable. The check compares normalized text, not tile ids.
- **Ambiguous correct orders**: authors must list them in `acceptAlso`. If the player builds a grammatical order that is missing from it, the playtest log captures it. There is also a **「これも正しいと思う」** button (report) on the wrong-answer panel. It saves the attempt locally for review and does not change the score.
- **Typed input with a Japanese IME on**: NFKC handles full-width letters. If the input still contains kana or kanji, the companion says `英語入力に切り替えてね` and the attempt does not use up a check.
- **No TTS**: the solved-sentence audio is skipped silently (the text is still shown).
- **Interrupted**: checkpoint per item.

---

## Finale mode for Session Day (`c1-l8`)

### 7.1 Concept
The chapter finale is a full mini consulting session at `{{office}}`. It chains all 4 games as the **four parts of one session**, in story order, with one client: **Bramble**, the young hedgehog from storyline.md who wants to join the island mail team but worries he is too slow. His worry and words carry through all four parts, so each game feels like a step of the job rather than a quiz.

| Segment | Game | Session step (story) | Content focus | Scored skills |
|---|---|---|---|---|
| 1 | `leaf-match` | **Before Bramble arrives**: `{{companion}}` and `{{player}}` review his intake note | 6 words from c1-l1…l7 that the client will use (job, feeling words) | vocab |
| 2 | `say-it` | **Welcome**: greet the client, introduce yourself, open the session | 3–4 phrases: greeting, self-intro, "How can I help you today?", plus the closing summary line (lessons.md's "summary" stage folds into this round as a rehearsal of the opening and closing script) | speaking |
| 3 | `session-choices` | **The session**: listen, ask open questions, show empathy | 6 turns with Bramble, all four Ch1 skills in scope | rapport, active-listening, open-question, empathy |
| 4 | `sentence-garden` | **Session notes**: write a short summary for the file | 4 items, mixed modes, e.g. "Bramble feels worried because …" | grammar of c1-l1…l7 |

### 7.2 Flow
1. **Intro scene**: `{{office}}` morning. The companion says `Today is Session Day!` (its leaf antenna is **warm orange**, nervous, matching Ch1's unsure companion; it turns fresh green once Bramble smiles).
2. **Segment card** before each part: the title, the session step in JA (`ステップ 2/4: あいさつ`), and a 1-line goal. A **Session path** progress strip at the top shows four stepping stones, which replaces the per-game seed bar's chapter context. The per-game seed bar is still shown inside each segment.
3. Each segment runs in the normal `GameShell`, and the content comes from the `c1-l8` lesson data (four content blocks, one per round). Story lines are in storyline.md; target items follow the lessons.md grammar ladder.
4. **Between segments**: a short story beat (2–3 lines, skippable) and a checkpoint save. If the player exits, Session Day resumes at the next unplayed segment, and earlier segment results are kept.
5. **Session Report**: a combined results screen.
   - The office garden shows four pots (one per segment), each grown by its leaves.
   - The finale score is shown (7.3).
   - The skill breakdown from segment 3 is shown.
   - "Look back" merges the mistakes of all segments.
6. **Promotion ceremony** follows the Spine: the new rank title **Assistant Consultant**, the office upgrade (greenhouse desk → real office room), Riverbend opens, and the bonus episode unlocks. Ceremony content and gating belong to storyline.md / progression.md / achievements.md.

### 7.3 Finale scoring
- Each segment emits its **own normal `GameResultEvent`** with `lessonId: 'c1-l8'` and the segment's real `gameId`. This uses no new ids and no change to the core shape, so the four results feed progression exactly like normal games.
- **Session score** (shown in the Session Report; used by achievements such as "perfect session"):
  `sessionScore = round(0.2·leafMatch + 0.2·sayIt + 0.4·sessionChoices + 0.2·sentenceGarden)`. Session Choices is weighted double because the session itself is the core of the job.
  `sessionLeaves` uses the shared leaves rule on `sessionScore`.
- **There is no separate Session Day event** (rejected in the consistency pass). The progression store derives the session result from the four `c1-l8` events (`meta.finaleSegment` 1–4):
  - `sessionScore` from the formula above, using each game's score in the latest completed Session Day run.
  - `sessionLeaves` = leaves rule (2.4) applied to `sessionScore`.
  - Session duration = the sum of the four `durationMs`.
  - A run is complete when all four segments have an event. On a replay, all four are replayed in order, so a run's four events always belong together.
- **No fail gate (recommendation)**: completing all four segments triggers the promotion at any score. A low score suggests "もう一度 Session Day" for a better garden but never blocks the story. Whether promotion also needs a minimum is a **progression.md decision**.
- Replaying Session Day: every segment is replayed in order, so the session stays coherent. There is no single-segment replay from the report, though "Practice mistakes" remains available.

### 7.4 Finale-specific accessibility and fallbacks
- The finale takes about 15–20 min. A visible "途中で休憩できます (progress saved)" note appears on the intro, and pausing between segments is encouraged.
- If speech is unavailable, segment 2 uses the `say-it` fallback chooser. The finale is never blocked by the mic.
- Reduced motion: the stepping-stone path and the ceremony use static frames and crossfades. The ceremony keeps its sound and text.

---

## 8. Alignment points for other planners

**For curriculum (P2, `lessons.md`)**
1. **Id convention (decided, 2026-12-05 consistency pass; replaces `c1-l3-v05`-style ids)**:
   - Item id: `<lessonId>-<game-abbr>-<nn>` with abbreviations `say`, `leaf`, `ses`, `sg`. Examples: `c1-l3-say-02`, `c1-l5-ses-03`. Session choices add `-a/-b/-c/-d`.
   - Vocab id: `v-<lemma>`, global across lessons (e.g. `v-consultant`, `v-worried`). The same word always has the same vocab id, so mastery accumulates.
2. **Per lesson**: state which of the 4 games it uses and supply content matching the schemas in 3.4 / 4.4 / 5.4 / 6.4.
   - A lesson's rounds = the games listed for it in lessons.md (2–3 per lesson).
   - `session-choices` from `c1-l3` on (the first client).
   - `c1-l8` supplies all four blocks for Bramble's session (4 rounds; the summary stage is inside the say-it round).
3. **`session-choices.scoredSkills`** must follow the ladder table in 5.4: rapport (l1–l3) → +active-listening (l4) → +open-question (l5) → +empathy (l6).
4. **Say-it content rules**: numbers written as words, 2–12 words in Ch1 (2–6 preferred), `accept[]` for natural variants.
5. **Grammar tags** (`grammarTag`) should be a fixed list defined in lessons.md, so mistakes can be grouped.
6. Pictures for `picture-word` must be listed as original asset keys.

**For progression and achievements (P3/P4)**
1. Consume `GameResultEvent` exactly as in 2.5. **The leaves rule and all scoring (including `say-it` attempts and matching) are the single source of truth here; reference them, don't restate them.** XP is derived by progression.md.
2. `mistakes[].vocabIds` → Leitner box demotion; correct items → promotion (correct item ids can be derived from the content minus the mistakes).
3. Speaking achievements count a `say-it` result only when `meta.inputMode === 'speech'` (decided).
4. Session Day: four segment events with `lessonId: 'c1-l8'`. Derive `sessionScore` from them (7.3). Decide whether promotion has a score minimum (recommended: none).
5. "Retry the game" can produce several events per lesson/game. Decide whether to keep the best, the latest, or all (recommended: best for display, all for mastery).
6. A "perfect" result = score 100 (all games can reach it without hints). 3 leaves = score ≥ 90.

**For P6 design / P7 spike**
- The P7 checklist in 3.16 decides `say-it`'s defaults (near-match threshold, post-TTS delay, `continuous` flag). Results go to `test-report.md`, and then this file's 3.14 values get updated.
- The companion mood colours in 2.6 follow storyline.md's table. DESIGN.md supplies the exact tokens. Every mood must also have a face and a text label, and gold appears only at the promotion ceremony.
