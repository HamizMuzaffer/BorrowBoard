-- BorrowBoard: notifications for every change to a borrow request.
-- Run after 0003_profile_self_heal.sql (SQL Editor → New query → paste → Run). Safe to re-run.
--
-- Rows are written by triggers, never by the app, so every path that changes a
-- request notifies the right person, including the automatic decline of the
-- other people waiting when the owner approves someone:
--   new request         → item owner     (requested)
--   approved            → borrower       (approved)
--   declined            → borrower       (declined)
--   marked returned     → borrower       (returned)
--   cancelled           → item owner     (cancelled)
--   item removed        → people waiting (removed)
-- Overdue has no row change behind it (it's a date passing), so the app works
-- those alerts out when it reads notifications instead of storing them.
-- The browser gets new rows live through Supabase Realtime.

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  actor_id uuid references public.profiles (id) on delete set null,
  kind text not null check (kind in ('requested', 'approved', 'declined', 'returned', 'cancelled', 'removed')),
  item_id uuid references public.items (id) on delete set null,
  request_id uuid references public.requests (id) on delete set null,
  -- Copied in so the message still reads right after the item is renamed or removed.
  item_name text not null,
  return_date date,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);
create index if not exists notifications_unread_idx on public.notifications (user_id) where read_at is null;

-- ---------- row level security ----------
alter table public.notifications enable row level security;

drop policy if exists "Users can read their notifications" on public.notifications;
create policy "Users can read their notifications" on public.notifications for select to authenticated
  using ((select auth.uid()) = user_id);

-- No insert/update/delete policies: rows come from the triggers below and are
-- marked read through mark_notifications_read().
revoke insert, update, delete on public.notifications from anon, authenticated;

-- ---------- triggers ----------
create or replace function public.notify_request_change() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_item public.items%rowtype;
begin
  select * into v_item from public.items where id = new.item_id;
  if not found then return new; end if;

  if tg_op = 'INSERT' then
    insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date)
    values (v_item.owner_id, new.borrower_id, 'requested', v_item.id, new.id, v_item.name, new.return_date);
  elsif new.status is distinct from old.status then
    if new.status in ('approved', 'declined', 'returned') then
      insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date)
      values (new.borrower_id, v_item.owner_id, new.status, v_item.id, new.id, v_item.name, new.return_date);
    elsif new.status = 'cancelled' then
      insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date)
      values (v_item.owner_id, new.borrower_id, 'cancelled', v_item.id, new.id, v_item.name, new.return_date);
    end if;
  end if;
  return new;
end;
$$;
drop trigger if exists requests_notify on public.requests;
create trigger requests_notify after insert or update of status on public.requests
  for each row execute procedure public.notify_request_change();

-- Removing an item deletes its requests, so tell the people still waiting first.
-- Runs after items_block_delete_while_lent (triggers fire in name order), and is
-- skipped when the owner's whole account is being deleted.
create or replace function public.notify_item_removed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.profiles where id = old.owner_id) then
    insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date)
    select r.borrower_id, old.owner_id, 'removed', null, null, old.name, r.return_date
    from public.requests r
    where r.item_id = old.id and r.status = 'pending';
  end if;
  return old;
end;
$$;
drop trigger if exists items_notify_removed on public.items;
create trigger items_notify_removed before delete on public.items
  for each row execute procedure public.notify_item_removed();

revoke all on function public.notify_request_change() from public, anon, authenticated;
revoke all on function public.notify_item_removed() from public, anon, authenticated;

-- ---------- marking read ----------
-- Pass one id, or null to mark everything read. Returns how many rows changed.
create or replace function public.mark_notifications_read(p_id uuid default null) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_count integer;
begin
  if v_uid is null then raise exception 'not_signed_in'; end if;
  update public.notifications set read_at = now()
    where user_id = v_uid and read_at is null and (p_id is null or id = p_id);
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;
revoke all on function public.mark_notifications_read(uuid) from public, anon;
grant execute on function public.mark_notifications_read(uuid) to authenticated;

-- ---------- realtime ----------
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
                     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'notifications') then
    alter publication supabase_realtime add table public.notifications;
  end if;
end;
$$;

-- ---------- backfill ----------
-- One time: turn the requests already in the database into notifications, so
-- existing accounts start with their history. Skipped once any notification exists.
do $$
begin
  if not exists (select 1 from public.notifications) then
    insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date, created_at)
    select i.owner_id, r.borrower_id, 'requested', i.id, r.id, i.name, r.return_date, r.created_at
    from public.requests r join public.items i on i.id = r.item_id;

    insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date, created_at)
    select case when r.status = 'cancelled' then i.owner_id else r.borrower_id end,
           case when r.status = 'cancelled' then r.borrower_id else i.owner_id end,
           r.status, i.id, r.id, i.name, r.return_date,
           coalesce(case when r.status = 'returned' then r.returned_at end, r.decided_at, r.created_at)
    from public.requests r join public.items i on i.id = r.item_id
    where r.status <> 'pending';

    -- A returned loan was approved first: add that step too.
    insert into public.notifications (user_id, actor_id, kind, item_id, request_id, item_name, return_date, created_at)
    select r.borrower_id, i.owner_id, 'approved', i.id, r.id, i.name, r.return_date, coalesce(r.decided_at, r.created_at)
    from public.requests r join public.items i on i.id = r.item_id
    where r.status = 'returned';
  end if;
end;
$$;
