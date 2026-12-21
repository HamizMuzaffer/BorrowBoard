# BorrowBoard

**Lend it. Track it. Get it back.** The campus lending board
(TechX AI 2026 · Vibe Coding Challenge).

One Next.js app: the landing page (`/`), sign-up and login (`/signup`, `/login`) and the app
(`/board`, `/items/...`, `/my-stuff`). Accounts and data live in Supabase.

## Android app

A signed Android APK wraps the deployed site; see [`mobile/README.md`](mobile/README.md) to build it.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase keys
npm run dev                  # http://localhost:3000
```

## Supabase setup (once)

1. Create a project at [supabase.com](https://supabase.com).
2. **Project Settings → API keys:** copy the project URL and the *publishable* key into `.env.local`
   and into the Vercel project settings (then redeploy). Only server code uses them, so they need no
   `NEXT_PUBLIC_` prefix:
   ```bash
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
3. **Authentication → Sign In / Providers → Email:** keep Email on and **turn off "Confirm email"**,
   so a new account can sign in straight away (judges create users live).
4. **SQL Editor:** run the migrations in order (each is safe to re-run):
   - [`supabase/migrations/0001_profiles.sql`](supabase/migrations/0001_profiles.sql): `profiles` (each user's display name),
     filled in on sign-up by a trigger.
   - [`supabase/migrations/0002_lending.sql`](supabase/migrations/0002_lending.sql): `items`, `requests` and the
     request functions.
   - [`supabase/migrations/0003_profile_self_heal.sql`](supabase/migrations/0003_profile_self_heal.sql): lets a user create
     their own missing profile (the app does this on their next visit) and backfills any missing ones.
   - [`supabase/migrations/0004_notifications.sql`](supabase/migrations/0004_notifications.sql): `notifications`, the
     triggers that write them, and Realtime for that table (see Notifications below).
5. Optional: `APP_TIME_ZONE` (default `Asia/Karachi`) sets which calendar day counts as "today" for Overdue.

## How auth works

- Email + password through Supabase Auth. Sign-up asks for a name, stored on the user and copied into `profiles`.
- [`proxy.ts`](proxy.ts) (Next 16's replacement for `middleware.ts`) refreshes the session cookie on app and auth
  pages, sends signed-out visitors to `/login`, and sends signed-in visitors from `/login` or `/signup` to `/board`.
  The landing page skips it and stays fully static.
- Server code reads the user with `getCurrentUser()` / `requireUser()` in [`lib/auth.ts`](lib/auth.ts).
  Cache Components is on, so call them only inside a `<Suspense>` boundary.
- Login, sign-up and sign-out are Server Actions in [`app/actions/auth.ts`](app/actions/auth.ts).
  The avatar menu in the top bar has Profile (`/profile`: edit your display name, see your record) and Log out.

## Lending rules

Enforced in the database (`0002_lending.sql`), not only in the UI:

- An item's status is never stored. It comes from its requests: an approved loan makes it **Lent out**, or **Overdue**
  when the return date is before today; otherwise pending requests make it **Requested**; otherwise **Available**.
- Only one approved loan per item (unique index). Approving one request declines the others; a lent item can't be requested.
- Requests change only through `request_item`, `approve_request`, `decline_request`, `mark_returned`, `cancel_request`,
  which check the caller: owners approve, decline and mark returned; borrowers cancel. Nobody can request their own item.
- Past return dates are allowed (to test Overdue). A lent item can't be removed until it's returned.

## Notifications

Written by the database (`0004_notifications.sql`), so every way a request can change is covered, including the
automatic decline of everyone else waiting when the owner approves one person:

| Event | Who hears about it |
| --- | --- |
| Someone requests an item | the owner |
| Request approved, declined, or marked returned | the borrower |
| Request cancelled | the owner |
| Item removed while people were waiting | each of them |
| Loan past its return date | both sides, until it's marked returned |

- Overdue alerts aren't stored (a date passing changes no row); [`lib/notifications.ts`](lib/notifications.ts) works
  them out when it reads the list.
- The bell in the top bar ([`components/notifications/NotificationBell.tsx`](components/notifications/NotificationBell.tsx))
  subscribes to new rows with **Supabase Realtime**: a new one shows a toast and refreshes the page, so lists and
  statuses update without a reload. If the live connection fails it checks every 30 seconds instead.
- Each user can only read their own notifications (RLS); they're marked read through `mark_notifications_read`.
- The live connection runs in the browser, so the page hands it the project URL and publishable key. That key is
  public by design; RLS decides what anyone can read.

## Pages

| Page | What it does |
|---|---|
| `/board` | All items; search by name, filter by category and "Available now" |
| `/items/new` | List an item (name, category, notes) |
| `/items/[id]` | Status and who has it; request with a return date; owner approves, declines, marks returned, edits, removes |
| `/my-stuff` | Overdue first, then requests waiting on you, lent out, borrowed, your requests, your items |
| `/profile` | Edit your display name, your counts and on-time return record, log out |

## Links

Every app link on the landing page is in [`lib/links.ts`](lib/links.ts): Log in → `/login`, Start lending → `/signup`,
Browse the board → `/board`, Open My Stuff → `/my-stuff`, List your first item → `/items/new`.

## Theme

All styling lives in [`app/globals.css`](app/globals.css); tokens are the CSS variables at the top.

- **Colours:** ink `#0C2621`, mint `#3DDC97` (mint text `#0E7A55`), paper `#F5F3EC`, manila `#F2D58C`.
- **Fonts:** Bricolage Grotesque (headings), Inter (body), JetBrains Mono (dates, labels), Caveat (hand-written notes, sparingly).
- **Statuses:** `.badge` + `.st-available | .st-requested | .st-lent | .st-overdue | .st-returned`.
  Overdue is the only solid red badge. Rule: lent, return date before today, not returned.
- **Logo:** `components/Logo.tsx` (`<LogoMark tone="mint" | "ink" />`) and `app/icon.svg`.
- **Motion:** entrance rise, scroll reveals (`animation-timeline: view()`), stamp slam, swinging tag.
  All motion turns off under `prefers-reduced-motion`.
