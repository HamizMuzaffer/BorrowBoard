# BorrowBoard voiceover for ElevenLabs

## How to use it

1. In ElevenLabs, open **Text to Speech** and set the model to **Eleven v3**. The emotion tags only work on v3.
2. Pick a warm, conversational voice (a storyteller, not an announcer).
3. Settings:
   - **Stability:** "Creative" or "Natural". "Robust" ignores most tags.
   - **Speed:** 1.0.
4. Copy **everything inside the box below** and paste it in as one piece, then click Generate.

The words in `[brackets]` tell the voice how to say a line; it acts them out and doesn't read them aloud.
The "…" make natural pauses.
If a tag ever gets spoken out loud, delete just that tag and generate again.
The script is about 2,400 characters (roughly 2 minutes 15 seconds), well under v3's limit, so one generation covers it.

## The script (paste all of this)

```
[warm] NHU Technofest. [short pause] Team Juniors. [pause]

[softly] Three hours on the clock… [short pause] and one simple question.

[curious] Who has my stuff? [long pause]

[thoughtful] Think about it. A calculator, lent out right before midterms. [short pause] A lab coat. [short pause] A tent, for that one weekend trip.

[playfully] Someone says, "I'll bring it back Friday." [sighs] Friday comes… and goes.

[matter-of-fact] On campus, lending runs on memory and group chats. [short pause] [chuckles] And memory… isn't a great system. [pause]

[determined] So we built one. [pause]

[proudly] This is BorrowBoard. [short pause] Lend it. Track it. [short pause] Get it back. [long pause]

[friendly] You sign up with your name, [short pause] and you're in.

Got something to lend? Give it a name, pick a category… [short pause] and it's on the board. [cheerfully] That's it. [pause]

Everyone on campus sees the same board. [short pause] Search for "calc"… [excited] there it is. Filter by category, or show only what's free right now. [pause]

[warmly] Sara needs a calculator for her exam. She taps Request, [short pause] picks the day she'll bring it back… [softly] and waits.

The owner sees the request, [short pause] approves it, [excited] and just like that — Lent out!

[curious] And if someone else wants it now? [short pause] [firmly] They can't. Not until it comes home. [pause]

[friendly] My Stuff keeps it all in one place: what you've lent, what you've borrowed, and who's waiting on you.

[serious] But here's the part we care about most. [pause] Miss your return date… and it turns red. [dramatic] Overdue. [short pause] For both of you, right at the top. [chuckles] No awkward texts needed. [pause]

[relieved] When it's back, the owner marks it returned. [satisfied] It's free to borrow again, [short pause] the history remembers, [short pause] and your profile keeps your on-time record. [long pause]

[reflective] And all of this… [short pause] in three hours. [pause]

[proudly] A full landing page. Real accounts. A live database where the rules can't be broken: one loan per item, and every status worked out from the requests, so the board never lies. [short pause] [playfully] And yes… it works on your phone, too. [long pause]

[warm] We're Team Juniors. [short pause] And this is BorrowBoard. [pause]

[slowly] Lend it. [short pause] Track it. [short pause] [happy] Get it back.
```

## Fitting it to the video

The whole voiceover comes out as one audio file, so in Remotion:
- Play it once with a single `<Audio>` that spans the whole composition.
- Set each scene's start to the moment its line begins in the audio. You can read those times off the waveform in ElevenLabs
  or in any audio editor.

Where each scene starts in the script ([SCRIPT.md](SCRIPT.md)):

| Scene | Starts at the line |
|---|---|
| 0 · Intro | "NHU Technofest" |
| 1–2 · Problem | "Think about it" |
| 3 · Logo | "So we built one" |
| 4 · List an item | "You sign up with your name" |
| 5 · Board | "Everyone on campus" |
| 6 · Request and approve | "Sara needs a calculator" |
| 7 · Overdue | "My Stuff keeps it all" |
| 8 · Returned | "When it's back" |
| 9 · Three hours | "And all of this" |
| 10 · Sign-off | "We're Team Juniors" |
