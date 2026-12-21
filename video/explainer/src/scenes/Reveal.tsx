import React from "react";
import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { appear, pop, sec, EASE, SceneFade } from "../lib";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** The BorrowBoard mark (components/Logo.tsx), drawn on stroke by stroke. */
export const DrawnLogo: React.FC<{ frame: number; at: number; size: number }> = ({ frame, at, size }) => {
  const box = pop(frame, at, 0.6);
  const line = interpolate(frame, [sec(at + 0.2), sec(at + 0.9)], [0, 1], { ...clamp, easing: EASE });
  const arrow = interpolate(frame, [sec(at + 0.8), sec(at + 1.1)], [0, 1], { ...clamp, easing: EASE });
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={{ transform: `scale(${box}) rotate(${(1 - box) * -40}deg)`, overflow: "visible" }}
    >
      <rect width="40" height="40" rx="11" fill="#3DDC97" />
      <path
        d="M14 9v21h7.5a6.5 6.5 0 0 0 0-13H18.5"
        fill="none"
        stroke="#0C2621"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - line}
      />
      <path
        d="M21.5 13.5 18 17l3.5 3.5"
        fill="none"
        stroke="#0C2621"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - arrow}
      />
    </svg>
  );
};

export const Tagline: React.FC<{ frame: number; at: [number, number, number]; size: number }> = ({ frame, at, size }) => (
  <div style={{ display: "flex", gap: size * 0.32, font: `800 ${size}px/1 var(--f-display)`, letterSpacing: "-.03em" }}>
    {["Lend it.", "Track it.", "Get it back."].map((w, i) => (
      <span
        key={w}
        style={{
          color: i === 2 ? "#3DDC97" : "#F5F3EC",
          opacity: appear(frame, at[i], 0.35),
          transform: `translateY(${(1 - appear(frame, at[i], 0.45)) * 40}px)`,
          display: "inline-block",
        }}
      >
        {w}
      </span>
    ))}
  </div>
);

// "So we built one. This is BorrowBoard. Lend it. Track it. Get it back."
export const Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const built = appear(frame, 0.05, 0.4) * (1 - appear(frame, 1.15, 0.3));
  return (
    <SceneFade frame={frame}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Interactive.Div
          name="So we built one"
          style={{
            position: "absolute",
            font: "800 130px/1 var(--f-display)",
            letterSpacing: "-.04em",
            color: "#F5F3EC",
            opacity: built,
            scale: interpolate(frame, [0, sec(1.4)], [0.94, 1.04], clamp),
          }}
        >
          So we built one.
        </Interactive.Div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 70 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
            <DrawnLogo frame={frame} at={1.42} size={190} />
            <div
              style={{
                font: "800 170px/1 var(--f-display)",
                letterSpacing: "-.04em",
                color: "#F5F3EC",
                opacity: appear(frame, 1.75, 0.4),
                clipPath: `inset(0 ${100 - appear(frame, 1.75, 0.7) * 100}% 0 0)`,
              }}
            >
              Borrow<span style={{ color: "#3DDC97" }}>Board</span>
            </div>
          </div>
          <Tagline frame={frame} at={[3.36, 4.16, 5.02]} size={84} />
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
