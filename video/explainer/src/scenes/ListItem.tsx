import React from "react";
import { useCurrentFrame } from "remotion";
import { appear, typed, after, SceneFade, sec } from "../lib";
import { AppPage, BrowserFrame, LogoMark, Press, WhoPill } from "../ui";
import { ALI, CATEGORIES } from "../data";
import { interpolate } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// "You sign up with your name, and you're in. Got something to lend?
//  Give it a name, pick a category… and it's on the board. That's it."
export const ListItem: React.FC = () => {
  const frame = useCurrentFrame();
  const swap = appear(frame, 3.45, 0.3); // sign-up → list an item
  const enter = appear(frame, 0, 0.6);

  const name = typed(frame, "Ali Raza", 0.35, 12);
  const email = typed(frame, "ali@campus.edu", 1.2, 22);
  const pw = "•".repeat(Math.max(0, Math.min(8, Math.floor((frame - sec(1.95)) / 2))));

  const item = typed(frame, "TI-84 Plus calculator", 3.9, 17);
  const picked = after(frame, 5.55);
  const notes = typed(frame, "Graphing calculator, comes with its case.", 6.0, 34);

  return (
    <SceneFade frame={frame} bg="#0C2621">
      <WhoPill
        person={ALI}
        role={swap < 0.5 ? "signing up" : "listing an item"}
        style={{ left: 180, top: 52, opacity: appear(frame, 0.2, 0.4) }}
      />
      <BrowserFrame
        url={swap < 0.5 ? "borrowboard / signup" : "borrowboard / items / new"}
        width={1560}
        height={900}
        zoom={1.25}
        style={{ left: 180, top: 140, transform: `translateY(${(1 - enter) * 120}px)`, opacity: enter }}
      >
        {/* ---------- sign-up page (app/(auth)) ---------- */}
        <div className="bb auth" style={{ minHeight: "100%", height: "100%", opacity: 1 - swap, position: "absolute", inset: 0 }}>
          <aside className="auth-side">
            <span className="logo" style={{ color: "#F5F3EC" }}>
              <LogoMark />
              <span className="logo-word">
                Borrow<b>Board</b>
              </span>
            </span>
            <div className="auth-pitch">
              <span className="kicker">The campus lending board</span>
              <p className="auth-quote">
                Lend it. Track it. <span>Get it back.</span>
              </p>
            </div>
            <span className="stamp auth-stamp">
              Returned<small>ON TIME</small>
            </span>
          </aside>
          <main className="auth-main">
            <div className="auth-card">
              <span className="label">Join the board</span>
              <h1 className="h2">Create an account</h1>
              <div className="auth-form" style={{ marginTop: 20, gap: 14 }}>
                <div className="field">
                  <label>Your name</label>
                  <Press frame={frame} from={0.15} until={1.15} block>
                    <input readOnly value={name} style={{ width: "100%" }} />
                  </Press>
                </div>
                <div className="field">
                  <label>Email</label>
                  <input readOnly value={email} />
                </div>
                <div className="field">
                  <label>Password</label>
                  <input readOnly value={pw} />
                </div>
                <Press frame={frame} from={2.0} press={2.4} block>
                  <span className="btn btn-mint auth-submit" style={{ width: "100%" }}>
                    {after(frame, 2.5) ? "Creating account…" : "Create account"}
                  </span>
                </Press>
              </div>
            </div>
          </main>
        </div>

        {/* ---------- list an item (app/(app)/items/new) ---------- */}
        <div style={{ position: "absolute", inset: 0, opacity: swap }}>
          <AppPage user={ALI} active="new">
            <section className="narrow" style={{ maxWidth: 640 }}>
              <span className="label">List an item</span>
              <h1 className="h2">What can you lend?</h1>
              <p className="app-sub">It goes on the board straight away. You can edit or remove it whenever you like.</p>
              <div className="auth-form item-form">
                <div className="field">
                  <label>Item name</label>
                  <Press frame={frame} from={3.75} until={5.3} block>
                    <div className="field" style={{ gap: 0 }}>
                      <input readOnly value={item} placeholder="e.g. TI-84 Plus calculator" />
                    </div>
                  </Press>
                </div>
                <div className="field">
                  <label>Category</label>
                  <Press frame={frame} from={5.2} press={5.5} until={6.1} block>
                    <div className="field" style={{ gap: 0 }}>
                      <select value={picked ? "Electronics" : ""} onChange={() => undefined} style={{ width: "100%", color: picked ? undefined : "#55615C" }}>
                        <option value="">Pick a category</option>
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </Press>
                </div>
                <div className="field">
                  <label>
                    Notes <span className="opt">(optional)</span>
                  </label>
                  <textarea readOnly rows={2} value={notes} placeholder="Condition, what's included, where to collect it" style={{ minHeight: 70 }} />
                </div>
                <div className="form-actions">
                  <Press frame={frame} from={6.7} press={7.15}>
                    <span
                      className="btn btn-mint"
                      style={{
                        boxShadow: `0 4px 0 #23A973, 0 0 0 ${interpolate(frame, [sec(7.2), sec(7.6), sec(8.3)], [0, 10, 0], clamp)}px rgba(61,220,151,.35)`,
                      }}
                    >
                      {after(frame, 7.25) ? "On the board ✓" : "Put it on the board"}
                    </span>
                  </Press>
                  <span className="btn btn-line">Cancel</span>
                </div>
              </div>
            </section>
          </AppPage>
        </div>
      </BrowserFrame>
    </SceneFade>
  );
};
