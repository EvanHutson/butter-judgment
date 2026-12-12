-- Photo and video verdicts, moderation and reports.
-- Applied to project bqdpexdbydngftpsxmqn on 12 Dec 2026.
--
-- How it fits together:
--  * A signed-in baker uploads the raw file to storage under incoming/<their user id>/... (private).
--  * /api/review-media checks they wrote the review, re-encodes photos (which drops EXIF and GPS),
--    blanks metadata boxes in videos, saves the clean file under m/<user id>/..., and adds a
--    review_media row as 'pending'. Only the server (service role) can write review_media.
--  * Nothing is public until an admin approves it. Approved files are readable through short-lived
--    signed URLs; hiding an item makes its file unreadable straight away.
--  * Three reports from different accounts hide an approved item until an admin looks again.

-- 1. Admins (moderators).
create table if not exists public.site_admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.site_admins enable row level security;
-- No policies: only the service role and is_admin() read it.

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.site_admins a where a.user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2. One photo or video per review.
create table if not exists public.review_media (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null unique references public.reviews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  recipe text not null,
  kind text not null check (kind in ('photo', 'video')),
  path text not null unique,
  width int, height int, seconds numeric,
  status text not null default 'pending' check (status in ('pending', 'approved', 'hidden')),
  reports int not null default 0,
  created_at timestamptz not null default now(),
  moderated_at timestamptz
);
create index if not exists review_media_status_idx on public.review_media (status, created_at desc);
create index if not exists review_media_user_idx on public.review_media (user_id, created_at desc);
alter table public.review_media enable row level security;

create policy "review_media: read approved, own or admin" on public.review_media for select
  using (status = 'approved' or user_id = (select auth.uid()) or (select public.is_admin()));
create policy "review_media: admin moderates" on public.review_media for update
  using ((select public.is_admin())) with check ((select public.is_admin()));
-- No insert or delete policies: the upload route (service role) does both after checking ownership.

-- The owner of a review_media row must be the author of the review. Belt and braces for the server route.
create or replace function public.review_media_owner_check()
returns trigger language plpgsql set search_path = '' as $$
declare r record;
begin
  select user_id, recipe into r from public.reviews where id = new.review_id;
  if r.user_id is null or r.user_id <> new.user_id then raise exception 'media must belong to the review author'; end if;
  new.recipe := r.recipe;
  if tg_op = 'UPDATE' then
    -- Moderators can change status only; the file, owner and review never move.
    if new.review_id <> old.review_id or new.user_id <> old.user_id or new.path <> old.path or new.kind <> old.kind then
      raise exception 'only status can change';
    end if;
    if new.status <> old.status then new.moderated_at := now(); end if;
  else
    new.created_at := now(); new.status := 'pending'; new.reports := 0;
  end if;
  return new;
end $$;
create trigger review_media_owner before insert or update on public.review_media
  for each row execute function public.review_media_owner_check();

-- 3. Reports: one per account per item. Three hides it.
create table if not exists public.media_reports (
  media_id uuid not null references public.review_media(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  reason text not null default '' check (char_length(reason) <= 200),
  created_at timestamptz not null default now(),
  primary key (media_id, user_id)
);
alter table public.media_reports enable row level security;
create policy "media_reports: insert own" on public.media_reports for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "media_reports: admin reads" on public.media_reports for select using ((select public.is_admin()));

create or replace function public.media_report_bump()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.review_media
     set reports = reports + 1,
         status = case when reports + 1 >= 3 and status = 'approved' then 'hidden' else status end
   where id = new.media_id;
  return new;
end $$;
create trigger media_report_bump after insert on public.media_reports
  for each row execute function public.media_report_bump();

-- 4. Storage: one private bucket. 25 MB cap, images and MP4/MOV video only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('review-media', 'review-media', false, 26214400,
        array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Bakers may only drop raw uploads into their own incoming folder.
create policy "review-media: upload own incoming" on storage.objects for insert to authenticated
  with check (bucket_id = 'review-media' and (storage.foldername(name))[1] = 'incoming'
              and (storage.foldername(name))[2] = (select auth.uid())::text);

-- Reading (and so signing URLs): approved items for anyone, your own items, everything for admins.
create policy "review-media: read approved, own or admin" on storage.objects for select
  using (bucket_id = 'review-media' and (
    exists (select 1 from public.review_media m where m.path = name and m.status = 'approved')
    or ((storage.foldername(name))[1] = 'm' and (storage.foldername(name))[2] = (select auth.uid())::text)
    or (select public.is_admin())
  ));

-- 5. Evan's account was added to site_admins separately (by user id). Add more moderators the same way.

revoke all on function public.media_report_bump() from public, anon, authenticated; -- trigger only

-- 6. Same day, later: up to 4 photos or videos per verdict (Evan asked for more than one).
alter table public.review_media drop constraint if exists review_media_review_id_key;
create index if not exists review_media_review_idx on public.review_media (review_id, created_at);
create or replace function public.review_media_cap()
returns trigger language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.review_id::text));
  if (select count(*) from public.review_media where review_id = new.review_id) >= 4 then
    raise exception 'a verdict can have at most 4 photos or videos';
  end if;
  return new;
end $$;
create trigger review_media_cap before insert on public.review_media for each row execute function public.review_media_cap();
revoke all on function public.review_media_cap() from public, anon, authenticated;

-- 7. Video preview frames: the browser grabs a frame, the server re-saves it like a photo.
alter table public.review_media add column if not exists poster_path text unique;
alter policy "review-media: read approved, own or admin" on storage.objects
  using (bucket_id = 'review-media' and (
    exists (select 1 from public.review_media m where (m.path = name or m.poster_path = name) and m.status = 'approved')
    or ((storage.foldername(name))[1] = 'm' and (storage.foldername(name))[2] = (select auth.uid())::text)
    or (select public.is_admin())
  ));
-- review_media_owner_check() also refuses changes to poster_path on update (re-created with that check).
