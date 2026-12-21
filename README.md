# BorrowBoard

**Lend it. Track it. Get it back.** The campus lending board
(TechX AI 2026 · Vibe Coding Challenge).

One Next.js app: the landing page (`/`), sign-up and login (`/signup`, `/login`) and the app
(`/board`, `/my-stuff`). Accounts and data live in Supabase.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase keys
npm run dev                  # http://localhost:3000
```

## Supabase setup (once)

1. Create a project at [supabase.com](https://supabase.com).
2. **Project Settings → API keys:** copy the project URL and the *publishable* key into `.env.local`
   (and into the Vercel project settings: add them **before** the first deploy, or redeploy after, because
   `NEXT_PUBLIC_*` values are fixed at build time):
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
3. **Authentication → Sign In / Providers → Email:** keep Email on and **turn off "Confirm email"**,
   so a new account can sign in straight away (judges create users live).
4. **SQL Editor:** before anyone signs up, run [`supabase/migrations/0001_profiles.sql`](supabase/migrations/0001_profiles.sql).
   It creates `public.profiles` (each user's display name), filled in automatically on sign-up.
   Accounts created before this runs get no profile row.

## How auth works

- Email + password through Supabase Auth. Sign-up asks for a name, stored on the user and copied into `profiles`.
- [`proxy.ts`](proxy.ts) (Next 16's replacement for `middleware.ts`) refreshes the session cookie on app and auth
  pages, sends signed-out visitors to `/login`, and sends signed-in visitors from `/login` or `/signup` to `/board`.
  The landing page skips it and stays fully static.
- Server code reads the user with `getCurrentUser()` / `requireUser()` in [`lib/auth.ts`](lib/auth.ts).
  Cache Components is on, so call them only inside a `<Suspense>` boundary.
- Login, sign-up and sign-out are Server Actions in [`app/actions/auth.ts`](app/actions/auth.ts).
  "Switch user" in the top bar signs out and returns to `/login`.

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
