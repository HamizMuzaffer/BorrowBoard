import React from "react";
import { Easing, interpolate } from "remotion";
import { FPS } from "./timing";

export const sec = (s: number) => Math.round(s * FPS);
export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 → 1 between `start` and `start + dur` seconds (eased). */
export const appear = (frame: number, start: number, dur = 0.5) =>
  interpolate(frame, [sec(start), sec(start + dur)], [0, 1], { ...clamp, easing: EASE });

/** A springy 0 → ~1.05 → 1 entrance starting at `start` seconds. */
export const pop = (frame: number, start: number, dur = 0.55) =>
  interpolate(frame, [sec(start), sec(start + dur)], [0, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 11, stiffness: 140, mass: 0.8 }),
  });

/** Is the scene past `t` seconds? */
export const after = (frame: number, t: number) => frame >= sec(t);

/** Text typed out from `start` seconds at `cps` characters a second. */
export const typed = (frame: number, text: string, start: number, cps = 16) => {
  const n = Math.floor(((frame - sec(start)) / FPS) * cps);
  return text.slice(0, Math.max(0, Math.min(text.length, n)));
};

/** A blinking text caret, shown while `on`. */
export const Caret: React.FC<{ frame: number; on: boolean }> = ({ frame, on }) =>
  on ? (
    <span
      style={{
        display: "inline-block",
        width: 2,
        height: "1.1em",
        marginLeft: 1,
        verticalAlign: "text-bottom",
        background: "#0C2621",
        opacity: Math.floor(frame / 15) % 2 ? 0 : 1,
      }}
    />
  ) : null;

/** Scene wrapper: fades the whole scene in over its first frames. */
export const SceneFade: React.FC<{ frame: number; children: React.ReactNode; bg?: string; noFade?: boolean }> = ({
  frame,
  children,
  bg = "#0C2621",
  noFade,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: bg,
      overflow: "hidden",
      opacity: noFade ? 1 : interpolate(frame, [0, 12], [0, 1], clamp),
    }}
  >
    {children}
  </div>
);
