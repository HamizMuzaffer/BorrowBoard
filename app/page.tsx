import type { CSSProperties } from "react";
import { BoardPreview } from "@/components/BoardPreview";
import { LogoMark } from "@/components/Logo";
import { links, sections } from "@/lib/links";

const v = (vars: Record<string, string>) => vars as CSSProperties;

const TICKER = [
  { t: "10:42", text: "Sara K. requested Lab coat (M)", dot: "#F2B33D" },
  { t: "10:37", text: "Ayesha N. marked Badminton set returned", dot: "#B9C8C2" },
  { t: "10:31", text: "Omar F. lent Two-person tent to Hamza T.", dot: "#7DA2FF" },
  { t: "10:20", text: "TI-84 Plus calculator is 3 days overdue", dot: "#D93A40" },
  { t: "10:12", text: "Hina M. listed Organic Chemistry, 8th ed.", dot: "#3DDC97" },
];

const LEDGER = [
  { item: "TI-84 Plus calculator", owner: "Ali R.", who: "Sara K.", due: "18 Dec", st: "overdue", label: "Overdue · 3 days", late: true },
  { item: "Two-person tent", owner: "Omar F.", who: "Hamza T.", due: "28 Dec", st: "lent", label: "Lent out" },
  { item: "Canon EOS camera", owner: "Zara A.", who: "2 requests waiting", due: "–", st: "requested", label: "Requested" },
  { item: "Organic Chemistry, 8th ed.", owner: "Hina M.", who: "On the shelf", due: "–", st: "available", label: "Available" },
  { item: "Badminton set", owner: "Ayesha N.", who: "Back with Ayesha", due: "19 Dec", st: "returned", label: "Returned" },
];

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Home() {
  return (
    <div className="bb">
      {/* ---------- HERO ---------- */}
      <header className="hero">
        <div className="wrap">
          <nav className="nav" aria-label="Main">
            <a className="logo" href={sections.top} style={{ color: "#F5F3EC" }}>
              <LogoMark />
              <span className="logo-word">
                Borrow<b>Board</b>
              </span>
            </a>
            <div className="navlinks">
              <a className="nl" href={sections.watch}>Watch</a>
              <a className="nl" href={sections.ledger}>Who has what</a>
              <a className="nl" href={sections.how}>How it works</a>
              <a className="nl" href={sections.board}>The board</a>
              <a className="nl keep" href={links.login}>Log in</a>
              <a className="btn btn-mint" href={links.signup}>Start lending</a>
            </div>
          </nav>

          <div id="top" className="hero-grid">
            <div className="hero-copy rise">
              <span className="kicker">For everything lent out on campus</span>
              <h1 className="h-display">
                Lend it.
                <br />
                Track it.
                <br />
                Get it{" "}
                <span className="circled">
                  back.
                  <svg viewBox="0 0 220 110" preserveAspectRatio="none" aria-hidden="true">
                    <path className="draw" d="M30 22C80 4 190 6 208 40c16 32-40 60-110 62C40 104 6 84 10 56 14 30 60 14 120 12" fill="none" stroke="#F2D58C" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="lede">
                List the things you can lend. Friends request them, you approve, and the whole campus can see what is out, who has it, and when it is due back.
              </p>
              <div className="cta-row">
                <a className="btn btn-mint" href={links.signup}>
                  Start lending <Arrow />
                </a>
                <a className="btn btn-ghost" href={sections.board}>See what is free</a>
              </div>
              <div className="hero-foot">
                <span>Owner approves every loan</span>
                <span>One borrower at a time</span>
                <span>Late items flagged by date</span>
              </div>
            </div>

            <div className="hero-art rise" style={v({ "--d": ".25s" })}>
              <div className="libcard" role="img" aria-label="Checkout card for a TI-84 Plus calculator, stamped overdue">
                <div className="libcard-head">
                  <span className="libcard-title">TI-84 Plus calculator</span>
                  <span className="libcard-sub">NO. 0142</span>
                </div>
                <div className="libcols"><span>DATE DUE</span><span>BORROWER</span></div>
                <div className="librow ink-in" style={v({ "--d": ".6s" })}><span className="d">02 DEC</span><span className="w">Hina M.</span></div>
                <div className="librow ink-in" style={v({ "--d": ".9s" })}><span className="d">11 DEC</span><span className="w">Omar F.</span></div>
                <div className="librow ink-in" style={v({ "--d": "1.2s" })}><span className="d">18 DEC</span><span className="w">Sara K.</span></div>
                <div className="librow"><span className="d" /><span className="w" /></div>
                <span className="stamp stamp-slam">Overdue<small>3 DAYS</small></span>
              </div>
              <div className="tag" aria-hidden="true">
                <div className="tag-name">TI-84 Plus</div>
                <div className="tag-meta">OWNER · ALI R.<br />ELECTRONICS</div>
              </div>
              <div className="note hand" style={{ left: 250, bottom: 0, transform: "rotate(-5deg)" }} aria-hidden="true">
                <svg width="46" height="40" viewBox="0 0 46 40" fill="none" stroke="#8FF0C4" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M42 30C30 32 14 26 8 8M3 15l5-8 7 6" />
                </svg>
                flagged the day it slips
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- TICKER ---------- */}
      <div className="ticker" aria-label="Recent activity">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((e, i) => (
            <span className="ticker-item" key={i} aria-hidden={i >= TICKER.length}>
              <time>{e.t}</time>
              {e.text}
              <i className="dot" style={{ background: e.dot }} />
            </span>
          ))}
        </div>
      </div>

      {/* ---------- EXPLAINER VIDEO ---------- */}
      <section id="watch" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="label">Watch the 2-minute story</span>
              <h2 className="h2">
                From &ldquo;who has my stuff?&rdquo; to <em>built in three hours.</em>
              </h2>
            </div>
            <p>NHU Technofest, Team Juniors: how BorrowBoard lists, lends, flags what is late and gets things back.</p>
          </div>
          <div className="film reveal">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/video/borrowboard-explainer-poster.jpg"
              aria-label="BorrowBoard explainer video"
            >
              <source src="/video/borrowboard-explainer.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ---------- LEDGER ---------- */}
      <section id="ledger" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="label">Who has what</span>
              <h2 className="h2">
                Everyone can see what is out, who has it, and <em>when it is due.</em>
              </h2>
            </div>
            <p>No more asking around the hostel. Every loan sits in one open ledger, and every row carries exactly one status.</p>
          </div>
          <div className="ledger reveal">
            <div className="ledger-scroll">
              <table>
                <thead>
                  <tr><th>ITEM</th><th>OWNER</th><th>WHO HAS IT</th><th>DUE BACK</th><th>STATUS</th></tr>
                </thead>
                <tbody>
                  {LEDGER.map((r) => (
                    <tr key={r.item} className={r.late ? "late" : undefined}>
                      <td className="item">{r.item}</td>
                      <td>{r.owner}</td>
                      <td className="who">{r.who}</td>
                      <td className="date">{r.due}</td>
                      <td><span className={`badge st-${r.st}`}>{r.label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="legend">
            <span className="badge st-available">Available</span>
            <span className="badge st-requested">Requested</span>
            <span className="badge st-lent">Lent out</span>
            <span className="badge st-overdue">Overdue</span>
            <span className="badge st-returned">Returned</span>
            <span>Overdue = lent, past its date, not yet returned.</span>
          </div>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section id="how" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="label">How it works</span>
              <h2 className="h2">Four stops, and the item <em>comes home.</em></h2>
            </div>
            <p>Watch a desk lamp go round. Each stop changes its status, and nobody else can grab it while it is out.</p>
          </div>
          <div className="loop reveal">
            <div className="loop-track" aria-hidden="true">
              <div className="loop-line" />
              {["0%", "33.333%", "66.666%", "100%"].map((l) => (
                <span key={l} className="loop-pin" style={{ left: l }} />
              ))}
              <div className="runner">
                <div className="runner-tag">Desk lamp</div>
                <div className="runner-badges">
                  <span className="badge st-available">Available</span>
                  <span className="badge st-requested" style={{ animationDelay: "2.5s" }}>Requested</span>
                  <span className="badge st-lent" style={{ animationDelay: "5s" }}>Lent out</span>
                  <span className="badge st-returned" style={{ animationDelay: "7.5s" }}>Returned</span>
                </div>
              </div>
            </div>
            <div className="loop-stops">
              <div className="loop-stop"><h3><span>01</span>List it</h3><p>Name, category, done. It is yours to edit or take down whenever you like.</p></div>
              <div className="loop-stop"><h3><span>02</span>Request it</h3><p>Pick the item and the day you will bring it back.</p></div>
              <div className="loop-stop"><h3><span>03</span>Approve it</h3><p>The owner says yes. It locks as Lent out, so it can&apos;t be double-booked.</p></div>
              <div className="loop-stop"><h3><span>04</span>Return it</h3><p>The owner marks it Returned and it is back on the board.</p></div>
            </div>
            <div className="loop-back">
              <span className="hand">miss the date?</span>It turns Overdue on its own, for both of you.
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MY STUFF ---------- */}
      <section id="my-stuff" className="section">
        <div className="wrap split">
          <div className="copy reveal">
            <span className="label" style={{ color: "#B3262C" }}>My Stuff</span>
            <h2 className="h2">Overdue is never <em>a surprise.</em></h2>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: "#55615C", margin: "20px 0 0" }}>
              One page for everything you have lent, everything you have borrowed, and anything running late.
            </p>
            <ul className="ticks">
              <li>Late items jump to the top in red, for the owner and the borrower.</li>
              <li>Requests waiting on you sit in one place. Approve or decline in a tap.</li>
              <li>Send a friendly nudge straight from the item.</li>
            </ul>
            <div className="cta-row">
              <a className="btn btn-ink" href={links.myStuff}>Open My Stuff <Arrow /></a>
            </div>
          </div>
          <div className="demo reveal">
            <div className="note hand" aria-hidden="true">
              <svg width="40" height="44" viewBox="0 0 40 44" fill="none" stroke="#0E7A55" strokeWidth="2.2" strokeLinecap="round">
                <path d="M30 4C34 20 26 34 8 40M6 31l2 9 9-2" />
              </svg>
              Sara sees it too
            </div>
            <div className="panel" aria-label="Example My Stuff page">
              <div className="panel-top">
                <div className="who-chip">
                  <span className="avatar" style={{ background: "#0C2621", color: "#3DDC97" }}>AR</span>
                  <div>
                    <div style={{ fontWeight: 700 }}>Ali R.</div>
                    <div className="switch-user">Signed in · Profile · Log out</div>
                  </div>
                </div>
                <span className="badge st-overdue">1 overdue</span>
              </div>
              <div className="tabs"><span className="on">Lent · 3</span><span>Borrowed · 1</span><span className="late">Overdue · 1</span></div>
              <div className="rows">
                <div className="row late">
                  <div className="grow"><div className="t">TI-84 Plus calculator</div><div className="s">With Sara K. · due 18 Dec · 3 days late</div></div>
                  <div className="acts"><a className="btn btn-sm btn-red" href={links.login}>Nudge Sara</a><a className="btn btn-sm btn-ink" href={links.login}>Mark returned</a></div>
                </div>
                <div className="row">
                  <div className="grow"><div className="t">Graphing paper pad</div><div className="s">With Omar F. · due 28 Dec</div></div>
                  <span className="badge st-lent">Lent out</span>
                </div>
                <div className="row">
                  <div className="grow"><div className="t">Scientific calculator</div><div className="s">Hina M. wants it until 30 Dec</div></div>
                  <div className="acts"><a className="btn btn-sm btn-line" href={links.login}>Decline</a><a className="btn btn-sm btn-mint" href={links.login}>Approve</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BOARD ---------- */}
      <section id="board" className="board">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="label">The board</span>
              <h2 className="h2">Borrow it from <em>down the corridor</em> before you buy it.</h2>
            </div>
            <p>
              Go on, try it. Search, pick a category, or show only what is free right now. <a href={links.board}>Open the full board</a>.
            </p>
          </div>
          <BoardPreview />
        </div>
      </section>

      {/* ---------- TRUST ---------- */}
      <section id="trust" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="label">Built on trust</span>
              <h2 className="h2">Lend to people who <em>bring things back.</em></h2>
            </div>
            <p>A few small extras that make saying yes easier.</p>
          </div>
          <div className="bento">
            <div className="bx bx-trust reveal">
              <div className="trust-row">
                <svg width="120" height="120" viewBox="0 0 100 100" role="img" aria-label="Trust score 92 out of 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#1B4A40" strokeWidth="9" />
                  <circle className="ring ring-fill" cx="50" cy="50" r="45" fill="none" stroke="#3DDC97" strokeWidth="9" strokeLinecap="round" style={{ transformOrigin: "50px 50px" }} />
                  <text x="50" y="58" textAnchor="middle" fontFamily="var(--f-display)" fontWeight="800" fontSize="26" fill="#F5F3EC">92</text>
                </svg>
                <div>
                  <div style={{ font: "800 22px var(--f-display)" }}>Sara K.</div>
                  <div style={{ fontSize: 14, color: "#B9C8C2", marginTop: 4 }}>11 of 12 returned on time</div>
                </div>
              </div>
              <h3>Trust score</h3>
              <p>Worked out from each borrower&apos;s return history and shown on every request, so owners can decide in a second.</p>
              <div className="trust-list">
                {[
                  { n: "Omar F.", w: "100%", s: "7 / 7" },
                  { n: "Sara K.", w: "92%", s: "11 / 12" },
                  { n: "Hamza T.", w: "60%", s: "3 / 5", low: true },
                ].map((t) => (
                  <div className="trust-item" key={t.n}>
                    <span style={{ width: 84 }}>{t.n}</span>
                    <span className={t.low ? "bar low" : "bar"}><i style={v({ "--w": t.w })} /></span>
                    <span>{t.s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bx bx-remind reveal">
              <div className="notifs">
                <div className="notif">
                  <span className="ic" style={{ background: "#FFF1CC" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7A4F00" strokeWidth="2.2" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0" /></svg>
                  </span>
                  <span><b>Lab coat (M)</b> is due back tomorrow</span>
                </div>
                <div className="notif" style={v({ "--d": ".8s" })}>
                  <span className="ic" style={{ background: "#ECEAE3" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4C5753" strokeWidth="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  </span>
                  <span><b>Drafting kit</b> is due in 3 days</span>
                </div>
              </div>
              <h3>Due-soon reminders</h3>
              <p>A heads-up before the date, not a telling-off after it.</p>
            </div>
            <div className="bx bx-wait reveal">
              <div className="queue">
                <span className="avatar next" style={{ background: "#DCE8FF", color: "#1D4AAE" }}>ZA</span>
                <span className="avatar" style={v({ background: "#FFF1CC", color: "#7A4F00", "--d": ".3s" })}>HM</span>
                <span className="avatar" style={v({ background: "#DDF5E9", color: "#0B6B47", "--d": ".6s" })}>BS</span>
                <span style={{ fontSize: 14, color: "#55615C", marginLeft: 6 }}>3 in line for the camera</span>
              </div>
              <h3>Waitlist</h3>
              <p>Join the line for something that is out. The next person hears the moment it is returned.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="wrap">
        <div className="cta">
          <div className="copy reveal">
            <span className="kicker">Takes about a minute</span>
            <h2 className="h2" style={{ color: "#F5F3EC" }}>
              That charger you lent in September? <span style={{ color: "#3DDC97" }}>Get it back.</span>
            </h2>
            <div className="cta-row">
              <a className="btn btn-mint" href={links.newItem}>List your first item</a>
              <a className="btn btn-ghost" href={links.board}>Browse the board</a>
            </div>
          </div>
          <div className="art">
            <span className="stamp reveal-stamp">Returned<small>ON TIME · 21 DEC</small></span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-in">
            <a className="logo" href={sections.top} style={{ color: "#0C2621" }}>
              <LogoMark size={32} tone="ink" />
              <span className="logo-word">Borrow<b>Board</b></span>
            </a>
            <nav aria-label="Footer">
              <a href={sections.watch}>Watch</a>
              <a href={sections.ledger}>Who has what</a>
              <a href={sections.how}>How it works</a>
              <a href={sections.board}>The board</a>
              <a href={links.login}>Log in</a>
            </nav>
            <span>Built for TechX AI 2026 · Vibe Coding Challenge</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
