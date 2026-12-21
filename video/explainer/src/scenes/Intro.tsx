import React from "react";
import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { appear, pop, sec, EASE } from "../lib";
import { ManilaTag } from "../ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// "NHU Technofest. Team Juniors. Three hours on the clock… and one simple question. Who has my stuff?"
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const out = appear(frame, 7.55, 0.5); // titles leave as the question arrives
  // Clock: 03:00:00 appears at 3.9 s and starts running at 4.6 s.
  const left = 3 * 3600 - Math.max(0, Math.floor((frame - sec(4.6)) / 30));
  const hh = String(Math.floor(left / 3600)).padStart(2, "0");
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const q = appear(frame, 7.87, 0.9);

  return (
    <AbsoluteFill style={{ background: "#0C2621" }}>
      {/* dotted board texture */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(143,240,196,.08) 1.4px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          opacity: 1 - out,
          transform: `translateY(${-60 * out}px)`,
        }}
      >
        <Interactive.Div
          name="Event"
          style={{
            font: "500 44px/1 var(--f-mono)",
            letterSpacing: ".32em",
            color: "#8FF0C4",
            opacity: appear(frame, 0.1, 0.7),
            translate: `0px ${interpolate(frame, [sec(0.1), sec(0.8)], [24, 0], { ...clamp, easing: EASE })}px`,
          }}
        >
          NHU TECHNOFEST
        </Interactive.Div>
        <Interactive.Div
          name="Team"
          style={{
            marginTop: 30,
            font: "800 168px/1 var(--f-display)",
            letterSpacing: "-.045em",
            color: "#F5F3EC",
            opacity: appear(frame, 2.42, 0.6),
            scale: interpolate(pop(frame, 2.42), [0, 1], [0.86, 1]),
          }}
        >
          Team <span style={{ color: "#3DDC97" }}>Juniors</span>
        </Interactive.Div>
        <div
          style={{
            marginTop: 54,
            display: "flex",
            alignItems: "center",
            gap: 26,
            opacity: appear(frame, 3.89, 0.5),
            transform: `scale(${interpolate(pop(frame, 3.89), [0, 1], [0.8, 1])})`,
          }}
        >
          <span style={{ font: "500 30px var(--f-mono)", color: "#B9C8C2", letterSpacing: ".12em" }}>ON THE CLOCK</span>
          <span
            style={{
              font: "500 96px/1 var(--f-mono)",
              color: "#0C2621",
              background: "#3DDC97",
              borderRadius: 22,
              padding: "16px 30px",
              boxShadow: "0 8px 0 #23A973",
            }}
          >
            {hh}:{mm}:{ss}
          </span>
        </div>
      </AbsoluteFill>

      {/* the manila tag swings in with the event name */}
      <ManilaTag
        name="Vibe Coding Challenge"
        meta="3 hours · build it live"
        style={{
          left: 120,
          top: 120,
          opacity: appear(frame, 1.0, 0.5) * (1 - out),
          transform: `rotate(${interpolate(frame, [sec(1), sec(1.4), sec(2.2), sec(3.4), sec(5), sec(7)], [-38, 10, -6, 3, -2, 1], clamp)}deg)`,
          zoom: 0.8,
        }}
      />

      {/* the question, hand-written on a card */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: appear(frame, 7.7, 0.35) }}>
        <div
          style={{
            background: "#FBF6E6",
            borderRadius: 10,
            padding: "70px 110px 80px",
            transform: `rotate(${interpolate(frame, [sec(7.7), sec(8.3)], [6, -2.5], { ...clamp, easing: EASE })}deg) translateY(${interpolate(frame, [sec(7.7), sec(8.3)], [140, 0], { ...clamp, easing: EASE })}px)`,
            boxShadow: "0 50px 90px -30px rgba(0,0,0,.6)",
            backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 63px, #E6DDC3 63px 65px)",
          }}
        >
          <div
            style={{
              font: "600 190px/1 var(--f-hand)",
              color: "#0C2621",
              clipPath: `inset(-20% ${100 - q * 100}% -20% 0)`,
              whiteSpace: "nowrap",
            }}
          >
            who has my stuff?
          </div>
          <svg width="1180" height="40" viewBox="0 0 760 40" preserveAspectRatio="none" style={{ display: "block", marginTop: 6 }}>
            <path
              d="M8 26 C 180 10, 420 34, 750 14"
              fill="none"
              stroke="#3DDC97"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray="800"
              strokeDashoffset={800 - 800 * appear(frame, 8.6, 0.7)}
            />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
