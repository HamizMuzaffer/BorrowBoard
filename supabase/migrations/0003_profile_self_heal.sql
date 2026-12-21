-- BorrowBoard: let a signed-in user create their own missing profile row.
-- Run after 0002_lending.sql. Safe to re-run.
--
-- The sign-up trigger normally creates the profile. If an account somehow has
-- none (for example it was created before 0001 ran), the app creates it on the
-- user's next visit, so they can still list items (items.owner_id → profiles).

drop policy if exists "Users can create their own profile" on public.profiles;
create policy "Users can create their own profile"
  on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);

-- Backfill any accounts that are missing a profile right now.
insert into public.profiles (id, name)
select
  u.id,
  left(coalesce(nullif(trim(u.raw_user_meta_data ->> 'name'), ''), nullif(split_part(u.email, '@', 1), ''), 'Someone'), 40)
from auth.users u
on conflict (id) do nothing;
