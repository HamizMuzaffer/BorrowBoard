# BorrowBoard explainer: video script (Remotion)

**Length:** about 2:15 · **Composition:** `BorrowBoardExplainer`, 1920×1080, 30 fps
**Voice:** the final ElevenLabs voiceover is in [VOICEOVER.md](VOICEOVER.md): one clip per part, Part N → the matching scene.
The **VO** lines below are the old draft; use VOICEOVER.md for the words. Its story is longer, so the times below are a guide only.
Make each scene as long as its audio clip: measure each clip with `getAudioDurationInSeconds` from `@remotion/media-utils`,
then set `durationInFrames = Math.ceil(seconds * 30) + 15` (half a second of breathing room).
**Look:** the landing page's look. Ink `#0C2621` backgrounds, paper `#F5F3EC` cards, mint `#3DDC97` for actions,
manila `#F2D58C` tags, red `#D93A40` only for Overdue. Bricolage Grotesque for headings, Inter for body text,
JetBrains Mono for dates, Caveat for one or two hand-written notes.

Each scene is one `<Sequence>`. Frames are counted from 0 at 30 fps.

---

## Scene 0 · NHU Technofest intro (VO Part 1, about 8 s)

**On screen:** the ink background. "NHU TECHNOFEST" fades in, in JetBrains Mono, letter-spaced, in mint.
Then **Team Juniors** in Bricolage Grotesque, with a manila tag swinging beneath it.
A mono countdown reads **03:00:00** and starts ticking.
On "Who has my stuff?", the countdown shrinks into the corner and stays there through the whole video,
running down to 00:00:00 by Scene 9.

**Motion:** each title fades and rises in 12 frames apart. The countdown is an `interpolate` over the whole composition.

---

## Scene 1 · Cold open (0:00–0:05 · frames 0–150)

**On screen:** a paper background. A hand-written note in Caveat writes itself on: *"who has my calculator??"*
A small manila tag swings in from the top and settles.

**VO:** "You lent your calculator out last month. Who has it now?"

**Motion:** reveal the note letter by letter with `interpolate` on a clip-path or by slicing the text. The tag swings in on a `spring`
(damping ~8) and settles at about -4°.

---

## Scene 2 · The problem (0:05–0:14 · frames 150–420)

**On screen:** chat bubbles pile up and overlap: "I'll bring it Friday 👍", "who took the lab coat?", "is the tripod still with you?".
JetBrains Mono dates drift past and fade out.

**VO:** "On campus, lending runs on memory and group chats. Things go out, dates get forgotten, and nobody's quite sure who has what."

**Motion:** bubbles pop in on staggered `spring`s, 6 frames apart, then blur and fade at frame ~390.

---

## Scene 3 · Logo reveal (0:14–0:20 · frames 420–600)

**On screen:** the ink background wipes up. The logo mark (the "b" whose bowl ends in a return arrow, from `components/Logo.tsx`)
draws on. "Borrow**Board**" types in beside it. The tagline lands below: **Lend it. Track it. Get it back.**

**VO:** "Meet BorrowBoard."

**Motion:** draw the SVG path with `strokeDashoffset`. The tagline's three phrases come in 8 frames apart.
"Get it back." is in mint.

---

## Scene 4 · List an item (0:20–0:29 · frames 600–870)

**On screen:** screen recording of `/items/new` in a browser frame: type "TI-84 Plus calculator", pick **Electronics**,
click **Put it on the board**. Pop out a callout next to the form: *name · category · done*.

**VO:** "It's a lending board for your campus. List something you can lend: give it a name and a category, and you're done."

**Motion:** the browser frame slides up on a spring, with a slow 1.0 → 1.04 zoom toward the form.

---

## Scene 5 · The board (0:29–0:39 · frames 870–1170)

**On screen:** recording of `/board`.
1. Type "calc" in search; the grid narrows to the calculator.
2. Clear the search and click the **Books** chip.
3. Toggle **Available now**.

The tilted item tags reshuffle as each filter changes.

**VO:** "Everyone sees it on the board. Search by name, filter by category, or show only what's free right now."

**Motion:** put a mint ring on the search box, then the chip, then the toggle, in time with the words.

---

## Scene 6 · Request and approve (0:39–0:54 · frames 1170–1620)

**On screen:** a split screen.
- **Left, Sara's account:** opens the calculator, picks a return date, clicks **Request it**.
- **Right, Ali's account:** the request appears under "Requests". Ali clicks **Approve**.

Centre overlay: the status badge flips **Available → Requested → Lent out**.
Then a third user, Omar, opens the item and sees *"It can't be requested until Ali marks it returned."*

**VO:** "Sara asks to borrow it and picks a return date. Ali approves, and the tag flips to Lent out. Until it comes back, nobody else can request it."

**Motion:** flip the badge with a 3D `rotateX` card-flip, 10 frames each. Omar's line slides in with a soft red underline.

---

## Scene 7 · My Stuff and Overdue (0:54–1:07 · frames 1620–2010)

**On screen:** recording of `/my-stuff`: the summary counts and the Lent out, Borrowed and Requests waiting sections.
A calendar page tears off, past the return date. The row turns red and jumps to the **Overdue** section at the top.
Show it on both Ali's and Sara's screens: "2 days overdue".

**VO:** "My Stuff shows what you've lent, what you've borrowed, and who's waiting on you. Miss the return date and it turns Overdue, for both of you, right at the top."

**Motion:** the calendar tear is a `spring` rotate and fall. Overdue is the only solid red in the whole video, so it should stand out.

---

## Scene 8 · Returned (1:07–1:15 · frames 2010–2250)

**On screen:** Ali clicks **Mark returned**. A big **RETURNED** stamp slams onto the frame, using the landing page's stamp style.
The badge goes back to **Available**, and the item's History shows a "Returned" entry.

**VO:** "When it's back, mark it returned. It's free to borrow again, and the history remembers."

**Motion:** the stamp scales 1.6 → 1 with a hard spring (damping ~12), and the frame shakes about 4 px for 6 frames.

---

## Scene 9 · Under the hood (1:15–1:24 · frames 2250–2520)

**On screen:** three paper cards on ink, dealt in one after another:
1. **Next.js 16** · one app for the landing page, login and board
2. **Supabase** · accounts and data that survive a refresh
3. **Rules in the database** · one loan per item; status is worked out from requests, never stored

**VO:** "Under the hood: Next.js and Supabase, with the lending rules enforced in the database, so the board never drifts out of sync."

**Motion:** the cards slide in 10 frames apart with a slight random tilt, like the board's item tags.

---

## Scene 10 · Outro (1:24–1:30 · frames 2520–2700)

**On screen:** the logo and wordmark, centred. Below: the live URL (fill in after deploy) and **Lend it. Track it. Get it back.**

**VO:** "BorrowBoard. Lend it. Track it. Get it back."

**Motion:** hold still for the last 30 frames so the URL can be read.

---

## Recording checklist

Record at 1920×1080 with the browser zoomed to 125% so the UI reads on video. Use the deployed app.

- **Accounts (test only):** Ali (owner), Sara (borrower), Omar (blocked user). Use made-up emails, not real ones.
- **Seed items:** 5–6 items across categories, so the board looks lived-in. For example: TI-84 calculator, Organic Chemistry book,
  lab coat, badminton set, tripod, tent.
- **Overdue shot:** have Sara request with a return date 2 days in the past, then Ali approves. The app allows past dates on purpose.
- **Clips:** save each clip as `public/clips/sceneN.mp4` and play it with `<OffthreadVideo>`.

## Remotion notes

- **Fonts:** `@remotion/google-fonts` for Bricolage Grotesque, Inter, JetBrains Mono and Caveat.
- **Logo:** reuse the logo SVG paths from `components/Logo.tsx` and `app/icon.svg`.
- **Badges:** copy the badge colours from `app/globals.css` (`.st-available`, `.st-requested`, `.st-lent`, `.st-overdue`, `.st-returned`)
  so they match the app exactly.
- **Audio:** add the VO as `<Audio>` per scene, so each line can be re-timed on its own. Keep music low under the VO,
  with a light "thunk" on the stamp in Scene 8.
- **Captions:** add burned-in captions (`@remotion/captions`), since many people watch without sound.
- **60-second cut:** drop Scene 2 and Scene 9, and trim Scene 6 to 12 s.
