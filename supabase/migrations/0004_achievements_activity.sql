-- PERFEXO Technology 2.0 — activity tracking and achievement seed

create table public.user_domain_activity (
  user_id uuid not null references public.profiles(id) on delete cascade,
  domain_id text not null,
  article_reads integer not null default 0 check (article_reads >= 0),
  quiz_completions integer not null default 0 check (quiz_completions >= 0),
  primary key (user_id, domain_id)
);
alter table public.user_domain_activity enable row level security;
create policy "domain_activity_select_own" on public.user_domain_activity
  for select to authenticated using (user_id = auth.uid());
revoke all on table public.user_domain_activity from anon, authenticated;
grant select on public.user_domain_activity to authenticated;

-- Reading an article: one XP award per article per UTC day via award_xp.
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
begin
  if p_slug is null or length(p_slug) > 160 or p_domain is null or length(p_domain) > 120 then
    raise exception 'invalid article identity';
  end if;

  insert into public.user_domain_activity (user_id, domain_id, article_reads)
  values (p_user, p_domain, 1)
  on conflict (user_id, domain_id)
  do update set article_reads = public.user_domain_activity.article_reads + 1;

  update public.profiles
  set articles_read = articles_read + 1
  where id = p_user;

  perform public.award_xp(p_user, 2, 'article', p_slug);

  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.record_article_read(uuid, text, text) from anon, authenticated;
grant execute on function public.record_article_read(uuid, text, text) to service_role;

-- Used by catalog-derived quizzes which have no database quiz row.
create or replace function public.increment_quiz_completed(
  p_user uuid,
  p_domain text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
  set quizzes_completed = quizzes_completed + 1
  where id = p_user;

  if p_domain is not null and length(p_domain) <= 120 then
    insert into public.user_domain_activity (user_id, domain_id, quiz_completions)
    values (p_user, p_domain, 1)
    on conflict (user_id, domain_id)
    do update set quiz_completions = public.user_domain_activity.quiz_completions + 1;
  end if;
end;
$$;
revoke all on function public.increment_quiz_completed(uuid, text) from anon, authenticated;
grant execute on function public.increment_quiz_completed(uuid, text) to service_role;

-- Data-driven achievements. New achievements can be added here without code edits.
insert into public.achievements (code, title, description, rule, xp_reward, icon, is_active) values
  ('FIRST_EXPLORER', 'First Explorer', 'Read your first technology article.',
    '{"metric":"articles_read","op":">=","value":1}'::jsonb, 10, 'BookOpen', true),
  ('QUIZ_APPRENTICE', 'Quiz Apprentice', 'Complete 10 quizzes.',
    '{"metric":"quizzes_completed","op":">=","value":10}'::jsonb, 25, 'Brain', true),
  ('BRAIN_MASTER', 'Brain Master', 'Complete 100 quizzes.',
    '{"metric":"quizzes_completed","op":">=","value":100}'::jsonb, 100, 'Trophy', true),
  ('CONSISTENT_EXPLORER', 'Consistent Explorer', 'Maintain a 7-day daily streak.',
    '{"metric":"streak_days","op":">=","value":7}'::jsonb, 50, 'Flame', true),
  ('SPACE_EXPLORER', 'Space Explorer', 'Complete 10 space technology activities.',
    '{"metric":"space_activities","op":">=","value":10}'::jsonb, 50, 'Sparkles', true),
  ('CODE_MASTER', 'Code Master', 'Complete 10 programming or AI activities.',
    '{"metric":"code_activities","op":">=","value":10}'::jsonb, 50, 'Cpu', true)
on conflict (code) do nothing;
