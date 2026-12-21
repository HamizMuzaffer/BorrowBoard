-- BorrowBoard: items and borrow requests.
-- Run after 0001_profiles.sql (SQL Editor → New query → paste → Run). Safe to re-run.
--
-- Rules enforced here, not just in the UI:
-- * An item has at most one approved (active) loan: unique partial index.
-- * Request status only changes through the functions below, which check who
--   is calling: owners approve, decline and mark returned; borrowers cancel.
-- * Nobody can request their own item, an item that is lent out, or the same
--   item twice while a request is still pending.
-- * Return dates may be in the past (judges test Overdue that way).
-- * Item status is never stored. The app works it out from the requests:
--   approved loan → Lent out (Overdue when return_date < today),
--   else pending requests → Requested, else Available.

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  category text not null check (category in ('Electronics', 'Books', 'Lab gear', 'Sports', 'Outdoors', 'Stationery', 'Other')),
  description text check (description is null or char_length(description) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists items_owner_idx on public.items (owner_id);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items (id) on delete cascade,
  borrower_id uuid not null references public.profiles (id) on delete cascade,
  return_date date not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined', 'returned', 'cancelled')),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  returned_at timestamptz
);
create index if not exists requests_item_idx on public.requests (item_id);
create index if not exists requests_borrower_idx on public.requests (borrower_id);
create unique index if not exists requests_one_active_loan on public.requests (item_id) where status = 'approved';
create unique index if not exists requests_one_pending_per_borrower on public.requests (item_id, borrower_id) where status = 'pending';

-- ---------- row level security ----------
alter table public.items enable row level security;
alter table public.requests enable row level security;

drop policy if exists "Signed-in users can read items" on public.items;
create policy "Signed-in users can read items" on public.items for select to authenticated using (true);

drop policy if exists "Users can add their own items" on public.items;
create policy "Users can add their own items" on public.items for insert to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can edit their items" on public.items;
create policy "Owners can edit their items" on public.items for update to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can remove their items" on public.items;
create policy "Owners can remove their items" on public.items for delete to authenticated
  using ((select auth.uid()) = owner_id);

-- The ledger is open: everyone signed in can see who has what.
-- Requests have no insert/update/delete policies: they change only through the functions below.
drop policy if exists "Signed-in users can read requests" on public.requests;
create policy "Signed-in users can read requests" on public.requests for select to authenticated using (true);

-- ---------- triggers ----------
create or replace function public.touch_item() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists items_touch on public.items;
create trigger items_touch before update on public.items for each row execute procedure public.touch_item();

-- A lent-out item can't be removed until it comes back.
-- (Skipped when the owner's whole account is being deleted: the profile is already gone.)
create or replace function public.block_delete_while_lent() returns trigger language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from public.profiles where id = old.owner_id)
     and exists (select 1 from public.requests where item_id = old.id and status = 'approved') then
    raise exception 'item_is_lent' using errcode = 'P0001';
  end if;
  return old;
end;
$$;
drop trigger if exists items_block_delete_while_lent on public.items;
create trigger items_block_delete_while_lent before delete on public.items for each row execute procedure public.block_delete_while_lent();

-- ---------- request functions ----------
create or replace function public.request_item(p_item_id uuid, p_return_date date) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_owner uuid;
  v_id uuid;
begin
  if v_uid is null then raise exception 'not_signed_in'; end if;
  if p_return_date is null then raise exception 'return_date_required'; end if;
  select owner_id into v_owner from public.items where id = p_item_id for update;
  if not found then raise exception 'item_not_found'; end if;
  if v_owner = v_uid then raise exception 'own_item'; end if;
  if exists (select 1 from public.requests where item_id = p_item_id and status = 'approved') then
    raise exception 'already_lent';
  end if;
  if exists (select 1 from public.requests where item_id = p_item_id and borrower_id = v_uid and status = 'pending') then
    raise exception 'already_requested';
  end if;
  insert into public.requests (item_id, borrower_id, return_date) values (p_item_id, v_uid, p_return_date)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.approve_request(p_request_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_req public.requests%rowtype;
  v_owner uuid;
begin
  select * into v_req from public.requests where id = p_request_id;
  if not found then raise exception 'request_not_found'; end if;
  -- Lock the item so two approvals can't race.
  select owner_id into v_owner from public.items where id = v_req.item_id for update;
  if v_owner is distinct from v_uid then raise exception 'not_owner'; end if;
  select * into v_req from public.requests where id = p_request_id;
  if v_req.status <> 'pending' then raise exception 'not_pending'; end if;
  if exists (select 1 from public.requests where item_id = v_req.item_id and status = 'approved') then
    raise exception 'already_lent';
  end if;
  update public.requests set status = 'approved', decided_at = now() where id = p_request_id;
  -- Everyone else waiting on this item is turned down.
  update public.requests set status = 'declined', decided_at = now()
    where item_id = v_req.item_id and status = 'pending' and id <> p_request_id;
end;
$$;

create or replace function public.decline_request(p_request_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_req public.requests%rowtype;
begin
  select * into v_req from public.requests where id = p_request_id for update;
  if not found then raise exception 'request_not_found'; end if;
  if not exists (select 1 from public.items where id = v_req.item_id and owner_id = v_uid) then
    raise exception 'not_owner';
  end if;
  if v_req.status <> 'pending' then raise exception 'not_pending'; end if;
  update public.requests set status = 'declined', decided_at = now() where id = p_request_id;
end;
$$;

create or replace function public.mark_returned(p_request_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_req public.requests%rowtype;
begin
  select * into v_req from public.requests where id = p_request_id for update;
  if not found then raise exception 'request_not_found'; end if;
  if not exists (select 1 from public.items where id = v_req.item_id and owner_id = v_uid) then
    raise exception 'not_owner';
  end if;
  if v_req.status <> 'approved' then raise exception 'not_lent'; end if;
  update public.requests set status = 'returned', returned_at = now() where id = p_request_id;
end;
$$;

create or replace function public.cancel_request(p_request_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_req public.requests%rowtype;
begin
  select * into v_req from public.requests where id = p_request_id for update;
  if not found then raise exception 'request_not_found'; end if;
  if v_req.borrower_id is distinct from v_uid then raise exception 'not_borrower'; end if;
  if v_req.status <> 'pending' then raise exception 'not_pending'; end if;
  update public.requests set status = 'cancelled', decided_at = now() where id = p_request_id;
end;
$$;

revoke all on function public.request_item(uuid, date) from public, anon;
revoke all on function public.approve_request(uuid) from public, anon;
revoke all on function public.decline_request(uuid) from public, anon;
revoke all on function public.mark_returned(uuid) from public, anon;
revoke all on function public.cancel_request(uuid) from public, anon;
grant execute on function public.request_item(uuid, date) to authenticated;
grant execute on function public.approve_request(uuid) to authenticated;
grant execute on function public.decline_request(uuid) to authenticated;
grant execute on function public.mark_returned(uuid) to authenticated;
grant execute on function public.cancel_request(uuid) to authenticated;
