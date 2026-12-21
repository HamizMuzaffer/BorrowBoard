import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { appear, after, pop, SceneFade, sec, EASE } from "../lib";
import { AppPage, BrowserFrame, WhoPill } from "../ui";
import { ALI, SARA } from "../data";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Sum: React.FC<{ n: number; label: string; late?: boolean }> = ({ n, label, late }) => (
  <span className={`sum${late ? " late" : ""}`}>
    <b>{n}</b> {label}
  </span>
);

/** My Stuff (app/(app)/my-stuff/page.tsx) for the lender or the borrower. */
const MyStuff: React.FC<{ who: "ali" | "sara"; late: boolean; flash?: number }> = ({ who, late, flash = 0 }) => {
  const ali = who === "ali";
  const lateRow = (
    <li className="row late" style={{ boxShadow: flash ? `0 0 0 ${6 * flash}px rgba(217,58,64,${0.35 * flash})` : undefined }}>
      <div className="grow">
        <span className="t row-link">TI-84 Plus calculator</span>
        <div className="s">
          {ali ? "With Sara Khan" : "You borrowed it from Ali Raza"} · 2 days overdue (was due 24 Dec)
        </div>
      </div>
      <div className="acts">
        {ali ? <span className="btn btn-sm btn-ink">Mark returned</span> : <span className="tag-note">Give it back to Ali Raza</span>}
      </div>
    </li>
  );
  return (
    <section>
      <div className="page-head">
        <div>
          <span className="label">My Stuff</span>
          <h1 className="h2">Lent, borrowed and running late</h1>
        </div>
      </div>
      <div className="summary">
        <Sum n={ali ? 1 : 0} label="lent out" />
        <Sum n={ali ? 0 : 1} label="borrowed" />
        <Sum n={late ? 1 : 0} label="overdue" late={late} />
        <Sum n={0} label="waiting on you" />
      </div>
      {late && (
        <div className="stuff-section late">
          <h2 className="box-title">
            Overdue <span className="count">1</span>
          </h2>
          <ul className="rows">{lateRow}</ul>
        </div>
      )}
      {ali ? (
        <>
          {!late && (
            <div className="stuff-section">
              <h2 className="box-title">
                Lent out <span className="count">1</span>
              </h2>
              <ul className="rows">
                <li className="row">
                  <div className="grow">
                    <span className="t row-link">TI-84 Plus calculator</span>
                    <div className="s">With Sara Khan · due 24 Dec</div>
                  </div>
                  <div className="acts">
                    <span className="btn btn-sm btn-ink">Mark returned</span>
                  </div>
                </li>
              </ul>
            </div>
          )}
          <div className="stuff-section">
            <h2 className="box-title">
              Requests waiting on you <span className="count">0</span>
            </h2>
            <p className="box-note">Nobody is waiting on you right now.</p>
          </div>
          <div className="stuff-section">
            <h2 className="box-title">
              Your items <span className="count">1</span>
            </h2>
            <ul className="rows">
              <li className={`row${late ? " late" : ""}`}>
                <div className="grow">
                  <span className="t row-link">TI-84 Plus calculator</span>
                  <div className="s">Electronics</div>
                </div>
                <span className={`badge st-${late ? "overdue" : "lent"}`}>{late ? "Overdue" : "Lent out"}</span>
              </li>
            </ul>
          </div>
        </>
      ) : (
        <div className="stuff-section">
          <h2 className="box-title">
            Requests waiting on you <span className="count">0</span>
          </h2>
          <p className="box-note">Nobody is waiting on you right now.</p>
        </div>
      )}
    </section>
  );
};

const DATES = ["21 Dec", "22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec"];

// "My Stuff keeps it all in one place… But here's the part we care about most.
//  Miss your return date… and it turns red. Overdue. For both of you, right at the top. No awkward texts needed."
export const Overdue: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = appear(frame, 0, 0.6);
  const late = after(frame, 9.76);
  const flash = interpolate(frame, [sec(11.2), sec(11.45), sec(12.2)], [0, 1, 0.3], clamp);
  const split = appear(frame, 12.4, 0.7);
  const day = DATES[Math.max(0, Math.min(DATES.length - 1, Math.floor((frame - sec(8.46)) / 7) + 1))];
  const dayShown = frame < sec(8.46) ? DATES[0] : day;
  // Camera: gentle push in on the lent row when "here's the part we care about most".
  const zoom = interpolate(frame, [sec(5.9), sec(7.2), sec(11.8), sec(12.4)], [1, 1.08, 1.08, 1], { ...clamp, easing: EASE });
  const strike = appear(frame, 15.0, 0.5);

  return (
    <SceneFade frame={frame}>
      {/* today's date, ticking forward */}
      <div
        style={{
          position: "absolute",
          right: 430,
          top: 46,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 22px",
          borderRadius: 16,
          background: late ? "#D93A40" : "#12352E",
          border: "1.5px solid #1B4A40",
          color: "#F5F3EC",
          font: "500 26px var(--f-mono)",
          opacity: appear(frame, 0.3, 0.4) * (1 - split),
          transform: `scale(${1 + 0.12 * interpolate(frame % 7, [0, 3, 6], [0, 1, 0]) * (frame > sec(8.46) && frame < sec(9.7) ? 1 : 0)})`,
        }}
      >
        TODAY <b style={{ font: "800 34px var(--f-display)" }}>{dayShown}</b>
      </div>

      {/* ---------- one screen: Ali's My Stuff ---------- */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - split }}>
        <WhoPill person={ALI} role="lent it out" color="#F2D58C" style={{ left: 180, top: 52, opacity: appear(frame, 0.2, 0.4) }} />
        <BrowserFrame
          url="borrowboard / my-stuff"
          width={1560}
          height={900}
          zoom={1.22}
          style={{ left: 180, top: 140, transform: `translateY(${(1 - enter) * 120}px)`, opacity: enter }}
        >
          <div style={{ height: "100%", transform: `scale(${zoom})`, transformOrigin: "50% 50%" }}>
            <AppPage user={ALI} active="stuff">
              <MyStuff who="ali" late={late} flash={flash} />
            </AppPage>
          </div>
        </BrowserFrame>
      </div>

      {/* ---------- two screens: both of them see it ---------- */}
      <div style={{ position: "absolute", inset: 0, opacity: split }}>
        <WhoPill person={ALI} role="lender" color="#F2D58C" style={{ left: 70, top: 70 }} />
        <WhoPill person={SARA} role="borrower" style={{ left: 990, top: 70 }} />
        <BrowserFrame
          url="borrowboard / my-stuff"
          width={860}
          height={820}
          zoom={0.98}
          style={{ left: 70, top: 160, transform: `translateX(${(1 - split) * -80}px) rotate(-1deg)` }}
        >
          <AppPage user={ALI} active="stuff">
            <MyStuff who="ali" late />
          </AppPage>
        </BrowserFrame>
        <BrowserFrame
          url="borrowboard / my-stuff"
          width={860}
          height={820}
          zoom={0.98}
          style={{ left: 990, top: 160, transform: `translateX(${(1 - split) * 80}px) rotate(1deg)` }}
        >
          <AppPage user={SARA} active="stuff">
            <MyStuff who="sara" late />
          </AppPage>
        </BrowserFrame>

        {/* "No awkward texts needed." */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 70,
            transform: `translateX(-50%) scale(${0.6 + 0.4 * pop(frame, 14.6)}) rotate(-2deg)`,
            opacity: appear(frame, 14.6, 0.3),
            padding: "22px 34px",
            borderRadius: "26px 26px 26px 6px",
            background: "#fff",
            font: "500 34px var(--f-body)",
            color: "#55615C",
            boxShadow: "0 30px 60px -20px rgba(0,0,0,.6)",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ position: "relative" }}>
            hey… sorry to ask, but do you still have my calculator?
            <span
              style={{
                position: "absolute",
                left: -6,
                right: -6,
                top: "52%",
                height: 5,
                borderRadius: 3,
                background: "#D93A40",
                transformOrigin: "left",
                transform: `scaleX(${strike})`,
              }}
            />
          </span>
        </div>
      </div>
    </SceneFade>
  );
};
