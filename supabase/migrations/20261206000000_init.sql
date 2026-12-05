-- Career Bloom initial schema. Source of truth: progression.md section 7.
-- RLS on every table: a user only touches their own rows.

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  companion_name text not null default 'Sprout',
  town_name text not null default 'Mossbrook',
  office_name text not null default 'Bloom Career Office',
  rank smallint not null default 0 check (rank between 0 and 6),
  xp_total_cached int not null default 0,
  level_cached int not null default 1,
  weekly_goal smallint not null default 3 check (weekly_goal between 1 and 5),
  weekly_goal_next smallint check (weekly_goal_next between 1 and 5),
  streak_weeks int not null default 0,
  best_streak_weeks int not null default 0,
  rest_leaves smallint not null default 1 check (rest_leaves between 0 and 2),
  pause_until timestamptz,
  paused_days_year smallint not null default 0,
  timezone text not null default 'Asia/Tokyo',
  last_activity_at timestamptz,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  round_index smallint not null,
  game_id text not null check (game_id in ('say-it','leaf-match','session-choices','sentence-garden')),
  best_leaves smallint not null check (best_leaves between 1 and 3),
  best_score smallint not null check (best_score between 0 and 100),
  best_speech_score smallint check (best_speech_score between 0 and 100),
  first_try_clean boolean not null default false,
  plays int not null default 1,
  first_completed_at timestamptz not null default now(),
  last_played_at timestamptz not null default now(),
  primary key (user_id, lesson_id, round_index)
);

create table public.xp_events (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  source text not null check (source in
    ('round','accuracy','first_try','lesson_complete','finale_complete','daily_first','watering','replay')),
  ref text not null,
  amount smallint not null,
  study_day date not null,
  created_at timestamptz not null default now()
);
create index xp_events_user_day on public.xp_events (user_id, study_day);

create table public.vocab_mastery (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null,
  box smallint not null default 1 check (box between 1 and 5),
  due_at timestamptz not null default now(),
  ever_mastered_at timestamptz,
  correct_count int not null default 0,
  miss_count int not null default 0,
  last_reviewed_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table public.achievements_unlocked (
  user_id uuid not null references auth.users (id) on delete cascade,
  achievement_id text not null,
  unlocked_at timestamptz not null default now(),
  seen_at timestamptz,
  reward_opened_at timestamptz,
  primary key (user_id, achievement_id)
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.xp_events enable row level security;
alter table public.vocab_mastery enable row level security;
alter table public.achievements_unlocked enable row level security;

-- profiles, progress, vocab_mastery, achievements_unlocked: select / insert / update own rows
create policy profiles_select on public.profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy profiles_insert on public.profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy profiles_update on public.profiles for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy progress_select on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy progress_insert on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy progress_update on public.progress for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy vocab_select on public.vocab_mastery for select to authenticated using ((select auth.uid()) = user_id);
create policy vocab_insert on public.vocab_mastery for insert to authenticated with check ((select auth.uid()) = user_id);
create policy vocab_update on public.vocab_mastery for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy ach_select on public.achievements_unlocked for select to authenticated using ((select auth.uid()) = user_id);
create policy ach_insert on public.achievements_unlocked for insert to authenticated with check ((select auth.uid()) = user_id);
create policy ach_update on public.achievements_unlocked for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- xp_events is append-only: select + insert only, no update or delete policy.
create policy xp_select on public.xp_events for select to authenticated using ((select auth.uid()) = user_id);
create policy xp_insert on public.xp_events for insert to authenticated with check ((select auth.uid()) = user_id);

-- keep updated_at honest
create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();
