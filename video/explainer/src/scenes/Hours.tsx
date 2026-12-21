import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { appear, pop, SceneFade, sec, EASE } from "../lib";
import { ItemTag, LogoMark } from "../ui";
import { BOARD, CATEGORIES } from "../data";
import { clockText } from "../Clock";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Card: React.FC<{ frame: number; at: number; title: string; n: number; children: React.ReactNode; shrink: number }> = ({
  frame,
  at,
  title,
  n,
  children,
  shrink,
}) => {
  const p = pop(frame, at, 0.6);
  const tilt = [-2.2, 1.2, -1][n];
  return (
    <div
      style={{
        width: 470,
        height: 470,
        background: "#FFFDF7",
        borderRadius: 26,
        padding: 26,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        boxShadow: "0 50px 80px -40px rgba(0,0,0,.7)",
        opacity: Math.min(1, p * 2),
        transform: `translateY(${(1 - p) * 220}px) rotate(${tilt + (1 - p) * 8}deg) scale(${1 - shrink * 0.12})`,
      }}
    >
      <div style={{ flex: 1, borderRadius: 16, overflow: "hidden", position: "relative" }}>{children}</div>
      <div style={{ font: "800 38px/1.1 var(--f-display)", letterSpacing: "-.02em", color: "#0C2621" }}>{title}</div>
    </div>
  );
};

const Rule: React.FC<{ frame: number; at: number; text: string }> = ({ frame, at, text }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 14px",
      borderRadius: 12,
      background: "#fff",
      border: "1px solid #E0DACB",
      font: "600 21px var(--f-body)",
      color: "#14201D",
      opacity: appear(frame, at, 0.35),
      transform: `translateX(${(1 - appear(frame, at, 0.45)) * 30}px)`,
    }}
  >
    <span
      style={{
        width: 30,
        height: 30,
        borderRadius: 9,
        background: "#3DDC97",
        display: "grid",
        placeItems: "center",
        font: "800 18px var(--f-body)",
        color: "#0C2621",
        flex: "none",
        transform: `scale(${pop(frame, at + 0.1)})`,
      }}
    >
      ✓
    </span>
    {text}
  </div>
);

// "And all of this… in three hours. A full landing page. Real accounts. A live database where the
//  rules can't be broken: one loan per item, and every status worked out from the requests, so the
//  board never lies. And yes… it works on your phone, too."
export const Hours: React.FC = () => {
  const frame = useCurrentFrame();
  // The big clock runs out as "in three hours" lands.
  const left = Math.round(interpolate(frame, [0, sec(2.4)], [299, 0], { ...clamp, easing: EASE }));
  const done = frame >= sec(2.4);
  const clockOut = appear(frame, 2.95, 0.4);
  const phone = appear(frame, 14.2, 0.7);

  return (
    <SceneFade frame={frame}>
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(143,240,196,.08) 1.4px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* the clock */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: 1 - clockOut, transform: `scale(${1 - clockOut * 0.2})` }}>
        <div
          style={{
            font: "500 200px/1 var(--f-mono)",
            color: done ? "#0C2621" : "#F5F3EC",
            background: done ? "#3DDC97" : "transparent",
            borderRadius: 36,
            padding: "26px 54px",
            transform: `scale(${done ? interpolate(frame, [sec(2.4), sec(2.6), sec(2.9)], [1.12, 0.97, 1], clamp) : 1})`,
          }}
        >
          {clockText(left)}
        </div>
        <div
          style={{
            marginTop: 40,
            font: "600 92px/1 var(--f-hand)",
            color: "#8FF0C4",
            opacity: appear(frame, 1.2, 0.5),
            transform: "rotate(-3deg)",
          }}
        >
          all of this, in three hours
        </div>
      </AbsoluteFill>

      {/* what we built */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          gap: 40,
          transform: `translateX(${-phone * 250}px) scale(${1 - phone * 0.22})`,
        }}
      >
        <Card frame={frame} at={3.07} n={0} title="A full landing page" shrink={0}>
          <div style={{ position: "absolute", inset: 0, background: "#0C2621", padding: "22px 22px", color: "#F5F3EC" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <LogoMark size={28} />
              <span style={{ font: "800 18px var(--f-display)" }}>
                Borrow<span style={{ color: "#3DDC97" }}>Board</span>
              </span>
            </div>
            <div style={{ font: "800 38px/0.98 var(--f-display)", letterSpacing: "-.04em", marginTop: 28 }}>
              Lend it.
              <br />
              Track it.
              <br />
              <span style={{ color: "#3DDC97" }}>Get it back.</span>
            </div>
            <span className="btn btn-mint btn-sm" style={{ marginTop: 22, fontSize: 14, minHeight: 38 }}>
              Start lending
            </span>
            <div
              style={{
                position: "absolute",
                right: 18,
                top: 120,
                width: 120,
                height: 150,
                background: "#FBF6E6",
                borderRadius: 6,
                transform: "rotate(4deg)",
                backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 21px, #E6DDC3 21px 22px)",
              }}
            />
          </div>
        </Card>
        <Card frame={frame} at={4.45} n={1} title="Real accounts" shrink={0}>
          <div className="bb" style={{ position: "absolute", inset: 0, background: "#F5F3EC", padding: 22 }}>
            <span className="label">Welcome back</span>
            <div style={{ font: "800 34px var(--f-display)", letterSpacing: "-.03em", marginTop: 6 }}>Log in</div>
            <div className="field" style={{ marginTop: 16 }}>
              <label>Email</label>
              <input readOnly value="sara@campus.edu" />
            </div>
            <div className="field" style={{ marginTop: 10 }}>
              <label>Password</label>
              <input readOnly value="••••••••" />
            </div>
          </div>
        </Card>
        <Card frame={frame} at={5.6} n={2} title="A live database" shrink={0}>
          <div style={{ position: "absolute", inset: 0, background: "#EAE4D3", padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ font: "500 15px var(--f-mono)", color: "#0E7A55", marginBottom: 2 }}>rules it can&apos;t break</div>
            <Rule frame={frame} at={8.2} text="One loan per item" />
            <Rule frame={frame} at={9.5} text="Status worked out from requests" />
            <Rule frame={frame} at={11.6} text="The board never lies" />
          </div>
        </Card>
      </AbsoluteFill>

      {/* "…it works on your phone, too." */}
      <div
        style={{
          position: "absolute",
          right: 190,
          top: 90,
          width: 430,
          height: 900,
          borderRadius: 58,
          background: "#05140F",
          padding: 14,
          boxShadow: "0 60px 100px -40px rgba(0,0,0,.8), 0 0 0 2px #1B4A40",
          opacity: phone,
          transform: `translateY(${(1 - phone) * 300}px) rotate(${3 - phone * 1}deg)`,
        }}
      >
        <div className="bb app" style={{ width: "100%", height: "100%", minHeight: 0, borderRadius: 46, overflow: "hidden", position: "relative" }}>
          <div className="appbar" style={{ padding: "40px 20px 12px", display: "flex", alignItems: "center", gap: 10, position: "relative", zIndex: 2 }}>
            <LogoMark size={30} />
            <span className="logo-word" style={{ fontSize: 20, color: "#F5F3EC" }}>
              Borrow<b>Board</b>
            </span>
            <span className="avatar" style={{ marginLeft: "auto", width: 36, height: 36, fontSize: 13, background: "#3DDC97", color: "#0C2621", border: 0 }}>
              SK
            </span>
          </div>
          <div style={{ padding: "18px 18px 0", transform: `translateY(${-interpolate(frame, [sec(15.2), sec(17)], [0, 150], { ...clamp, easing: EASE })}px)` }}>
            <span className="label">The board</span>
            <div style={{ font: "800 30px/1.05 var(--f-display)", letterSpacing: "-.03em", marginTop: 6 }}>Everything you can borrow</div>
            <div className="search" style={{ marginTop: 14, minHeight: 44 }}>
              <span style={{ font: "500 15px var(--f-body)", color: "#55615C" }}>Search by name</span>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 10, overflow: "hidden" }}>
              {["All", ...CATEGORIES].slice(0, 4).map((c, i) => (
                <span key={c} className={i === 0 ? "chip on" : "chip"} style={{ flex: "none", minHeight: 38, padding: "0 14px" }}>
                  {c}
                </span>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 18,
                marginTop: 22,
              }}
            >
              {BOARD.slice(0, 3).map((c, n) => (
                <ItemTag key={c.id} c={c} n={n} frame={frame} />
              ))}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 84,
              background: "rgba(12,38,33,.97)",
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              color: "#B9C8C2",
              font: "600 12px var(--f-body)",
            }}
          >
            <span style={{ color: "#3DDC97" }}>Board</span>
            <span
              style={{
                width: 54,
                height: 54,
                marginTop: -30,
                borderRadius: 18,
                background: "#3DDC97",
                color: "#0C2621",
                display: "grid",
                placeItems: "center",
                font: "800 30px var(--f-body)",
                boxShadow: "0 4px 0 #23A973",
              }}
            >
              +
            </span>
            <span>My Stuff</span>
          </div>
        </div>
      </div>
    </SceneFade>
  );
};

