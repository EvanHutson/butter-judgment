-- 14 Dec 2026: repeat verdicts with a saved settings snapshot.
-- A baker can post a new verdict each time they bake (any date, any setup). Each one stores the exact
-- recipe settings in `settings` (jsonb) and the bake date in `baked_on`.
-- Anti-gaming: crumbs, badges and every average or threshold count accounts or first verdicts per setup,
-- never raw review rows.

alter table public.reviews drop constraint if exists reviews_user_id_recipe_setup_key_key;
create index if not exists reviews_setup_idx on public.reviews (user_id, recipe, setup_key, created_at);

alter table public.reviews add column if not exists settings jsonb not null default '{}'::jsonb;
alter table public.reviews add column if not exists baked_on date;
update public.reviews set baked_on = (created_at at time zone 'utc')::date where baked_on is null;
alter table public.reviews alter column baked_on set default current_date;
alter table public.reviews alter column baked_on set not null;
alter table public.reviews drop constraint if exists reviews_settings_check;
alter table public.reviews add constraint reviews_settings_check
  check (jsonb_typeof(settings) = 'object' and pg_column_size(settings) <= 6000);

-- Limits: 300 verdicts per account in total, 20 a day, 4 a day on one recipe.
-- Bake date: today (with a day of time-zone slack) back to one year ago.
create or replace function public.limit_reviews()
returns trigger language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.reviews where user_id = new.user_id) >= 300 then
    raise exception 'review limit reached';
  end if;
  if (select count(*) from public.reviews where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'daily review limit reached';
  end if;
  if (select count(*) from public.reviews where user_id = new.user_id and recipe = new.recipe and created_at > now() - interval '1 day') >= 4 then
    raise exception 'daily review limit reached for this recipe';
  end if;
  return new;
end $$;

-- The setup a verdict was posted with is fixed: only stars, words, name and bake date can be edited.
-- (Stops "edit an old verdict to a new setup, then post the old setup again" crumb farming.)
create or replace function public.reviews_lock_setup()
returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' or new.baked_on is distinct from old.baked_on then
    if new.baked_on > (now() at time zone 'utc')::date + 1 or new.baked_on < (now() at time zone 'utc')::date - 366 then
      raise exception 'bake date must be within the last year';
    end if;
  end if;
  if tg_op = 'UPDATE' and (new.user_id <> old.user_id or new.recipe <> old.recipe or new.setup_key <> old.setup_key
     or new.style <> old.style or new.used_swap <> old.used_swap or new.used_blend <> old.used_blend
     or new.settings <> old.settings or new.tags <> old.tags) then
    raise exception 'a verdict''s setup can''t change; post a new verdict instead';
  end if;
  return new;
end $$;
drop trigger if exists reviews_lock on public.reviews;
create trigger reviews_lock before insert or update on public.reviews for each row execute function public.reviews_lock_setup();

-- Proof It: only the first verdict per account + recipe + setup earns crumbs and counts toward badges.
create or replace view public.judge_scores with (security_invoker = true) as
 with firsts as (
   select distinct on (x.user_id, x.recipe, x.setup_key) x.*
   from public.reviews x order by x.user_id, x.recipe, x.setup_key, x.created_at, x.id
 ), r as (
   select r_1.user_id,
     (select (array_agg(nullif(a.display_name, '') order by a.created_at desc) filter (where a.display_name <> ''))[1]
        from public.reviews a where a.user_id = r_1.user_id) as display_name,
     (sum(public.review_points(r_1.*)))::integer as crumbs,
     (count(*))::integer as verdicts,
     (count(distinct r_1.recipe))::integer as recipes,
     (count(distinct ((r_1.recipe || ':') || r_1.style)))::integer as styles,
     bool_or(r_1.used_swap) as any_swap,
     bool_or(r_1.used_blend) as any_blend,
     (count(*) filter (where char_length(r_1.body) >= 40))::integer as long_notes
   from firsts r_1 group by r_1.user_id
 ), b as (
   select bake_points.user_id, bake_points.bake_days, bake_points.streak_crumbs, bake_points.current_streak, bake_points.best_streak
   from public.bake_points() bake_points(user_id, bake_days, streak_crumbs, current_streak, best_streak)
 )
 select coalesce(r.user_id, b.user_id) as user_id,
   r.display_name,
   coalesce(r.crumbs, 0) + coalesce(b.bake_days, 0) * 5 + coalesce(b.streak_crumbs, 0) as crumbs,
   coalesce(r.verdicts, 0) as verdicts,
   coalesce(r.recipes, 0) as recipes,
   coalesce(r.styles, 0) as styles,
   coalesce(r.any_swap, false) as any_swap,
   coalesce(r.any_blend, false) as any_blend,
   coalesce(r.long_notes, 0) as long_notes,
   coalesce(r.crumbs, 0) as verdict_crumbs,
   coalesce(b.bake_days, 0) as bake_days,
   coalesce(b.streak_crumbs, 0) as streak_crumbs,
   coalesce(b.current_streak, 0) as current_streak,
   coalesce(b.best_streak, 0) as best_streak
 from r full join b on b.user_id = r.user_id;

-- Recipe stars: average each account first, then average the accounts. review_count = accounts.
create or replace view public.recipe_ratings with (security_invoker = true) as
 with per as (select recipe, user_id, avg(stars) s, count(*) n from public.reviews group by recipe, user_id)
 select recipe, round(avg(s), 2) as avg_stars, (count(*))::integer as review_count, (sum(n))::integer as verdict_count
 from per group by recipe;

-- Most-loved textures: one vote per account per texture (their average), for the public hint.
create or replace view public.texture_ratings with (security_invoker = true) as
 with per as (
   select recipe, settings->>'texture' as texture, settings->>'tk' as tk, user_id, avg(stars) s
   from public.reviews where settings ? 'texture' group by recipe, settings->>'texture', settings->>'tk', user_id
 )
 select recipe, texture, tk, round(avg(s), 2) as avg_stars, (count(*))::integer as accounts
 from per group by recipe, texture, tk;
grant select on public.texture_ratings to anon, authenticated;
