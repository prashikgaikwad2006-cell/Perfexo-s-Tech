-- PERFEXO Technology 2.0 — Arcade game registry and capped sessions

insert into public.games (slug, title, category, daily_xp_cap, is_active) values
  ('reaction', 'Reaction Test', 'logic', 20, true),
  ('memory', 'Memory Grid', 'logic', 20, false),
  ('trivia', 'Technology Trivia', 'knowledge', 30, false),
  ('sudoku', 'Sudoku', 'puzzle', 20, false),
  ('chess', 'Chess', 'strategy', 20, false),
  ('2048', '2048', 'puzzle', 20, false)
on conflict (slug) do nothing;

create or replace function public.record_game_session(
  p_user uuid,
  p_game_slug text,
  p_score integer,
  p_xp integer
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_game uuid;
  v_cap integer;
  v_used integer;
  v_award integer;
  v_today date := (now() at time zone 'UTC')::date;
begin
  select id, daily_xp_cap into v_game, v_cap
  from public.games where slug = p_game_slug and is_active = true;

  if v_game is null then
    raise exception 'game not found';
  end if;

  select coalesce(sum(xp_awarded), 0) into v_used
  from public.game_sessions
  where user_id = p_user
    and game_id = v_game
    and (created_at at time zone 'UTC')::date = v_today;

  v_award := least(greatest(coalesce(p_xp, 0), 0), greatest(v_cap - v_used, 0));

  insert into public.game_sessions (user_id, game_id, score, xp_awarded)
  values (p_user, v_game, greatest(coalesce(p_score, 0), 0), v_award);

  if v_award > 0 then
    perform public.award_xp(p_user, v_award, 'game', p_game_slug || v_today::text);
  end if;

  return jsonb_build_object('xpAwarded', v_award, 'dailyCap', v_cap);
end;
$$;

revoke all on function public.record_game_session(uuid, text, integer, integer) from anon, authenticated;
grant execute on function public.record_game_session(uuid, text, integer, integer) to service_role;
