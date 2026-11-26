-- PERFEXO Technology 2.0 — quiz attempts and daily challenge claims

-- Challenge answer is server-only: never granted to anon/authenticated selects.
alter table public.challenges add column if not exists options jsonb;
alter table public.challenges add column if not exists correct_answer text;
revoke all on table public.challenges from anon, authenticated;
grant select (id, slug, title, prompt, category, available_on, xp_reward, coins_reward, is_active, options)
  on public.challenges to authenticated;

create table public.challenge_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  attempt_date date not null default ((now() at time zone 'UTC')::date),
  correct boolean not null,
  xp_awarded integer not null default 0,
  coins_awarded integer not null default 0,
  unique (user_id, challenge_id, attempt_date)
);
create index challenge_attempts_user_recent on public.challenge_attempts (user_id, attempt_date desc);

alter table public.challenge_attempts enable row level security;
create policy "challenge_attempts_select_own" on public.challenge_attempts
  for select to authenticated using (user_id = auth.uid());
revoke all on table public.challenge_attempts from anon, authenticated;
grant select on public.challenge_attempts to authenticated;

-- Atomic quiz completion: attempt + counter + XP in one server-side call.
create or replace function public.complete_quiz_attempt(
  p_user uuid,
  p_quiz uuid,
  p_score integer,
  p_total integer,
  p_xp integer
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_attempt uuid;
begin
  if p_score < 0 or p_total <= 0 or p_score > p_total or p_xp < 0 then
    raise exception 'invalid attempt values';
  end if;

  insert into public.quiz_attempts (user_id, quiz_id, score, total, xp_awarded)
  values (p_user, p_quiz, p_score, p_total, p_xp)
  returning id into v_attempt;

  update public.profiles
  set quizzes_completed = quizzes_completed + 1
  where id = p_user;

  if p_xp > 0 then
    perform public.award_xp(p_user, p_xp, 'quiz', p_quiz::text || v_attempt::text);
  end if;

  return jsonb_build_object('attemptId', v_attempt, 'xpAwarded', p_xp);
end;
$$;

revoke all on function public.complete_quiz_attempt(uuid, uuid, integer, integer, integer) from anon, authenticated;
grant execute on function public.complete_quiz_attempt(uuid, uuid, integer, integer, integer) to service_role;

-- One challenge answer per challenge per UTC day; XP is server-computed.
create or replace function public.complete_challenge(
  p_user uuid,
  p_challenge uuid,
  p_correct boolean
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'UTC')::date;
  v_xp integer;
  v_coins integer;
begin
  insert into public.challenge_attempts (user_id, challenge_id, attempt_date, correct)
  values (p_user, p_challenge, v_today, coalesce(p_correct, false))
  on conflict (user_id, challenge_id, attempt_date) do nothing;

  if not found then
    return jsonb_build_object('alreadyClaimed', true);
  end if;

  if coalesce(p_correct, false) then
    select xp_reward, coins_reward into v_xp, v_coins
    from public.challenges where id = p_challenge;
  else
    v_xp := 2; -- participation only, once per day
    v_coins := 0;
  end if;

  update public.challenge_attempts
  set xp_awarded = v_xp, coins_awarded = v_coins
  where user_id = p_user and challenge_id = p_challenge and attempt_date = v_today;

  update public.profiles
  set coins = coins + v_coins
  where id = p_user;

  perform public.award_xp(
    p_user,
    greatest(v_xp, 1),
    'challenge',
    p_challenge::text || v_today::text
  );

  return jsonb_build_object(
    'alreadyClaimed', false,
    'correct', coalesce(p_correct, false),
    'xpAwarded', v_xp,
    'coinsAwarded', v_coins
  );
end;
$$;

revoke all on function public.complete_challenge(uuid, uuid, boolean) from anon, authenticated;
grant execute on function public.complete_challenge(uuid, uuid, boolean) to service_role;
