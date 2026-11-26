-- PERFEXO Technology 2.0 — initial database schema
-- Blueprint in docs/DATA_MODEL.md. Apply with the Supabase SQL editor or CLI.
-- All authoritative writes happen through server Route Handlers using the
-- service-role key; RLS protects every table from direct client mutation.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Level curve: level 1 = 0 XP, level 2 = 100 XP, level 3 = 400 XP, ...
create or replace function public.calculate_level(p_xp integer)
returns integer
language sql
immutable
as $$
  select floor(sqrt(greatest(coalesce(p_xp, 0), 0)::numeric / 100.0))::integer + 1;
$$;

grant execute on function public.calculate_level(integer) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique
    check (char_length(username) between 3 and 30 and username ~ '^[A-Za-z0-9_]+$'),
  avatar_url text,
  xp integer not null default 0 check (xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_active_date date,
  articles_read integer not null default 0 check (articles_read >= 0),
  quizzes_completed integer not null default 0 check (quizzes_completed >= 0),
  games_played integer not null default 0 check (games_played >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.xp_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount integer not null check (amount <> 0),
  reason text not null check (reason in ('article', 'quiz', 'challenge', 'daily', 'game', 'achievement')),
  source_id text,
  created_at timestamptz not null default now()
);
-- Idempotency: one reward per reason/source per UTC day.
create unique index xp_transactions_idempotency
  on public.xp_transactions (user_id, reason, coalesce(source_id, ''), ((created_at at time zone 'UTC')::date));
create index xp_transactions_user_recent on public.xp_transactions (user_id, created_at desc);

create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  technology_slug text,
  domain_id text,
  difficulty text not null default 'Foundational'
    check (difficulty in ('Foundational', 'Intermediate', 'Advanced')),
  xp_reward integer not null default 20 check (xp_reward >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create index quizzes_technology on public.quizzes (technology_slug);
create index quizzes_domain on public.quizzes (domain_id);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  position integer not null,
  prompt text not null,
  choices jsonb not null check (jsonb_typeof(choices) = 'array'),
  correct_choice_id text not null,
  explanation text,
  unique (quiz_id, position)
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  score integer not null check (score >= 0),
  total integer not null check (total > 0),
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  completed_at timestamptz not null default now()
);
create index quiz_attempts_user_recent on public.quiz_attempts (user_id, completed_at desc);
create index quiz_attempts_quiz on public.quiz_attempts (quiz_id);

create table public.challenges (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  prompt text not null,
  category text not null,
  available_on date not null unique,
  xp_reward integer not null default 15 check (xp_reward >= 0),
  coins_reward integer not null default 5 check (coins_reward >= 0),
  is_active boolean not null default true
);

create table public.daily_claims (
  user_id uuid not null references public.profiles(id) on delete cascade,
  claim_date date not null default ((now() at time zone 'UTC')::date),
  reward_xp integer not null default 0,
  reward_coins integer not null default 0,
  streak_bonus integer not null default 0,
  claimed_at timestamptz not null default now(),
  primary key (user_id, claim_date)
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,             -- FIRST_EXPLORER, BRAIN_MASTER, ...
  title text not null,
  description text not null,
  rule jsonb not null check (jsonb_typeof(rule) = 'object'),
  xp_reward integer not null default 0,
  icon text,                             -- existing lucide icon name only
  is_active boolean not null default true
);

create table public.user_achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table public.badges (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text not null,
  icon text,
  is_active boolean not null default true
);

create table public.user_badges (
  user_id uuid not null references public.profiles(id) on delete cascade,
  badge_id uuid not null references public.badges(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

create table public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  is_active boolean not null default true,
  daily_xp_cap integer not null default 50 check (daily_xp_cap >= 0)
);

create table public.game_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  score integer not null default 0,
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  created_at timestamptz not null default now()
);
create index game_sessions_user_recent on public.game_sessions (user_id, created_at desc);

create table public.lab_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null check (category in ('android', 'web', 'ai', 'games', 'open-source', 'tools', 'templates', 'source-code')),
  title text not null,
  description text not null,
  screenshot_urls jsonb not null default '[]'::jsonb,
  demo_url text,
  github_url text,
  download_url text,
  price_cents integer not null default 0 check (price_cents >= 0), -- future only
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);
create index lab_projects_category on public.lab_projects (category, is_public);

create table public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  feature text not null,
  tokens_in integer not null default 0,
  tokens_out integer not null default 0,
  success boolean not null default true,
  created_at timestamptz not null default now()
);
create index ai_usage_user_recent on public.ai_usage (user_id, created_at desc);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index notifications_user_unread on public.notifications (user_id, read_at, created_at desc);

create table public.entitlements (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'perfexo_plus')),
  ai_daily_limit integer not null default 20 check (ai_daily_limit >= 0),
  ads_enabled boolean not null default true, -- future only; no ads implemented
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger entitlements_set_updated_at
  before update on public.entitlements
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, 'explorer_' || substr(md5(random()::text), 1, 8))
  on conflict (id) do nothing;

  insert into public.entitlements (user_id) values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Public, privacy-safe profile view
-- ---------------------------------------------------------------------------
create or replace view public.public_profiles as
select
  p.id,
  p.username,
  p.avatar_url,
  p.xp,
  public.calculate_level(p.xp) as level,
  p.streak_days,
  p.created_at
from public.profiles p;

-- ---------------------------------------------------------------------------
-- Privileges: start from no client privileges, then allowlist
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array[
    'profiles', 'xp_transactions', 'quizzes', 'questions', 'quiz_attempts',
    'challenges', 'daily_claims', 'achievements', 'user_achievements',
    'badges', 'user_badges', 'games', 'game_sessions', 'lab_projects',
    'ai_usage', 'notifications', 'entitlements'
  ] loop
    execute format('revoke all on table public.%I from anon, authenticated', t);
  end loop;
end $$;

grant usage on schema public to anon, authenticated;

-- Read-only public catalogues
grant select on public.quizzes, public.questions, public.achievements,
  public.badges, public.games, public.lab_projects to anon, authenticated;
grant select on public.challenges to authenticated;
grant select on public.public_profiles to anon, authenticated;

-- Own data reads only
grant select on public.profiles, public.xp_transactions, public.quiz_attempts,
  public.daily_claims, public.user_achievements, public.user_badges,
  public.game_sessions, public.ai_usage, public.notifications,
  public.entitlements to authenticated;

-- Users may only edit display fields; never XP, coins, streaks, or plan
grant update (username, avatar_url) on public.profiles to authenticated;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.xp_transactions enable row level security;
alter table public.quizzes enable row level security;
alter table public.questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.challenges enable row level security;
alter table public.daily_claims enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;
alter table public.games enable row level security;
alter table public.game_sessions enable row level security;
alter table public.lab_projects enable row level security;
alter table public.ai_usage enable row level security;
alter table public.notifications enable row level security;
alter table public.entitlements enable row level security;

create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "xp_select_own" on public.xp_transactions
  for select to authenticated using (user_id = auth.uid());
create policy "attempts_select_own" on public.quiz_attempts
  for select to authenticated using (user_id = auth.uid());
create policy "claims_select_own" on public.daily_claims
  for select to authenticated using (user_id = auth.uid());
create policy "user_achievements_select_own" on public.user_achievements
  for select to authenticated using (user_id = auth.uid());
create policy "user_badges_select_own" on public.user_badges
  for select to authenticated using (user_id = auth.uid());
create policy "sessions_select_own" on public.game_sessions
  for select to authenticated using (user_id = auth.uid());
create policy "ai_usage_select_own" on public.ai_usage
  for select to authenticated using (user_id = auth.uid());
create policy "notifications_select_own" on public.notifications
  for select to authenticated using (user_id = auth.uid());
create policy "entitlements_select_own" on public.entitlements
  for select to authenticated using (user_id = auth.uid());

create policy "quizzes_public_read" on public.quizzes
  for select to anon, authenticated using (is_active);
create policy "questions_public_read" on public.questions
  for select to anon, authenticated using (exists (
    select 1 from public.quizzes q where q.id = quiz_id and q.is_active
  ));
create policy "achievements_public_read" on public.achievements
  for select to anon, authenticated using (is_active);
create policy "badges_public_read" on public.badges
  for select to anon, authenticated using (is_active);
create policy "games_public_read" on public.games
  for select to anon, authenticated using (is_active);
create policy "lab_public_read" on public.lab_projects
  for select to anon, authenticated using (is_public);
create policy "challenges_read" on public.challenges
  for select to authenticated using (is_active);
