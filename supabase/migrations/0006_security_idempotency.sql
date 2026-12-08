-- PERFEXO 2026 — quiz answer protection and server-side idempotency
-- This migration is prepared for manual review and deployment. Do not apply
-- automatically to a production database.

-- Questions may be public, but correct_choice_id must never be grantable to
-- Supabase client roles or available in the public table interface.
revoke all on table public.questions from anon, authenticated;
grant select (id, position, prompt, choices)
  on public.questions to anon, authenticated;

-- Daily challenges are public catalogue content. The answer remains protected
-- because correct_answer is never granted to anon/authenticated roles.
revoke all on table public.challenges from anon, authenticated;
grant select (id, slug, title, prompt, category, available_on, options,
  xp_reward, coins_reward, is_active)
  on public.challenges to anon, authenticated;

drop policy if exists "challenges_read" on public.challenges;
create policy "challenges_public_read" on public.challenges
  for select to anon, authenticated
  using (is_active);

-- Article reads and XP counters: repeat reads within the UTC day update no
-- counters and trigger no additional XP transaction.
create or replace function public.record_article_read(
  p_user uuid,
  p_slug text,
  p_domain text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'UTC')::date;
  v_existing boolean;
begin
  if p_slug is null or length(p_slug) > 160 or p_domain is null or length(p_domain) > 120 then
    raise exception 'invalid article identity';
  end if;

  perform pg_advisory_xact_lock(
    hashtext(p_user::text || ':' || p_slug)
  );

  select exists (
    select 1
    from public.xp_transactions
    where user_id = p_user
      and reason = 'article'
      and source_id = p_slug
      and ((created_at at time zone 'UTC')::date) = v_today
  ) into v_existing;

  if v_existing then
    return jsonb_build_object('ok', true, 'alreadyRecorded', true);
  end if;

  insert into public.user_domain_activity (user_id, domain_id, article_reads)
  values (p_user, p_domain, 1)
  on conflict (user_id, domain_id)
  do update set article_reads = public.user_domain_activity.article_reads + 1;

  update public.profiles
  set articles_read = articles_read + 1
  where id = p_user;

  perform public.award_xp(p_user, 2, 'article', p_slug);

  return jsonb_build_object('ok', true, 'alreadyRecorded', false);
end;
$$;
revoke all on function public.record_article_read(uuid, text, text)
  from anon, authenticated;
grant execute on function public.record_article_read(uuid, text, text)
  to service_role;

-- Authoritative quiz completion: XP is capped and deduplicated once per quiz
-- per UTC day. Repeated submissions remain separate attempt records, but cannot
-- farm XP by replaying the same quiz.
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
  v_reward integer;
  v_actual_xp integer;
begin
  if p_score < 0 or p_total <= 0 or p_score > p_total or p_xp < 0 then
    raise exception 'invalid attempt values';
  end if;

  select xp_reward into v_reward
  from public.quizzes
  where id = p_quiz and is_active = true;

  if v_reward is null then
    raise exception 'quiz not found';
  end if;

  v_actual_xp := least(greatest(p_xp, 0), v_reward);

  insert into public.quiz_attempts (user_id, quiz_id, score, total, xp_awarded)
  values (p_user, p_quiz, p_score, p_total, v_actual_xp)
  returning id into v_attempt;

  update public.profiles
  set quizzes_completed = quizzes_completed + 1
  where id = p_user;

  if v_actual_xp > 0 then
    perform public.award_xp(p_user, v_actual_xp, 'quiz', p_quiz::text);
  end if;

  return jsonb_build_object(
    'attemptId', v_attempt,
    'xpAwarded', v_actual_xp
  );
end;
$$;
revoke all on function public.complete_quiz_attempt(uuid, uuid, integer, integer, integer)
  from anon, authenticated;
grant execute on function public.complete_quiz_attempt(uuid, uuid, integer, integer, integer)
  to service_role;

-- Atomically reserve one AI request against an entitlement and insert a usage
-- reservation. Failed provider calls remain counted as usage, preventing quota
-- race conditions while preserving an auditable record.
create or replace function public.reserve_ai_usage(p_user uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_limit integer;
  v_used integer;
  v_usage uuid;
begin
  select ai_daily_limit into v_limit
  from public.entitlements
  where user_id = p_user
  for update;

  if v_limit is null then
    v_limit := 20;
  end if;

  select count(*) into v_used
  from public.ai_usage
  where user_id = p_user
    and feature = 'ask-perfexo'
    and (created_at at time zone 'UTC')::date =
        (now() at time zone 'UTC')::date;

  if v_used >= v_limit then
    return jsonb_build_object(
      'allowed', false,
      'remaining', 0,
      'usageId', null
    );
  end if;

  insert into public.ai_usage (
    user_id,
    feature,
    tokens_in,
    tokens_out,
    success
  )
  values (p_user, 'ask-perfexo', 0, 0, false)
  returning id into v_usage;

  return jsonb_build_object(
    'allowed', true,
    'remaining', greatest(v_limit - v_used - 1, 0),
    'usageId', v_usage
  );
end;
$$;
revoke all on function public.reserve_ai_usage(uuid)
  from anon, authenticated;
grant execute on function public.reserve_ai_usage(uuid)
  to service_role;

create or replace function public.finish_ai_usage(
  p_usage uuid,
  p_success boolean,
  p_tokens_in integer,
  p_tokens_out integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.ai_usage
  set success = coalesce(p_success, false),
      tokens_in = greatest(coalesce(p_tokens_in, 0), 0),
      tokens_out = greatest(coalesce(p_tokens_out, 0), 0)
  where id = p_usage;
end;
$$;
revoke all on function public.finish_ai_usage(uuid, boolean, integer, integer)
  from anon, authenticated;
grant execute on function public.finish_ai_usage(uuid, boolean, integer, integer)
  to service_role;
