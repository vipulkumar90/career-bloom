# Achievements

> Status: P4 draft (2026-12-05). This file follows the Spine in `storyline.md` and the rules in `progression.md`.
> **Rewards are story unlocks only:**
> - a bonus episode (`bonus-c1-a` …);
> - a client visit (`visit-c1-<slug>`): a short 1–2 minute drop-in scene, optionally with one tiny `say-it` line;
> - a map area (`area-c1-<slug>`): a small side spot on an island that is already open, with a one-screen story moment.
>
> There are no cosmetics, coupons or collectibles. Achievements give no XP.

## Rules

- **Medals:** bronze (early, easy), silver (needs some habit or skill), gold (a chapter-sized goal).
  - *Hidden* achievements show only a soft hint until they are earned.
- **Ch column:** the chapter in which the trigger is first reachable at the planned pace (3 sessions a week, see `progression.md` §2a).
  - **Ch1-G** means guaranteed in Ch1 for every learner.
  - **Ch1-T** means typical: a normal learner gets it during Ch1.
  - **Ch1-S** means stretch: reachable in Ch1 with replays or practice.
- **Reward rung rule:** every reward has an `available after` lesson. If the achievement fires earlier, the reward waits as a sealed letter until that lesson is done. Nothing appears before its rung.
- **Counters:**
  - Counters are cumulative across first plays, replays and watering unless the trigger says "single play-through".
  - "Best" means the stored `progress.best_leaves` / `best_score`.
  - **Speaking triggers count only `GameResultEvent`s with `meta.inputMode === 'speech'`** (`games.md` §2.5). Typed, self-rated, mixed or missing `meta` never count.
  - Leaves and scores are as defined in `games.md` §2.4 (3 leaves at score ≥ 90, 2 at ≥ 70, else 1). Ch1 has 5 `say-it` rounds (`c1-l1`, `l3`, `l4`, `l6`, `l8`), 5 `session-choices` rounds (`l3`, `l4`, `l5`, `l7`, `l8`) and fix-mistake items only in `l7` and `l8` (`lessons.md`).
- **Unlocking:**
  - Triggers are checked after every activity and every streak week close.
  - Unlocks are insert-if-absent and are never revoked.

## List (34)

### Lessons & chapter

| id | 日本語 / English | Description | Trigger (testable) | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `first-step` | 最初の一歩 / First Step | You arrived on Seedling Isle. | `c1-l1` completed | Bronze | Ch1-G | `area-c1-greenhouse-path`: the path behind the greenhouse (c1-l1) |
| `first-client` | はじめての相談 / First Client | You helped your first client. | `c1-l3` completed | Bronze | Ch1-G | `bonus-c1-a` (c1-l3) |
| `promotion-day` | 昇進の日 / Promotion Day | You became an Assistant Consultant. | `c1-l8` completed (rank 0 → 1) | Gold | Ch1-G | `visit-c1-farewell`: Ch1 clients' send-off before Riverbend (c1-l8). The finale itself grants `bonus-c1`. |
| `full-bloom-c1` | 満開のシードリング島 / Seedling Isle in Full Bloom | Every step of the island blooms. | `best_leaves = 3` on **every** round of `c1-l1`…`c1-l8` | Gold | Ch1-S | `bonus-c1-f` (c1-l8) |

### Levels & ranks

| id | 日本語 / English | Description | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `level-3` | 小さな芽 / Little Seedling | You are growing. | level ≥ 3 (350 XP) | Bronze | Ch1-G | `area-c1-orchard` (c1-l1) |
| `level-4` | ぐんぐん成長 / Growing Fast | Halfway up the first island. | level ≥ 4 (750 XP; minimum Ch1 XP is 870) | Silver | Ch1-G | `bonus-c1-b` (c1-l4) |
| `level-5` | 枝を広げて / Branching Out | Ready for the next island. | level ≥ 5 (1 300 XP; typical Ch1 total is 1 531, so it usually arrives on Session Day) | Silver | Ch1-T | `visit-c1-elder`: an elder islander shares their career story (c1-l5) |
| `level-10` | 大きな木 / Tall Tree | A big, steady tree. | level ≥ 10 (4 800 XP; about the start of Ch4) | Gold | Ch4 | `bonus-c2-b` (Ch2 finale) |
| `rank-certified` | キャリアコンサルタント誕生 / Certified! | You climbed the whole ladder. | Ch6 finale completed (rank → 6) | Gold | Ch6 | `bonus-c6-a`: epilogue (Ch6 finale) |

### Streaks

| id | 日本語 / English | Description | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `goal-week` | 今週もよくできました / Goal Week | You met your weekly goal. | A closed week has study days ≥ `weekly_goal` (first time) | Bronze | Ch1-G* | `area-c1-windmill` (c1-l1) |
| `streak-3` | 3週つづいた / Three Good Weeks | Three good weeks in a row. | `streak_weeks` ≥ 3. Weeks saved by a rest leaf keep the count but don't add to it | Silver | Ch1-T | `bonus-c1-c` (c1-l3) |
| `streak-8` | 8週の森 / Eight-Week Grove | Two months of steady growth. | `streak_weeks` ≥ 8 | Gold | Ch2 | `bonus-c2-a` (Ch2 opened, i.e. `c1-l8` done) |

\* Ch1-G assumes the default weekly goal of 3 and the planned pace. Chapter 1 spans about 4 weeks.

### Speaking (`say-it`)

| id | 日本語 / English | Description | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `first-words` | はじめての声 / First Words | Your first spoken English here. | First `say-it` result with `meta.inputMode === 'speech'` (`c1-l1` has a `say-it` round) | Bronze | Ch1-G | `area-c1-echo-cove` (c1-l1) |
| `clear-voice` | はっきり届いた / Clear Voice | Clear as a bell. | Any speech `say-it` result with `leaves = 3` (score ≥ 90) | Silver | Ch1-T | `visit-c1-rabbit`: the shy rabbit returns, braver (c1-l3) |
| `perfect-echo` | ぴったりエコー / Perfect Echo | Three crystal-clear rounds. | Counter `sayit_speech_rounds_90` ≥ 3 (speech results with score ≥ 90; replays count) | Silver | Ch1-S | `visit-c1-songbird` (c1-l2) |
| `steady-voice` | 安定した声 / Steady Voice | Steady speaking all through Ch1. | All 5 Ch1 `say-it` rounds (`c1-l1`, `l3`, `l4`, `l6`, `l8`) have `best_speech_score` ≥ 70 **and** the mean of those 5 `best_speech_score` values ≥ 80 | Gold | Ch1-S | `visit-c1-radio`: `{{town}}` radio asks you to read the morning news (c1-l8) |

### Perfect sessions

| id | 日本語 / English | Description | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `clean-round` | ノーミス / Clean Round | Every answer right the first time. | First round that earns the first-try bonus | Bronze | Ch1-T | `area-c1-stepping-stones` (c1-l1) |
| `perfect-lesson` | 満点レッスン / Perfect Lesson | A flawless lesson. | One lesson where **all** rounds get 3 leaves **in a single play-through** | Silver | Ch1-T | `visit-c1-gardener` (c1-l2) |
| `perfect-session-day` | 完璧なセッション / Perfect Session Day | A perfect consulting session. | All 4 rounds of `c1-l8` with 3 leaves in a single play-through | Gold | Ch1-S | `bonus-c1-e` (c1-l8) |

### Vocab mastery (watering)

| id | 日本語 / English | Description | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `first-watering` | はじめての水やり / First Watering | Your words got their first drink. | First watering (warm-up or standalone) with ≥ 5 cards | Bronze | Ch1-T | `area-c1-well` (c1-l1) |
| `watering-100` | じょうろ名人 / Watering Pro | 100 review cards. | Counter `watering_cards_total` ≥ 100 (warm-ups and standalone watering; about 116 at the typical pace) | Silver | Ch1-T | `area-c1-rain-garden` (c1-l2) |
| `first-mastered` | はじめてのマスター / First Mastered | A word that took root. | ≥ 1 `vocab_mastery` row with `ever_mastered_at` set (box 5; earliest about day 19) | Silver | Ch1-T | `area-c1-library` (c1-l1) |
| `mastered-10` | 言葉の花壇 / Word Flowerbed | Ten words in full bloom. | ≥ 10 items ever mastered | Silver | Ch1-T | `bonus-c1-d` (c1-l6) |
| `mastered-50` | 言葉の森 / Word Forest | A forest of words. | ≥ 50 items ever mastered | Gold | Ch2 | `bonus-c2-c` (Ch2 opened) |

### Game-specific

| id | 日本語 / English | Description | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `all-four` | 四つの道 / All Four Paths | You tried every kind of practice. | ≥ 1 finished round of each of `say-it`, `leaf-match`, `session-choices`, `sentence-garden` (guaranteed by `c1-l8`) | Bronze | Ch1-G | `area-c1-crossroads` (c1-l1) |
| `perfect-pairs` | ぴったりペア / Perfect Pairs | Not a single wrong flip. | A `leaf-match` result with no `mismatch` mistakes. Counted mismatches follow `games.md` §4.5: first-sight guesses in hidden mode are free | Bronze | Ch1-T | `area-c1-flower-maze` (c1-l1) |
| `right-words` | ぴったりの一言 / The Right Words | You chose kind, helpful replies. | Counter `sessionchoices_first_try` ≥ 15 (turns whose first pick was best, no H3; about 25 turns in Ch1) | Silver | Ch1-T | `visit-c1-cafe`: the café owner asks for advice (c1-l4) |
| `mistake-finder` | まちがい探し名人 / Mistake Finder | Sharp eyes for grammar. | Counter `fixmistake_first_try` ≥ 5 (`sentence-garden` fix-mode items correct on check 1, no H3) | Silver | Ch1-T | `area-c1-workshop` (c1-l5) |

### Hidden fun (silhouette plus a soft hint until earned)

| id | 日本語 / English | Hint shown while hidden | Trigger | Medal | Ch | Reward (available after) |
|---|---|---|---|---|---|---|
| `name-giver` | 名付け親 / Name Giver | "Names matter…" | `companion_name` saved ≠ `'Sprout'` (onboarding or Profile) | Bronze (hidden) | Ch1-G* | `visit-c1-name`: `{{companion}}` tries out its new name (c1-l1) |
| `night-owl` | 夜ふかしフクロウ / Night Owl | "Who studies under the stars?" | Lesson completed between 22:00 and 03:59 local time | Bronze (hidden) | Ch1 | `visit-c1-owl`: a night-shift islander, and a reminder to sleep well (c1-l2) |
| `never-give-up` | あきらめない / Never Give Up | "Third time's the charm." | Retry (もう一度) a `say-it` round whose stored `best_speech_score` was < 70 and get a speech result ≥ 70 | Bronze (hidden) | Ch1 | `visit-c1-snail`: a slow, cheerful snail islander (c1-l1) |
| `rest-well` | 休むのも大事 / Rest Is Part of It | "Even gardens rest." | First time a rest leaf is auto-used, or a pause protects the streak | Bronze (hidden) | Ch1 | `visit-c1-rest`: `{{companion}}` on why rest matters (c1-l1) |
| `rowan-memory` | 思い出のはじめて / Remember the First Time | "Old memories bloom again…" | After `c1-l8` is completed, replay `c1-l3` (your first client) and finish all its rounds | Bronze (hidden) | Ch1 (post-finale) | `bonus-c1-g`: Aunt Rowan's First Client (c1-l8) |
| `welcome-back` | おかえり / Welcome Back | "Come back any time." | Any activity when `last_activity_at` is ≥ 14 days ago | Bronze (hidden) | any | `visit-c1-welcome`: `{{companion}}` is simply happy to see you (c1-l1) |

\* `name-giver` is reachable at onboarding, but it is still optional. Keeping the default is never "wrong".

### Pacing check

| Ch | Count | Achievements |
|---|---|---|
| Ch1-G | 8 | first-step, first-client, promotion-day, level-3, level-4, goal-week, first-words, all-four |
| Ch1-T | 12 | first-watering, level-5, streak-3, clean-round, perfect-lesson, clear-voice, watering-100, first-mastered, mastered-10, perfect-pairs, right-words, mistake-finder |
| Ch1-S | 4 | full-bloom-c1, perfect-echo, steady-voice, perfect-session-day |
| Ch2+ | 4 | level-10, streak-8, mastered-50, rank-certified |
| Hidden, any time | 6 | name-giver, night-owl, never-give-up, rest-well, rowan-memory, welcome-back |

- That is 34 in total. 24 non-hidden ones can be earned in Ch1, and all 6 hidden ones can be earned in Ch1 too.
- The first session alone usually gives first-step and first-words.
- `level-3` arrives around `c1-l3`.

### Reward inventory (34 unique; for the story planner)

Every reward above has an `available after` lesson in its row. `storyline.md` defines the content for every id.

| Type | Rewards |
|---|---|
| Bonus episodes, Ch1 (7) | `bonus-c1-a` first-client; `bonus-c1-b` level-4; `bonus-c1-c` streak-3; `bonus-c1-d` mastered-10; `bonus-c1-e` perfect-session-day; `bonus-c1-f` full-bloom-c1; `bonus-c1-g` rowan-memory (hidden) |
| Finale (not an achievement reward) | `bonus-c1`, granted by finishing `c1-l8` |
| Bonus episodes, later (4) | `bonus-c2-a` streak-8; `bonus-c2-b` level-10; `bonus-c2-c` mastered-50; `bonus-c6-a` rank-certified |
| Client visits (12) | `visit-c1-farewell`, `-elder`, `-rabbit`, `-songbird`, `-radio`, `-gardener`, `-cafe`, `-name`, `-owl`, `-snail`, `-rest`, `-welcome` |
| Seedling Isle areas (11) | `area-c1-greenhouse-path`, `-orchard`, `-windmill`, `-echo-cove`, `-stepping-stones`, `-well`, `-rain-garden`, `-library`, `-crossroads`, `-flower-maze`, `-workshop` |

### Feasibility notes (Ch1 targets that depend on the curriculum)

| Achievement | Ch1 content it needs |
|---|---|
| `first-words` | `c1-l1` contains a `say-it` round (confirmed in `lessons.md`) |
| `perfect-echo` (Ch1-S) | 5 `say-it` rounds in Ch1, so 3 rounds at ≥ 90 may need replays |
| `right-words` (Ch1-T) | 5 `session-choices` rounds of about 5 turns each, about 25 turns (15 must have the best first pick) |
| `mistake-finder` (Ch1-T) | `c1-l7` + `c1-l8` together contain at least 7 fix-mode items (5 must be right on check 1) |
| `mastered-10` | `c1-l1` to `c1-l3` introduce about 30 or more vocab ids (`v-<lemma>`; `lessons.md` lists 14 for l1 and 12 for l3), and the queue caps (8 warm-up, 20 watering) let them be reviewed on schedule |

## Medal board spec

**Where:** a "Medals / メダル" tab on the profile screen, and also reachable from the map's summit icon.
- Phone-first: one column at 375 px, two columns from 768 px, three from 1440 px.

**Layout:**
- **Header:** total earned (e.g. "12 / 34"), the current rank title plus level, and a thin progress bar toward the next level.
- **Category sections**, in this order: Lessons & chapter → Levels & ranks → Streaks → Speaking → Perfect sessions → Vocab → Games → Hidden.
  - Each section header shows "earned / total" for that category.
- **Medal tile:**
  - a round medal (bronze, silver or gold rim with a leaf emblem);
  - the Japanese name, with the English name in small text beneath;
  - a one-line description.
- **Locked, non-hidden tile:**
  - a soft grey silhouette of the medal;
  - the name and description are visible, so she knows the goal;
  - if the trigger is countable, a **progress bar** with the numbers (e.g. "Right Words 11 / 15", "Three Good Weeks 2 / 3", "Word Flowerbed 6 / 10").
  - The bars use `progress`, `vocab_mastery`, `profiles` and counters.
- **Hidden, locked tile:** a "?" silhouette and the hint text only. There is no progress bar.
- **Ordering inside a category:** earned medals first, by unlock date. Then the locked medal with the most progress. Then the remaining locked medals by tier, bronze → gold.
- **Sealed-letter badge:** an earned medal whose reward is waiting on its rung shows a small envelope with "opens after Lesson N".

**Tapping a tile** opens a bottom sheet (focus-trapped, closes with Esc / swipe down / ✕):
- the large medal, both names, the description and the exact condition in plain words;
- earned medals also show the unlock date;
- the **Reward** row:
  - unopened: an "Open story" button that plays the bonus episode, plays the visit scene, or pans the map to the new area;
  - already opened: "Replay";
  - locked: "Reward: a story episode", "a visitor" or "a new place". The reward stays secret, which keeps a little surprise.

**Unlock celebration:**
- **When:** after the activity's results screen, never mid-question. If several achievements unlock at once, they queue, one card each, with "Next" between them.
- **Card:** the medal pops in with a gentle scale and a leaf burst, `{{companion}}` cheers with one line, and there are two buttons: "Open story now" and "Later".
  - "Later" keeps the reward on the board with a dot.
  - The card plays once per achievement, then sets `achievements_unlocked.seen_at`.
- **Sound:** one short chime. It respects the device's mute state and an in-app sound toggle.
- **`prefers-reduced-motion: reduce`** (or the in-app override):
  - no scale, no burst, no confetti, no parallax;
  - the card fades in over ≤ 150 ms, or appears instantly;
  - the medal is shown static;
  - the meaning is carried by text, so it doesn't rely on motion.
- **Accessibility:**
  - Tiles are buttons with a label, e.g. "Clear Voice, silver, earned 3 December".
  - Locked tiles are announced as "locked, 14 of 20".
  - Unlocks are announced through a polite `aria-live` region.
  - Medal tier is never conveyed by colour alone: the rim pattern and a text label also mark it.
  - Tap targets are at least 44 px.
- **Tone:** there is never a "missed" or "expired" state, and nothing can be lost.
