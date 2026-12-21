import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FPS, SCENES } from "./timing";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const clockText = (secondsLeft: number) => {
  const s = Math.max(0, Math.round(secondsLeft));
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
};

/**
 * The 3-hour clock in the corner. It starts where the intro's clock left off
 * and runs down through the build, reaching 00:04:59 just as the
 * "And all of this… in three hours" scene takes over and finishes it.
 */
export const ClockPill: React.FC = () => {
  const frame = useCurrentFrame(); // frames since the problem scene started
  const start = SCENES.problem;
  const end = SCENES.hours;
  const t = frame / FPS + start;
  const left = interpolate(t, [start, end], [3 * 3600 - 6, 299], clamp);
  const fade = interpolate(frame, [0, 12, (end - start) * FPS - 10, (end - start) * FPS], [0, 1, 1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        right: 70,
        top: 46,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 18px",
        borderRadius: 14,
        background: "#0C2621",
        border: "1.5px solid #1B4A40",
        boxShadow: "0 10px 30px -12px rgba(0,0,0,.6)",
        opacity: fade,
        zIndex: 20,
      }}
    >
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#D93A40", opacity: Math.floor(frame / 15) % 2 ? 0.3 : 1 }} />
      <span style={{ font: "500 15px var(--f-mono)", color: "#8FF0C4", letterSpacing: ".14em" }}>TIME LEFT</span>
      <span style={{ font: "500 28px var(--f-mono)", color: "#F5F3EC" }}>{clockText(left)}</span>
    </div>
  );
};
