# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (strict), installable PWA (`vite-plugin-pwa`), Supabase (magic-link auth, Postgres with RLS), Web Speech API, deployed on Cloudflare Pages. Decided by the project owner in planning (see plan.md).

## Users

One primary learner: a Japanese adult studying to become a 国家資格キャリアコンサルタント (national-qualified career consultant). English level about TOEIC 500 (CEFR A2, near B1). She wants to **speak** English and learn career-consulting concepts in English at the same time. She loves learning new things, especially AI, and loves nature.

Usage scene: her own Android phone (Chrome), in short sessions a few times a week; often on the train with sound off; often at night in dark mode. She also playtests each phase and gives feedback.

The project owner (her partner) builds, reviews content, and writes no personal data into the public repo.

## Product Purpose

A cozy, game-like English course themed on career consulting. She plays a trainee consultant on the Bloom Isles, helps animal and robot clients with career worries in English, and climbs a clear ladder: rank, English level, consulting skill, office size and client difficulty all rise one rung per chapter.

Success: she keeps coming back, speaks English aloud more confidently, and recognises the career theory from her studies (Rogers, Holland, Super, Schein, Krumboltz) in English.

## Positioning

A language course and a career-consulting course in one story. Every English lesson is also a consulting skill, practised in role-play sessions with clients who return later with harder problems. It is built for one learner's real qualification path, not a generic vocabulary app.

## Operating Context

- Lessons are taken in a fixed order along an island journey map; each chapter ends with a "Session Day" finale and a promotion ceremony.
- Four mini-games: `say-it` (speaking), `leaf-match` (vocab), `session-choices` (pick the best consultant reply), `sentence-garden` (sentence building).
- Progress syncs across devices through her account and also works offline.
- Content source of truth: storyline.md, lessons.md, progression.md, achievements.md, games.md.

## Capabilities and Constraints

- UI language is Japanese; lesson content is English. A later toggle allows more English UI.
- Speaking uses the browser Web Speech API only (no paid AI API). Every speaking task has a typed or self-rated fallback, and speaking achievements count only spoken answers.
- **Sound-off use is normal:** every listening item has visible text or captions; speaking rounds can be skipped or answered by typing without guilt.
- No fail states, no timers affecting score, no red or ✗ feedback; mistakes are shown as gentle "try again".
- Rewards are story unlocks only (bonus episodes, client visits, map areas).
- The AI companion, the town and the office are renamable by the learner (defaults: Sprout, Mossbrook, Bloom Career Office). Content uses tokens `{{companion}}`, `{{town}}`, `{{office}}`, `{{player}}`.
- Public repo: the learner's name and any personal data never appear in code or content; her display name comes from her profile.
- Storage keys prefixed `cb-`.
- Privacy note for the app: no audio is stored by the app. Chrome's speech recognition may send audio to Google's servers to convert it to text (to verify on her device in the P7 spike).

## Brand Commitments

- Name: **Career Bloom**.
- Japanese voice: **friendly casual (タメ口)** everywhere, menus included; the companion and the app share one warm, encouraging voice. Never judgemental.
- Tone: cute, modern, smooth, very interactive; nature and gentle technology together.
- All art is original. No characters, mascots or art resembling existing franchises.

## Evidence on Hand

- Written planning content: storyline.md, lessons.md, progression.md, achievements.md, games.md (approved 2026-12-05).
- No photos, testimonials or personal assets. Do not fabricate any.

## Product Principles

1. **The ladder is always visible.** She should always see where she is, what she just earned, and the next rung.
2. **Gentle, never punishing.** Encouragement over scores; streaks forgive; mistakes are part of growing.
3. **Speaking first, but never forced.** Make speaking aloud inviting, with silent-friendly alternatives for trains and late nights.
4. **Real knowledge, accurately.** Career theory and English must be correct and sourced.
5. **Her story, her names.** Personal touches come from her choices (names, pace), never from hardcoded personal data.

## Accessibility & Inclusion

- WCAG 2.2 AA contrast in both light and **dark** themes; dark theme is a first-class, low-glare design (night study).
- **Larger default text** and generous tap targets (at least 48×48 px); respects the OS font-size setting.
- Captions or text for all audio; full use with sound off.
- `prefers-reduced-motion` respected; keyboard and screen-reader accessible; colour is never the only signal (games.md uses glyphs and patterns too).
