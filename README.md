# Career Bloom

A cozy, game-like English-learning PWA. You run a tiny consulting office on a garden island, help animal clients with their career worries in English, and watch your garden bloom.

**Live:** https://career-bloom.career-bloom.workers.dev

> Screenshot / GIF: to be added (needs a real-device capture).

## What is in it
- One story across 6 islands and 48 lessons, from trainee to Certified Career Consultant, with 486 words to learn. Each island ends with a Session Day and a promotion.
- Lessons follow the real steps of career consulting: building trust, self-understanding, understanding work, trying things out, deciding, acting and adapting.
- 4 mini-games: **Grow It by Saying It** (speaking, plant grows with your accuracy), **Leaf Match** (vocabulary), **Session Choices** (pick the best consultant reply), **Sentence Garden** (order, fill the gap, fix the mistake).
- Japanese UI with English content. A renamable companion, town and office.
- XP, levels and ranks, a weekly study-day goal with rest leaves, and a medal board (33 medals, hidden ones included) with an unlock celebration.
- **Watering**: spaced-repetition review of learned words (Leitner boxes), with meaning, fill-the-gap and say-it cards and a short warm-up before lessons.
- Lessons left halfway go on at the first unfinished part. Bonus story episodes open along the way.
- Offline-first progress, XP and medals that sync across devices (Supabase magic-link login).
- Game sounds, plus optional music and nature sounds for each island (off until switched on in the profile). They get quieter while English is spoken and stop while the microphone listens. Credits: `src/assets/sound/CREDITS.md`.
- Speaking uses the browser's Web Speech API. Every speaking task also works by typing or self-rating.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev                  # http://localhost:5173
npm test                     # Vitest
npm run build
```
Dev only: add `?preview` to a URL to skip login while building screens.

## Privacy
The app stores no audio. When you use the microphone, Chrome's speech recognition may send the audio to Google's servers to turn it into text. Only the recognised text of missed phrases is saved with your progress.

## Tech
Vite · React · TypeScript (strict) · Zustand + IndexedDB · Supabase (Postgres with row-level security) · Web Speech API · vite-plugin-pwa · Vitest · Cloudflare Workers (static assets)

## Status
All six chapters are written and playable in this repo. The live site still has an earlier version. The Japanese in the new chapters has not been read by a native speaker yet.

Original characters and art only. Music and some nature sounds are by others, under open licences (see the credits).
