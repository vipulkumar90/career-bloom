# Progression

> Status: P3 draft (2026-12-05). Follows the locked Spine in `storyline.md`: 7 ranks, chapter finales
> promote, lessons `c1-l1` to `c1-l8`. Mini-game ids: `say-it`, `leaf-match`, `session-choices`, `sentence-garden`.
> Design rule: **gentle and never punishing.** XP is never lost. Leaves never drop. Streaks pause instead of breaking loudly.

## 0. Terms used everywhere

| Term | Exact meaning |
|---|---|
| **Round** | One play of one mini-game inside a lesson, for example the `leaf-match` round of `c1-l2`. |
| **Lesson** | A story intro, then rounds, then a story outro. A lesson's rounds are **the games listed for it in `lessons.md`**: `c1-l1` 2, `l2` 2, `l3` 3, `l4` 2, `l5` 2, `l6` 3, `l7` 3, and the finale `c1-l8` 4 (leaf-match → say-it → session-choices → sentence-garden). That is 17 regular rounds plus 4 finale rounds = 21 rounds in Ch1. |
| **Leaves** | The 1 to 3 rating of a round. **Owned by `games.md` §2.4**: 3 at score ≥ 90, 2 at ≥ 70, else 1. Progression only reads `score` and `leaves` from the `GameResultEvent` (`games.md` §2.5). |
| **Watering** | A review session over the vocab queue (section 5). |
| **Activity** | Finishing a lesson, a round, or a watering of at least 5 cards. |
| **Study day** | A local calendar day, **Asia/Tokyo**, that runs **04:00 to 03:59**. Late-night study counts toward the previous day. A study day needs at least 1 activity. |
| **Week** | Monday 04:00 JST to the next Monday 03:59 JST. |
| **Vocab id** | `v-<lemma>`, global across chapters (e.g. `v-listen`). Mastery accumulates wherever the word appears. Game item ids are `<lessonId>-<say\|leaf\|ses\|sg>-<nn>` (decisions.md cross-file pass). |

## 1. XP sources

Achievements give **no XP**. Their rewards are story unlocks only (see `achievements.md`).

| Source | XP | Rule |
|---|---|---|
| Round finished | **20** | Every round, every game. |
| Accuracy bonus | **+5** at 2 leaves, **+10** at 3 leaves | Leaves come from `games.md` §2.4. |
| First-try bonus | **+10** | The round's **first-ever attempt** (first event for that `lessonId` + `gameId`) has **`mistakes.length === 0`**. Under the `games.md` item model every item then counted as right (say-it item ≥ 70, no counted mismatch, best first pick, sentence correct on check 1, no H3 reveal). |
| Lesson complete (regular) | **+50** | First completion of `cN-l1` to `cN-l7`. |
| Lesson complete (finale / Session Day) | **+100** | First completion of the chapter's last lesson (`c1-l8`). |
| Daily first activity | **+15** | The first activity of each study day. |
| Watering (review) | **+3** per correct card, **+1** per missed card | Effort still earns XP. Capped at **40 XP per study day** from review. |
| Replay of a finished lesson | Round XP **x0.5**, rounded up to a multiple of 5 | No lesson-complete bonus and no first-try bonus. Best leaves still update. |

**XP per round (first play):** 20 base + 0/5/10 for 1/2/3 leaves + 10 for a mistake-free first attempt, so **20 to 40 XP**. A mistake-free round is usually 3 leaves, but hints can lower `score` without logging a mistake (e.g. H2 in `session-choices`), so 30 or 35 is possible. Every game type uses the same numbers, so no game is "worth more".

### 1a. Leaves and scoring: see `games.md`

Leaf thresholds, per-game scores, say-it matching, attempts and fallbacks (typed / self-rated) are **owned by `games.md`** (§2.4, §3.5–3.6, §3.12, §4.5, §5.5, §6.5). Progression never re-scores. It consumes `score`, `leaves`, `mistakes[]` and optional `meta` from each `GameResultEvent`.

## 2. Level curve

**XP needed to go from level N to N+1:** `step(N) = min(150·N − 50, 700)`

- **Cumulative XP to reach level L:**
  - For L ≤ 6: `(L − 1)(75L − 50)`.
  - For L ≥ 6: `2000 + 700(L − 6)`.
- Why this shape: early levels come fast (quick wins in Chapter 1). From level 6 on, every level costs the same 700 XP, which is about 2 to 3 weeks of normal play. That keeps a steady "one more rung" rhythm and avoids an exponential wall.

| Level | XP to next | Cumulative XP to reach | | Level | XP to next | Cumulative XP to reach |
|---|---|---|---|---|---|---|
| 1 | 100 | 0 | | 16 | 700 | 9 000 |
| 2 | 250 | 100 | | 17 | 700 | 9 700 |
| 3 | 400 | 350 | | 18 | 700 | 10 400 |
| 4 | 550 | 750 | | 19 | 700 | 11 100 |
| 5 | 700 | 1 300 | | 20 | 700 | 11 800 |
| 6 | 700 | 2 000 | | 21 | 700 | 12 500 |
| 7 | 700 | 2 700 | | 22 | 700 | 13 200 |
| 8 | 700 | 3 400 | | 23 | 700 | 13 900 |
| 9 | 700 | 4 100 | | 24 | 700 | 14 600 |
| 10 | 700 | 4 800 | | 25 | 700 | 15 300 |
| 11 | 700 | 5 500 | | 26 | 700 | 16 000 |
| 12 | 700 | 6 200 | | 27 | 700 | 16 700 |
| 13 | 700 | 6 900 | | 28 | 700 | 17 400 |
| 14 | 700 | 7 600 | | 29 | 700 | 18 100 |
| 15 | 700 | 8 300 | | 30 | (cap) | 18 800 |

The closed form was checked against the summed steps for every level from 1 to 30 with a script.

### 2a. Arithmetic check: Chapter 1 ≈ levels 1 to 5

**Assumed pace:** 3 sessions a week (for example Mon / Wed / Sat). Chapter 1 takes about **12 sessions over about 4 weeks**: 8 lesson sessions and 4 standalone waterings. Each session falls on its own study day, so each earns the +15 daily bonus.

Rounds per lesson come from `lessons.md` (section 0): regular lessons have 17 rounds in total, and the finale has 4.

**Typical learner:**
- Averages 2 leaves per round (25 XP).
- Earns the first-try bonus on 1 round per lesson.
- From `c1-l2` on, does a warm-up watering of about 8 cards (80% correct) at the start of each lesson session.
- Does 4 standalone waterings of about 15 cards (80% correct).

| Piece | Arithmetic | XP |
|---|---|---|
| Regular lessons `c1-l1`…`c1-l7` | 7x50 + 17x25 + 7x10 + 7x15 daily = 350 + 425 + 70 + 105 | **950** |
| Finale `c1-l8` | 100 + 4x25 + 10 + 15 daily | **225** |
| Warm-up watering (x7) | 8 cards x (0.8x3 + 0.2x1) = 20.8, about 20 | **140** |
| Standalone watering (x4) | 15 x 2.6 = 39, + 15 daily | 54 each = **216** |
| **Total** | | **1 531 → level 5** (1 300 ≤ 1 531 < 2 000) |

**Typical climb, session by session:**

| After | Cumulative XP | Level |
|---|---|---|
| `c1-l1` (2 rounds) | 125 | 2 |
| `c1-l2` (2) + warm-up | 270 | 2 |
| `c1-l3` (3) + warm-up + 1 watering | 494 | 3 |
| `c1-l4` (2) + warm-up | 639 | 3 |
| `c1-l5` (2) + warm-up + 1 watering | 838 | 4 |
| `c1-l6` (3) + warm-up + 1 watering | 1 062 | 4 |
| `c1-l7` (3) + warm-up + 1 watering | 1 286 | 4 (14 XP short of 5) |
| `c1-l8` finale (4) + warm-up | 1 531 | **5**, reached on Session Day (33% toward level 6) |

She gains roughly one level every 2 lessons, and level 5 typically arrives together with the promotion. No tuning was needed: the curve from the first draft still fits.

**Bounds (first plays only, replays excluded):**

| Case | Arithmetic | XP | Level at the end of Ch1 |
|---|---|---|---|
| Minimum: 1 leaf everywhere, no first-try, no watering, no daily bonus | 7x50 + 17x20 + 100 + 4x20 | **870** | 4 (≥ 750) |
| Minimum with a daily bonus each lesson | 870 + 8x15 | **990** | 4 |
| Typical with no watering | 950 + 225 | **1 175** | 4 (adding just the 7 warm-ups, 1 175 + 140 = 1 315, reaches 5) |
| Maximum: 40 XP every round, warm-ups capped at 24, 4 waterings at the 40 cap | 7x50 + 17x40 + 100 + 4x40 + 8x15 + 7x24 + 4x(40+15) | **1 798** | 5 (under 2 000) |

**Guarantees used by `achievements.md`:**
- Every learner reaches **level 4** in Chapter 1 (870 ≥ 750).
- Level 5 is **typical** in Chapter 1.
- Level 6 needs Chapter 2. Only replays and extra watering can pull it earlier.

**Later chapters (projection, same rules, no multiplier):** each chapter adds about 1 531 XP, assuming a similar round count.

| End of chapter | Cumulative XP | Level |
|---|---|---|
| Ch2 | about 3 060 | 7 |
| Ch3 | about 4 590 | 9 |
| Ch4 | about 6 120 | 11 |
| Ch5 | about 7 660 | 14 |
| Ch6 | about 9 190 | 16 |

- Levels 17 to 30 are the post-course long tail: replays and lifelong watering.
- No achievement asks for more than level 10 (4 800 XP, about the start of Ch4).
- If the curriculum gives later lessons more rounds, the projection rises on its own, because XP is earned per round.

## 3. Levels vs ranks, and map gating

- **Ranks** (Trainee → ... → Certified Career Consultant) change **only** at a chapter finale's promotion ceremony.
  - Finishing `c1-l8` sets the rank to Assistant Consultant. Finishing the Ch2 finale sets it to Junior Consultant, and so on.
  - Ranks have **no level requirement**, so a slower learner is never blocked from the story.
- **Levels** are the fine-grained rungs *within* a rank. They show on the profile as "Trainee · Lv 4".
  - A level-up gives a short `{{companion}}` cheer line and progress-bar fill.
  - Levels unlock nothing by themselves. Only the level achievements do (`level-3`, `level-4`, `level-5`, `level-10`).
- **Gating rules:**
  1. `c1-l1` is open from the start.
  2. `cN-l(k+1)` unlocks when `cN-lk` is completed, with any number of leaves.
  3. A chapter's finale (`c1-l8`) unlocks when **every** other lesson of that chapter (`c1-l1` to `c1-l7`) is complete.
  4. Finishing the finale does all of these:
     - plays the promotion ceremony;
     - sets the new rank;
     - upgrades the office;
     - grants the finale bonus episode `bonus-c1`;
     - opens the next island's first lesson (`c2-l1`, Riverbend).
  5. Finished lessons stay replayable forever.
  6. Watering is open from the first time an item enters the queue, which happens during `c1-l1`.
  7. **Reward rung rule:** every story reward has an `available_after` lesson.
     - If an achievement unlocks before that lesson is done, the reward waits as a sealed letter on the medal board and opens when the lesson is done. Example: the shy rabbit's visit waits for `c1-l3`.
     - This means nothing appears before its rung (Spine rule).

## 4. Weekly-goal streak (gentle)

- **Weekly goal:** the number of study days in a week. She picks 1 to 5 in Profile. The default is **3**, which matches her pace.
- **Streak:** the count of consecutive weeks where the goal was met. It is checked when a week closes (Monday 04:00 JST).
- **Rest leaves (おやすみの葉, streak freezes):**
  - She starts with 1.
  - She earns +1 for every 2 goal weeks in a row. She can hold at most 2.
  - When a week misses its goal, one rest leaf is used **automatically**. The streak keeps its count but does not grow that week.
  - Copy: "{{companion}} watered your garden while you rested."
- **Pause:**
  - She can pause from Profile for 1 to 14 days, for exams, travel or illness. Paused weeks neither count nor break the streak.
  - The limit is 30 paused days per calendar year.
  - No rest leaves are used during a pause.
- **If the streak ends anyway:**
  - The count quietly resets to 0, but the **best streak** is kept and shown.
  - There is no red text, no "you lost X", and no wilted plants.
  - On her return she gets a warm welcome (see the hidden achievement `welcome-back`).
- **Notifications:** off by default. If she turns them on, she gets at most one gentle Sunday-evening note when the goal isn't met yet. They are never daily and never guilt-based.
- Changing the goal takes effect the following week, so it can't break the current week.

## 5. Vocab mastery (Leitner, 5 boxes)

| Box | Next review after | Meaning |
|---|---|---|
| 1 | 1 day | New / shaky |
| 2 | 2 days | Learning |
| 3 | 4 days | Getting there |
| 4 | 8 days | Strong |
| 5 | 16 days | **Mastered** (maintenance) |

- **Unit:** one card per vocab id `v-<lemma>`, global. A word met again in a later chapter keeps its box.
- **Entry:** a vocab id enters box 1 (due tomorrow) the first time a lesson round containing it finishes. The words in each round come from the content items' `vocabIds` (lessons.md / games content).
  - Ch1 introduces about 10 to 15 words per lesson (from `lessons.md`).
- **Right or wrong in a round:** a word is **missed** if it appears in any `mistakes[].vocabIds` of the round's `GameResultEvent`. Every other word in the round counts as correct.
- **Review results:**
  - A correct answer moves the item up one box (box 5 stays in box 5) and sets `due_at = now + interval`.
  - A miss moves it **down one box**, never back to box 1 (gentle), with a minimum of box 1. It is due again the next day.
- **Lesson rounds count as reviews too:** if an item is **due** and appears in a lesson round, its right/wrong result (above) counts as its review. This happens at most once per item per study day.
- **Queue:**
  - Ordered by most overdue first, then lowest box.
  - Warm-up watering at the start of a lesson session: **at most 8 cards** (max 24 XP), and skippable.
  - Standalone watering: **at most 20 cards**.
  - Overdue items are never shown as a scary count. The home tile just says "N leaves are thirsty" and caps the display at 20+.
- **Card formats:**
  - `leaf-match` style: English ↔ Japanese.
  - `sentence-garden` fill-gap with the item in a lesson sentence.
  - Optional `say-it` for phrases.
- **Mastered:** an item counts as mastered the first time it **reaches box 5**.
  - Achievements count **ever-mastered** items, so the count never goes down.
  - If a box-5 item is later missed, it drops to box 4 and shows a small "needs a refresh" drop icon, but it stays in the ever-mastered count.
- **Earliest mastery at a Mon / Wed / Sat pace** (every review correct):
  - Words from `c1-l1` (day 0): reviewed on days 2, 5, 9 and 19, reaching **box 5 on day 19**.
  - Words from `c1-l2`: box 5 on day 21.
  - Words from `c1-l3`: box 5 on day 23.
  - The finale lands around day 26. So **10+ mastered items in Chapter 1 is likely** (about 36 items come from `c1-l1` to `c1-l3`), and 50 needs Chapter 2.

## 6. Speaking (`say-it`) and progression

Speaking scoring, matching, attempts, short-target handling and the fallbacks (typed / self-rated) are **owned by `games.md` §3.5–3.6 and §3.12–3.13**. Progression adds only these rules:
- XP is the same for every input mode. A fallback round earns normal XP from its `score` and `leaves`.
- **Speaking achievements and speaking stats count only results with `meta.inputMode === 'speech'`.** Results with `typed`, `self-rated` or `mixed` input, or with `meta` missing, never advance them. The board says so kindly ("speech rounds count here"), never as a penalty.
- `progress.best_speech_score` stores the best `score` of the round from speech results only.

## 7. Data model sketch (Supabase)

Every table has **RLS: `user_id = auth.uid()`** for select, insert and update. The client also keeps an offline queue (IndexedDB) and syncs when online.

Rows are append-only or keyed so that **last-write-wins** never loses XP:
- XP is an **event log**, not a mutable counter.
- Totals and levels are derived from the log, with a cached copy on `profiles` for fast display that is recomputed after sync.

**`profiles`** (1 row per user, PK `user_id` → `auth.users`)

| Field | Type | Notes |
|---|---|---|
| `display_name` | text | Source of `{{player}}` |
| `companion_name` | text, default `'Sprout'` | `{{companion}}` |
| `town_name` | text, default `'Mossbrook'` | `{{town}}` |
| `office_name` | text, default `'Bloom Career Office'` | `{{office}}` |
| `rank` | smallint 0–6 | 0 = Trainee … 6 = Certified Career Consultant. Derived from completed finales, cached |
| `xp_total_cached`, `level_cached` | int | Recomputed from `xp_events` |
| `weekly_goal` | smallint 1–5, default 3 | |
| `weekly_goal_next` | smallint, nullable | Applied at the next week boundary |
| `streak_weeks`, `best_streak_weeks` | int | |
| `rest_leaves` | smallint 0–2, default 1 | Streak freezes |
| `pause_until` | timestamptz, nullable | |
| `paused_days_year` | smallint | Reset each 1 January JST |
| `timezone` | text, default `'Asia/Tokyo'` | |
| `last_activity_at` | timestamptz | Used by `welcome-back` |
| `settings` | jsonb | UI language toggle, notifications, reduced-motion override |
| `created_at`, `updated_at` | timestamptz | |

**`progress`** (one row per user and round; PK `(user_id, lesson_id, round_index)`)

| Field | Type | Notes |
|---|---|---|
| `lesson_id` | text | `c1-l3` |
| `round_index` | smallint | 0-based within the lesson |
| `game_id` | text | `say-it` \| `leaf-match` \| `session-choices` \| `sentence-garden` |
| `best_leaves` | smallint 1–3 | Only ever goes up (merge = max) |
| `best_score` | smallint 0–100 | `GameResultEvent.score`; merge = max |
| `best_speech_score` | smallint 0–100, nullable | `say-it` only, from results with `meta.inputMode === 'speech'`; merge = max |
| `first_try_clean` | bool | First-ever event for this round had `mistakes.length === 0`; set once |
| `plays` | int | merge = max |
| `first_completed_at`, `last_played_at` | timestamptz | |

Lesson completion is derived: every round of the lesson has a row, plus a `lesson_complete` event exists.

**`xp_events`** (append-only; PK `id uuid`, generated on the client so retries de-duplicate)

| Field | Type | Notes |
|---|---|---|
| `source` | text | `round` \| `accuracy` \| `first_try` \| `lesson_complete` \| `finale_complete` \| `daily_first` \| `watering` \| `replay` |
| `ref` | text | Lesson, round or game ref, e.g. `c1-l3#1:say-it` |
| `amount` | smallint | |
| `study_day` | date | JST 04:00 boundary, enforces the daily cap and daily-first rule |
| `created_at` | timestamptz | |

This table is an addition to the four tables in plan.md. It is needed for safe offline sync.

**`vocab_mastery`** (PK `(user_id, item_id)`)

| Field | Type | Notes |
|---|---|---|
| `item_id` | text | Vocab id `v-<lemma>`, global |
| `box` | smallint 1–5 | |
| `due_at` | timestamptz | |
| `ever_mastered_at` | timestamptz, nullable | Set once, when box 5 is first reached |
| `correct_count`, `miss_count` | int | |
| `last_reviewed_at` | timestamptz | Last-write-wins on this field decides merge order |

**`achievements_unlocked`** (PK `(user_id, achievement_id)`)

| Field | Type | Notes |
|---|---|---|
| `achievement_id` | text | Ids from `achievements.md` |
| `unlocked_at` | timestamptz | Insert-if-absent; never deleted |
| `seen_at` | timestamptz, nullable | Null means play the celebration once, then set it |
| `reward_opened_at` | timestamptz, nullable | Null means a sealed letter (reward rung rule) or not yet viewed |

**Counters for achievements** are computed from the tables above. No separate counters are needed except these, which live in `profiles.settings.counters` and are merged with max (accepted in the cross-file pass, because she uses one phone):
- `sayit_speech_rounds_90`: `say-it` results with `meta.inputMode === 'speech'` and `score ≥ 90`.
- `sessionchoices_first_try`: per `session-choices` result, the number of turns in the content minus its `wrong-choice` / `hint-reveal` mistakes.
- `fixmistake_first_try`: per `sentence-garden` result, the number of fix-mode items minus `missed-error` / `hint-reveal` mistakes on fix-mode items.
- `watering_cards_total`: cards answered in warm-up and standalone watering.
