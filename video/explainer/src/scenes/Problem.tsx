import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { appear, pop, sec, SceneFade } from "../lib";
import { ManilaTag } from "../ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const swing = (frame: number, at: number, rest: number) =>
  interpolate(frame, [sec(at), sec(at + 0.35), sec(at + 0.8), sec(at + 1.4), sec(at + 2.4)], [-40, rest + 9, rest - 4, rest + 1.5, rest], clamp);

const Bubble: React.FC<{ frame: number; at: number; text: string; mine?: boolean; style: React.CSSProperties }> = ({
  frame,
  at,
  text,
  mine,
  style,
}) => {
  const p = pop(frame, at, 0.5);
  return (
    <div
      style={{
        position: "absolute",
        maxWidth: 620,
        padding: "20px 28px",
        borderRadius: mine ? "26px 26px 6px 26px" : "26px 26px 26px 6px",
        background: mine ? "#DDF5E9" : "#fff",
        color: "#14201D",
        font: "500 34px/1.3 var(--f-body)",
        boxShadow: "0 20px 40px -24px rgba(12,38,33,.6)",
        opacity: Math.min(1, p * 2),
        transform: `scale(${0.6 + 0.4 * p})`,
        transformOrigin: mine ? "100% 100%" : "0% 100%",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

const DAYS = ["FRI", "SAT", "SUN", "MON", "TUE", "WED"];

// "Think about it. A calculator… A lab coat. A tent… Someone says 'I'll bring it back Friday.'
//  Friday comes… and goes. On campus, lending runs on memory and group chats. And memory… isn't a great system."
export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const chat = appear(frame, 14.2, 0.5); // tags step back when the group chat floods in
  const blur = appear(frame, 17.6, 0.8); // "And memory…"
  const dayIdx = Math.min(DAYS.length - 1, Math.max(0, Math.floor((frame - sec(12.95)) / 7)));
  const gone = frame >= sec(12.95);

  return (
    <SceneFade frame={frame} bg="#F5F3EC">
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(12,38,33,.08) 1.4px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* things that were lent out */}
      <AbsoluteFill style={{ filter: `blur(${blur * 10}px)`, opacity: 1 - blur * 0.55 }}>
        <div style={{ opacity: 1 - chat * 0.65, transform: `scale(${1 - chat * 0.06})`, transformOrigin: "20% 50%" }}>
          <ManilaTag
            name="TI-84 calculator"
            meta="lent before midterms"
            style={{ left: 130, top: 170, opacity: appear(frame, 1.0, 0.3), transform: `rotate(${swing(frame, 1.0, -3)}deg)` }}
          />
          <ManilaTag
            name="Lab coat"
            meta="lent in week 3"
            style={{ left: 250, top: 420, opacity: appear(frame, 4.5, 0.3), transform: `rotate(${swing(frame, 4.5, 2)}deg)` }}
          />
          <ManilaTag
            name="Camping tent"
            meta="for one weekend trip"
            style={{ left: 150, top: 670, opacity: appear(frame, 5.7, 0.3), transform: `rotate(${swing(frame, 5.7, -1.5)}deg)` }}
          />
        </div>

        {/* "I'll bring it back Friday." */}
        <Bubble frame={frame} at={8.3} text="I'll bring it back Friday 👍" style={{ right: 170, top: 190 }} />

        {/* the calendar: Friday comes… and goes */}
        <div
          style={{
            position: "absolute",
            right: 300,
            top: 360,
            width: 300,
            borderRadius: 26,
            overflow: "hidden",
            background: "#fff",
            boxShadow: "0 30px 60px -30px rgba(12,38,33,.6)",
            opacity: appear(frame, 10.9, 0.4) * (1 - chat * 0.6),
            transform: `rotate(${3 - chat * 4}deg) scale(${interpolate(pop(frame, 10.9), [0, 1], [0.7, 1])})`,
          }}
        >
          <div
            style={{
              background: gone ? "#D93A40" : "#0C2621",
              color: "#fff",
              font: "500 26px var(--f-mono)",
              letterSpacing: ".2em",
              textAlign: "center",
              padding: "14px 0",
            }}
          >
            {gone ? "MISSED" : "DUE"}
          </div>
          <div
            style={{
              font: "800 120px/1 var(--f-display)",
              textAlign: "center",
              padding: "34px 0 40px",
              color: gone ? "#B3262C" : "#0C2621",
              letterSpacing: "-.03em",
            }}
          >
            {DAYS[dayIdx]}
          </div>
        </div>

        {/* the group chat */}
        <Bubble frame={frame} at={14.4} text="who has the tripod??" style={{ left: 760, top: 610 }} />
        <Bubble frame={frame} at={14.85} text="is my lab coat still with you" mine style={{ right: 120, top: 700 }} />
        <Bubble frame={frame} at={15.3} text="bro where's my calculator 😭" style={{ left: 700, top: 820 }} />
        <Bubble frame={frame} at={15.75} text="I thought YOU had it" mine style={{ right: 260, top: 560 }} />
        <Bubble frame={frame} at={16.2} text="check the group chat" style={{ left: 980, top: 460 }} />
        <Bubble frame={frame} at={16.6} text="which group chat 💀" mine style={{ right: 90, top: 880 }} />
      </AbsoluteFill>

      {/* "…isn't a great system." */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            font: "600 150px/1 var(--f-hand)",
            color: "#0C2621",
            opacity: appear(frame, 18.3, 0.4),
            transform: `rotate(-4deg) scale(${interpolate(pop(frame, 18.3), [0, 1], [0.7, 1])})`,
          }}
        >
          memory <span style={{ color: "#D93A40" }}>≠</span> a system
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
