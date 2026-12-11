-- Proof It rewards: crumbs for logged bakes, weekly streaks, and server-stamped dates.
-- Applied to project bqdpexdbydngftpsxmqn on 11 Dec 2026.

-- 1. The server sets created_at, so nobody can backdate a bake or verdict to fake a streak,
--    a seasonal punch card or a double-crumb challenge.
create or replace function public.stamp_created_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then new.created_at := now(); else new.created_at := old.created_at; end if;
  return new;
end $$;
drop trigger if exists bake_logs_stamp on public.bake_logs;
create trigger bake_logs_stamp before insert or update on public.bake_logs for each row execute function public.stamp_created_at();
drop trigger if exists reviews_stamp on public.reviews;
create trigger reviews_stamp before insert or update on public.reviews for each row execute function public.stamp_created_at();

-- 2. Per-player totals only (never notes or recipes), so the public leaderboard can count private bake logs.
--    Bake crumbs: 5 per day with at least one logged bake.
--    Streak crumbs: 10 for every active week (a bake or a verdict) that follows another active week.
create or replace function public.bake_points()
returns table (user_id uuid, bake_days int, streak_crumbs int, current_streak int, best_streak int)
language sql stable security definer set search_path = '' as $$
  with act as (
    select b.user_id, date_trunc('week', b.created_at at time zone 'utc')::date wk from public.bake_logs b
    union
    select r.user_id, date_trunc('week', r.created_at at time zone 'utc')::date from public.reviews r
  ), isl as (
    select a.user_id, a.wk, a.wk - (row_number() over (partition by a.user_id order by a.wk))::int * 7 grp from act a
  ), runs as (
    select i.user_id, count(*)::int n, max(i.wk) last from isl i group by i.user_id, i.grp
  ), st as (
    select r.user_id, sum(r.n - 1)::int streak_crumbs_weeks, max(r.n)::int best,
           coalesce(max(r.n) filter (where r.last >= date_trunc('week', now() at time zone 'utc')::date - 7), 0)::int cur
    from runs r group by r.user_id
  ), bd as (
    select b.user_id, count(distinct (b.created_at at time zone 'utc')::date)::int days from public.bake_logs b group by b.user_id
  )
  select st.user_id, coalesce(bd.days, 0), st.streak_crumbs_weeks * 10, st.cur, st.best
  from st left join bd on bd.user_id = st.user_id;
$$;
revoke all on function public.bake_points() from public;
grant execute on function public.bake_points() to anon, authenticated, service_role;

-- 3. judge_scores now adds bake and streak crumbs. Existing columns keep their names and order.
drop view if exists public.judge_scores;
create view public.judge_scores with (security_invoker = true) as
with r as (
  select r.user_id,
    (array_agg(nullif(r.display_name, '') order by r.created_at desc) filter (where r.display_name <> ''))[1] display_name,
    sum(public.review_points(r.*))::int crumbs, count(*)::int verdicts, count(distinct r.recipe)::int recipes,
    count(distinct r.recipe || ':' || r.style)::int styles, bool_or(r.used_swap) any_swap, bool_or(r.used_blend) any_blend,
    count(*) filter (where char_length(r.body) >= 40)::int long_notes
  from public.reviews r group by r.user_id
), b as (select * from public.bake_points())
select coalesce(r.user_id, b.user_id) user_id, r.display_name,
  (coalesce(r.crumbs, 0) + coalesce(b.bake_days, 0) * 5 + coalesce(b.streak_crumbs, 0))::int crumbs,
  coalesce(r.verdicts, 0) verdicts, coalesce(r.recipes, 0) recipes, coalesce(r.styles, 0) styles,
  coalesce(r.any_swap, false) any_swap, coalesce(r.any_blend, false) any_blend, coalesce(r.long_notes, 0) long_notes,
  coalesce(r.crumbs, 0) verdict_crumbs, coalesce(b.bake_days, 0) bake_days, coalesce(b.streak_crumbs, 0) streak_crumbs,
  coalesce(b.current_streak, 0) current_streak, coalesce(b.best_streak, 0) best_streak
from r full join b on b.user_id = r.user_id;
grant select on public.judge_scores to anon, authenticated, service_role;
