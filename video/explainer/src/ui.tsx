// Pieces of the BorrowBoard app UI, rebuilt with the app's own class names
// so they pick up app/globals.css and look exactly like the real pages.
import React from "react";
import { interpolate } from "remotion";
import { LogoMark } from "../../../components/Logo";
import { sec, EASE } from "./lib";
import { CATEGORY_TILE, STATUS_LABEL, type ItemStatus } from "./data";

export { LogoMark };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- browser window ---------- */

export const BrowserFrame: React.FC<{
  url: string;
  width: number;
  height: number;
  /** How much the page is zoomed (1.2 = the app at 120%). */
  zoom?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ url, width, height, zoom = 1.2, style, children }) => {
  const bar = 46;
  return (
    <div
      style={{
        position: "absolute",
        width,
        height,
        borderRadius: 18,
        overflow: "hidden",
        background: "#F5F3EC",
        boxShadow: "0 50px 90px -40px rgba(0,0,0,.65), 0 0 0 1px rgba(12,38,33,.12)",
        ...style,
      }}
    >
      <div
        style={{
          height: bar,
          background: "#E9E4D6",
          display: "flex",
          alignItems: "center",
          gap: 9,
          padding: "0 18px",
          borderBottom: "1px solid #D9D2BF",
        }}
      >
        {["#E5685F", "#E9B949", "#5DBE6B"].map((c) => (
          <span key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />
        ))}
        <div
          style={{
            marginLeft: 18,
            flex: 1,
            maxWidth: 560,
            height: 28,
            borderRadius: 9,
            background: "#FBF9F3",
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 12px",
            font: "500 14px var(--f-mono)",
            color: "#55615C",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#55615C" strokeWidth="2.6">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          {url}
        </div>
      </div>
      <div style={{ position: "relative", width, height: height - bar, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: width / zoom,
            height: (height - bar) / zoom,
            transform: `scale(${zoom})`,
            transformOrigin: "0 0",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

/* ---------- app shell (matches app/(app)/layout.tsx) ---------- */

export type Person = { name: string; initials: string };

export const AppPage: React.FC<{
  user: Person;
  active?: "board" | "new" | "stuff";
  children: React.ReactNode;
  scrollY?: number;
}> = ({ user, active, children, scrollY = 0 }) => (
  <div className="bb app" style={{ minHeight: "100%", height: "100%", overflow: "hidden" }}>
    <div style={{ transform: `translateY(${-scrollY}px)` }}>
      <header className="appbar">
        <div className="wrap appbar-in">
          <span className="logo" style={{ color: "#F5F3EC" }}>
            <LogoMark size={34} />
            <span className="logo-word">
              Borrow<b>Board</b>
            </span>
          </span>
          <nav className="appnav">
            <span className="appnav-link" aria-current={active === "board" ? "page" : undefined}>
              <span className="appnav-long">The board</span>
            </span>
            <span className="appnav-link" aria-current={active === "new" ? "page" : undefined}>
              <span className="appnav-long">List an item</span>
            </span>
            <span className="appnav-link" aria-current={active === "stuff" ? "page" : undefined}>
              <span className="appnav-long">My Stuff</span>
            </span>
          </nav>
          <div className="umenu">
            <span className="umenu-btn">
              <span className="avatar">{user.initials}</span>
              <span className="umenu-name">{user.name}</span>
              <svg className="umenu-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>
      </header>
      <main className="app-main">
        <div className="wrap">{children}</div>
      </main>
    </div>
  </div>
);

/* ---------- small parts ---------- */

export const Badge: React.FC<{ status: ItemStatus; style?: React.CSSProperties }> = ({ status, style }) => (
  <span className={`badge st-${status}`} style={style}>
    {STATUS_LABEL[status]}
  </span>
);

/** A badge that flips over (like a card) from one status to the next at `at` seconds. */
export const FlipBadge: React.FC<{ frame: number; from: ItemStatus; to: ItemStatus; at: number; big?: boolean }> = ({
  frame,
  from,
  to,
  at,
  big,
}) => {
  const p = interpolate(frame, [sec(at), sec(at + 0.4)], [0, 1], clamp);
  const showTo = p >= 0.5;
  const angle = showTo ? (1 - p) * 180 : p * 180;
  return (
    <span style={{ display: "inline-block", perspective: 400 }}>
      <span
        className={`badge st-${showTo ? to : from}`}
        style={{
          display: "inline-flex",
          transform: `rotateX(${angle}deg) scale(${1 + Math.sin(p * Math.PI) * 0.25})`,
          ...(big ? { fontSize: 15, padding: "7px 14px" } : {}),
        }}
      >
        {STATUS_LABEL[showTo ? to : from]}
      </span>
    </span>
  );
};

export type Card = {
  id: string;
  name: string;
  category: string;
  owner: string;
  status: ItemStatus;
  foot: string;
};

const TILTS = ["-1.2deg", "0.8deg", "-0.6deg", "1.3deg", "-0.9deg", "0.5deg", "-1deg", "0.9deg"];

/** One item tag on the board (matches components/lending/BoardClient.tsx). */
export const ItemTag: React.FC<{ c: Card; n: number; frame: number; enterAt?: number; glow?: number }> = ({
  c,
  n,
  frame,
  enterAt,
  glow = 0,
}) => {
  const tilt = TILTS[n % TILTS.length];
  const t = enterAt === undefined ? 1 : interpolate(frame, [sec(enterAt), sec(enterAt + 0.5)], [0, 1], { ...clamp, easing: EASE });
  const free = c.status === "available" || c.status === "requested";
  return (
    <div
      className={"itag" + (free ? " free" : "") + (c.status === "overdue" ? " late" : "")}
      style={
        {
          "--r": tilt,
          opacity: t,
          transform: `translateY(${(1 - t) * 18}px) rotate(calc(${tilt} * ${1 + (1 - t) * 3}))`,
          boxShadow: glow
            ? `0 0 0 ${4 * glow}px rgba(61,220,151,${0.9 * glow}), 0 18px 30px -24px rgba(12,38,33,.5)`
            : undefined,
        } as React.CSSProperties
      }
    >
      <div className="itag-top">
        <div className="itag-icon" style={{ background: CATEGORY_TILE[c.category] ?? CATEGORY_TILE.Other }}>
          <span className="itag-letter">{c.category[0]}</span>
        </div>
        <Badge status={c.status} />
      </div>
      <div>
        <div className="itag-name">{c.name}</div>
        <div className="itag-meta">
          {c.category} · from {c.owner}
        </div>
      </div>
      <div className="itag-foot">
        <span className="m">{c.foot}</span>
        <span className="itag-go">→</span>
      </div>
    </div>
  );
};

/**
 * Wraps something the viewer should look at, such as a button or a field:
 * a mouse pointer glides in, a mint ring shows the focus, and the element
 * dips when it is "clicked" at `press` seconds. No sound.
 */
export const Press: React.FC<{
  frame: number;
  from: number;
  press?: number;
  until?: number;
  block?: boolean;
  children: React.ReactNode;
}> = ({ frame, from, press, until, block, children }) => {
  const shown = interpolate(frame, [sec(from), sec(from + 0.35)], [0, 1], clamp);
  const gone = until === undefined ? 0 : interpolate(frame, [sec(until), sec(until + 0.3)], [0, 1], clamp);
  const vis = shown * (1 - gone);
  const dip =
    press === undefined
      ? 0
      : interpolate(frame, [sec(press), sec(press + 0.08), sec(press + 0.22)], [0, 1, 0], clamp);
  const ring = press === undefined ? 0 : interpolate(frame, [sec(press), sec(press + 0.5)], [0, 1], clamp);
  const glide = interpolate(frame, [sec(from), sec(from + 0.45)], [1, 0], { ...clamp, easing: EASE });
  return (
    <span style={{ position: "relative", display: block ? "block" : "inline-block" }}>
      <span
        style={{
          display: block ? "block" : "inline-block",
          transform: `scale(${1 - dip * 0.05})`,
          borderRadius: 16,
          boxShadow: vis ? `0 0 0 ${4 * vis}px rgba(61,220,151,${0.55 * vis})` : undefined,
        }}
      >
        {children}
      </span>
      {ring > 0 && ring < 1 && (
        <span
          style={{
            position: "absolute",
            right: 18 - 20 * ring,
            bottom: 8 - 20 * ring,
            width: 40 * ring + 10,
            height: 40 * ring + 10,
            borderRadius: "50%",
            border: "3px solid #3DDC97",
            opacity: 1 - ring,
            pointerEvents: "none",
          }}
        />
      )}
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          right: 4 - glide * 70,
          bottom: -14 - glide * 50,
          opacity: vis,
          filter: "drop-shadow(0 3px 4px rgba(0,0,0,.35))",
          transform: `scale(${1 - dip * 0.15})`,
          zIndex: 5,
        }}
      >
        <path d="M4 2l15 9.5-6.6 1.4 3.9 7.3-2.7 1.4-3.9-7.3L4 19z" fill="#fff" stroke="#0C2621" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </span>
  );
};

/** "Signed in as …" label shown above a browser window. */
export const WhoPill: React.FC<{ person: Person; role: string; color?: string; style?: React.CSSProperties }> = ({
  person,
  role,
  color = "#3DDC97",
  style,
}) => (
  <div
    style={{
      position: "absolute",
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "8px 22px 8px 8px",
      borderRadius: 999,
      background: "#12352E",
      border: "1.5px solid #1B4A40",
      color: "#F5F3EC",
      font: "600 24px var(--f-body)",
      ...style,
    }}
  >
    <span
      style={{
        width: 46,
        height: 46,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        background: color,
        color: "#0C2621",
        font: "700 18px var(--f-body)",
      }}
    >
      {person.initials}
    </span>
    {person.name}
    <span style={{ font: "500 18px var(--f-mono)", color: "#8FF0C4" }}>{role}</span>
  </div>
);

/** The manila luggage tag from the landing page. */
export const ManilaTag: React.FC<{ name: string; meta: string; style?: React.CSSProperties }> = ({ name, meta, style }) => (
  <div
    style={{
      position: "absolute",
      background: "#F2D58C",
      color: "#6B4E12",
      padding: "26px 34px 26px 70px",
      clipPath: "polygon(38px 0,100% 0,100% 100%,38px 100%,0 50%)",
      filter: "drop-shadow(0 18px 22px rgba(0,0,0,.25))",
      transformOrigin: "26px 50%",
      ...style,
    }}
  >
    <span
      style={{
        position: "absolute",
        left: 20,
        top: "50%",
        width: 18,
        height: 18,
        marginTop: -9,
        borderRadius: "50%",
        background: "#0C2621",
        boxShadow: "inset 0 0 0 3px #C9A95A",
      }}
    />
    <div style={{ font: "800 40px/1.1 var(--f-display)", color: "#0C2621", whiteSpace: "nowrap" }}>{name}</div>
    <div style={{ font: "500 22px/1.5 var(--f-mono)", marginTop: 8, whiteSpace: "nowrap" }}>{meta}</div>
  </div>
);

/** The rubber stamp from the landing page, slammed down at `at` seconds. */
export const Stamp: React.FC<{
  frame: number;
  at: number;
  text: string;
  small?: string;
  color?: string;
  size?: number;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ frame, at, text, small, color = "#D93A40", size = 90, rotate = -12, style }) => {
  const p = interpolate(frame, [sec(at), sec(at + 0.3)], [0, 1], clamp);
  if (p <= 0) return null;
  const scale = interpolate(p, [0, 0.6, 1], [2.4, 0.94, 1]);
  const r = interpolate(p, [0, 0.6, 1], [rotate - 8, rotate + 1, rotate]);
  return (
    <div
      style={{
        position: "absolute",
        font: `800 ${size}px/1 var(--f-display)`,
        letterSpacing: ".08em",
        textTransform: "uppercase",
        color,
        border: `${Math.max(5, size / 14)}px solid currentColor`,
        borderRadius: 14,
        padding: `${size * 0.22}px ${size * 0.36}px`,
        opacity: Math.min(1, p * 1.8) * 0.95,
        transform: `scale(${scale}) rotate(${r}deg)`,
        textAlign: "center",
        ...style,
      }}
    >
      {text}
      {small && (
        <small style={{ display: "block", font: `500 ${size * 0.26}px/1.4 var(--f-mono)`, letterSpacing: ".06em", marginTop: 6 }}>
          {small}
        </small>
      )}
    </div>
  );
};

/** A small screen shake for `dur` seconds after `at`. */
export const shake = (frame: number, at: number, dur = 0.2, px = 5) => {
  const f = frame - sec(at);
  if (f < 0 || f > sec(dur)) return "translate(0px,0px)";
  const k = 1 - f / sec(dur);
  return `translate(${Math.sin(f * 2.3) * px * k}px, ${Math.cos(f * 1.7) * px * k}px)`;
};
