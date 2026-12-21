# BorrowBoard voiceover for ElevenLabs

**About 2 minutes 15 seconds**, told as a story: NHU Technofest → the problem → what we built → the 3-hour sprint → sign-off.

Each part matches a scene in [SCRIPT.md](SCRIPT.md). Generate **one clip per part**, so you can re-time or re-record a single
line without redoing the rest, and so Remotion can fit each scene to its clip.

**Voice settings:**
- Pick a warm, conversational voice (a storyteller, not an announcer).
- Stability around 40–50%, so it has some life in it.
- Style around 30–40%.
- Speed 1.0, or 0.95 for the intro.

---

## Version A · Eleven v3 (emotion tags)

Paste each part as it is. Words in `[brackets]` are audio tags: v3 acts them out and doesn't read them aloud.
Ellipses (…) and dashes also make natural pauses. If a tag ever gets read aloud, delete it and keep the ellipsis.

### Part 1 · Intro (Scene 0)

```
[warm] NHU Technofest. [short pause] Team Juniors. [pause]

Three hours on the clock… [short pause] and one simple question.

[curious] Who has my stuff?
```

### Part 2 · The problem (Scenes 1–2)

```
[thoughtful] Think about it. A calculator, lent out right before midterms. [short pause] A lab coat. [short pause] A tent, for that one weekend trip.

Someone says, "I'll bring it back Friday." [sighs] Friday comes… and goes.

On campus, lending runs on memory and group chats. [short pause] And memory… [short pause] isn't a great system.
```

### Part 3 · The idea (Scene 3)

```
[determined] So we built one. [pause]

This is BorrowBoard. [short pause] Lend it. Track it. [short pause] Get it back.
```

### Part 4 · List an item (Scene 4)

```
You sign up with your name, [short pause] and you're in.

Got something to lend? Give it a name, pick a category… [short pause] and it's on the board. That's it.
```

### Part 5 · The board (Scene 5)

```
Everyone on campus sees the same board. [short pause] Search for "calc"… there it is. Filter by category, or show only what's free right now.
```

### Part 6 · Request and approve (Scene 6)

```
[warmly] Sara needs a calculator for her exam. She taps Request, [short pause] picks the day she'll bring it back… and waits.

The owner sees the request, [short pause] approves it, [excited] and just like that — Lent out.

And if someone else wants it now? [short pause] They can't. Not until it comes home.
```

### Part 7 · My Stuff and Overdue (Scene 7)

```
My Stuff keeps it all in one place: what you've lent, what you've borrowed, and who's waiting on you.

[serious] But here's the part we care about most. [pause] Miss your return date… and it turns red. Overdue. [short pause] For both of you, right at the top. [short pause] No awkward texts needed.
```

### Part 8 · Returned (Scene 8)

```
When it's back, the owner marks it returned. [satisfied] It's free to borrow again, [short pause] the history remembers, [short pause] and your profile keeps your on-time record.
```

### Part 9 · Three hours (Scene 9)

```
[reflective] And all of this… in three hours. [pause]

A full landing page. Real accounts. A live database where the rules can't be broken: one loan per item, and every status worked out from the requests, so the board never lies. [short pause] And yes… it works on your phone, too.
```

### Part 10 · Sign-off (Scene 10)

```
[warm] We're Team Juniors. [short pause] And this is BorrowBoard. [pause]

Lend it. [short pause] Track it. [short pause] [happy] Get it back.
```

---

## Version B · Multilingual v2 / Turbo (break tags)

These models don't act out emotion tags, so the feeling comes from the wording and the pauses instead.
`<break time="…" />` adds a silence; ElevenLabs allows up to 3 s.
Use the same split into parts as Version A.

### Part 1 · Intro (Scene 0)

```
NHU Technofest. <break time="0.5s" /> Team Juniors. <break time="1.0s" />

Three hours on the clock… <break time="0.5s" /> and one simple question.

Who has my stuff?
```

### Part 2 · The problem (Scenes 1–2)

```
Think about it. A calculator, lent out right before midterms. <break time="0.5s" /> A lab coat. <break time="0.5s" /> A tent, for that one weekend trip.

Someone says, "I'll bring it back Friday." Friday comes… and goes.

On campus, lending runs on memory and group chats. <break time="0.5s" /> And memory… <break time="0.5s" /> isn't a great system.
```

### Part 3 · The idea (Scene 3)

```
So we built one. <break time="1.0s" />

This is BorrowBoard. <break time="0.5s" /> Lend it. Track it. <break time="0.5s" /> Get it back.
```

### Part 4 · List an item (Scene 4)

```
You sign up with your name, <break time="0.5s" /> and you're in.

Got something to lend? Give it a name, pick a category… <break time="0.5s" /> and it's on the board. That's it.
```

### Part 5 · The board (Scene 5)

```
Everyone on campus sees the same board. <break time="0.5s" /> Search for "calc"… there it is. Filter by category, or show only what's free right now.
```

### Part 6 · Request and approve (Scene 6)

```
Sara needs a calculator for her exam. She taps Request, <break time="0.5s" /> picks the day she'll bring it back… and waits.

The owner sees the request, <break time="0.5s" /> approves it, and just like that — Lent out.

And if someone else wants it now? <break time="0.5s" /> They can't. Not until it comes home.
```

### Part 7 · My Stuff and Overdue (Scene 7)

```
My Stuff keeps it all in one place: what you've lent, what you've borrowed, and who's waiting on you.

But here's the part we care about most. <break time="1.0s" /> Miss your return date… and it turns red. Overdue. <break time="0.5s" /> For both of you, right at the top. <break time="0.5s" /> No awkward texts needed.
```

### Part 8 · Returned (Scene 8)

```
When it's back, the owner marks it returned. It's free to borrow again, <break time="0.5s" /> the history remembers, <break time="0.5s" /> and your profile keeps your on-time record.
```

### Part 9 · Three hours (Scene 9)

```
And all of this… in three hours. <break time="1.0s" />

A full landing page. Real accounts. A live database where the rules can't be broken: one loan per item, and every status worked out from the requests, so the board never lies. <break time="0.5s" /> And yes… it works on your phone, too.
```

### Part 10 · Sign-off (Scene 10)

```
We're Team Juniors. <break time="0.5s" /> And this is BorrowBoard. <break time="1.0s" />

Lend it. <break time="0.5s" /> Track it. <break time="0.5s" /> Get it back.
```
