# BorrowBoard — landing page

**Lend it. Track it. Get it back.** The marketing site for BorrowBoard, the campus lending board
(TechX AI 2026 · Vibe Coding Challenge).

The app itself (login, board, My Stuff) is a separate Next.js project. This repo is only the landing page.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Point the buttons at the app

Every outbound link is in [`lib/links.ts`](lib/links.ts). Set the app's URL with an env var
(locally in `.env.local`, or in the Vercel project settings):

```bash
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

| Button | Goes to |
|---|---|
| Log in, Start lending, Request, Approve, Nudge | `{APP_URL}/login` |
| Open My Stuff | `{APP_URL}/my-stuff` |
| Open the full board, Browse the board | `{APP_URL}/board` |
| List your first item | `{APP_URL}/items/new` |

Change the paths in `lib/links.ts` if the app uses different routes. Defaults to `http://localhost:3001`.

## Theme (for the app team)

All styling lives in [`app/globals.css`](app/globals.css); tokens are the CSS variables at the top.

- **Colours:** ink `#0C2621`, mint `#3DDC97` (mint text `#0E7A55`), paper `#F5F3EC`, manila `#F2D58C`.
- **Fonts:** Bricolage Grotesque (headings), Inter (body), JetBrains Mono (dates, labels), Caveat (hand-written notes, sparingly).
- **Statuses:** `.badge` + `.st-available | .st-requested | .st-lent | .st-overdue | .st-returned`.
  Overdue is the only solid red badge. Rule: lent, return date before today, not returned.
- **Logo:** `components/Logo.tsx` (`<LogoMark tone="mint" | "ink" />`) and `app/icon.svg`.
- **Motion:** entrance rise, scroll reveals (`animation-timeline: view()`), stamp slam, swinging tag.
  All motion turns off under `prefers-reduced-motion`.
