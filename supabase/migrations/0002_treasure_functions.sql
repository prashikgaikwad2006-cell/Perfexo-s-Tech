-- PERFEXO Technology 2.0 — Treasure progression functions
-- Both functions are SECURITY DEFINER and callable only by the server
-- (service_role). Clients cannot call them with the anon key.

-- Award XP with a one-per-source-per-day idempotency guard.
create or replace function public.award_xp(
  p_user uuid,
  p_amount integer,
  p_reason text,
  p_source_id text default null
)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_xp integer;
begin
  if p_amount is null or p_amount <= 0 or p_amount > 1000 then
    raise exception 'invalid XP amount';
  end if;

  if p_reason not in ('article', 'quiz', 'challenge', 'game', 'achievement') then
    raise exception 'invalid XP reason';
  end if;

  if not exists (select 1 from public.profiles where id = p_user) then
    raise exception 'profile not found';
  end if;

  insert into public.xp_transactions (user_id, amount, reason, source_id)
  values (p_user, p_amount, p_reason, p_source_id)
  on conflict do nothing;

  if not found then
    select xp into v_xp from public.profiles where id = p_user;
    return v_xp;
  end if;

  update public.profiles
  set xp = xp + p_amount
  where id = p_user
  returning xp into v_xp;

  return v_xp;
end;
$$;

revoke all on function public.award_xp(uuid, integer, text, text) from anon, authenticated;
grant execute on function public.award_xp(uuid, integer, text, text) to service_role;

-- Claim the daily treasure. The primary key (user_id, claim_date) is the
-- authoritative guard against repeat claims; streak is computed server-side.
create or replace function public.claim_daily_reward(p_user uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'UTC')::date;
  v_last date;
  v_streak integer;
  v_bonus integer;
  v_reward_xp integer := 10;
  v_reward_coins integer := 5;
  v_xp integer;
  v_coins integer;
begin
  if not exists (select 1 from public.profiles where id = p_user) then
    raise exception 'profile not found';
  end if;

  select last_active_date, streak_days into v_last, v_streak
  from public.profiles where id = p_user;

  insert into public.daily_claims (user_id, claim_date, reward_xp, reward_coins, streak_bonus)
  values (p_user, v_today, v_reward_xp, v_reward_coins, 0)
  on conflict (user_id, claim_date) do nothing;

  if not found then
    select p.xp, p.coins, p.streak_days into v_xp, v_coins, v_streak
    from public.profiles p where p.id = p_user;

    return jsonb_build_object(
      'alreadyClaimed', true,
      'xp', v_xp,
      'coins', v_coins,
      'streakDays', v_streak,
      'level', public.calculate_level(v_xp),
      'claimedDate', v_today
    );
  end if;

  if v_last is not null and v_last = v_today - 1 then
    v_streak := coalesce(v_streak, 0) + 1;
  else
    v_streak := 1;
  end if;

  v_bonus := least(v_streak, 30);

  update public.daily_claims
  set streak_bonus = v_bonus
  where user_id = p_user and claim_date = v_today;

  update public.profiles
  set xp = xp + v_reward_xp + v_bonus,
      coins = coins + v_reward_coins,
      streak_days = v_streak,
      last_active_date = v_today
  where id = p_user
  returning xp, coins into v_xp, v_coins;

  insert into public.xp_transactions (user_id, amount, reason, source_id)
  values (p_user, v_reward_xp + v_bonus, 'daily', v_today::text)
  on conflict do nothing;

  return jsonb_build_object(
    'alreadyClaimed', false,
    'xp', v_xp,
    'coins', v_coins,
    'streakDays', v_streak,
    'level', public.calculate_level(v_xp),
    'rewardXp', v_reward_xp + v_bonus,
    'rewardCoins', v_reward_coins,
    'claimedDate', v_today
  );
end;
$$;

revoke all on function public.claim_daily_reward(uuid) from anon, authenticated;
grant execute on function public.claim_daily_reward(uuid) to service_role;
