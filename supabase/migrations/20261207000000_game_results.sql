-- Append-only log of every finished round. XP, level and medals are derived from it on the client,
-- so a new device rebuilds them after sign-in. id is made on the device, so retries dedupe.
create table public.game_results (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  round_index smallint not null check (round_index >= 0),
  game_id text not null check (game_id in ('say-it','leaf-match','sentence-garden','session-choices')),
  score smallint not null check (score between 0 and 100),
  leaves smallint not null check (leaves between 0 and 3),
  duration_ms int not null check (duration_ms >= 0),
  mistakes jsonb not null default '[]',
  meta jsonb,
  played_at timestamptz not null
);
create index game_results_user_time on public.game_results (user_id, played_at);

alter table public.game_results enable row level security;
create policy game_results_select on public.game_results for select to authenticated
  using ((select auth.uid()) = user_id);
create policy game_results_insert on public.game_results for insert to authenticated
  with check ((select auth.uid()) = user_id);
