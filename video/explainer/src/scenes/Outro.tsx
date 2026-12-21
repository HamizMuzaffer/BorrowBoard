import React from "react";
import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { SCENES, TOTAL_FRAMES, FPS } from "../timing";
import { appear, SceneFade, sec } from "../lib";
import { Stamp } from "../ui";
import { DrawnLogo, Tagline } from "./Reveal";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// "We're Team Juniors. And this is BorrowBoard. Lend it. Track it. Get it back."
export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const durationInFrames = TOTAL_FRAMES - Math.round(SCENES.outro * FPS);
  const team = appear(frame, 0.05, 0.5);
  const up = appear(frame, 1.6, 0.7); // team line moves up to make room for the logo
  const end = interpolate(frame, [durationInFrames - sec(1.2), durationInFrames - 2], [0, 1], clamp);

  return (
    <SceneFade frame={frame}>
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(143,240,196,.08) 1.4px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            top: interpolate(up, [0, 1], [400, 120]),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: team,
            transform: `scale(${interpolate(up, [0, 1], [1, 0.62])})`,
          }}
        >
          <div style={{ font: "500 40px var(--f-mono)", letterSpacing: ".3em", color: "#8FF0C4" }}>NHU TECHNOFEST</div>
          <Interactive.Div
            name="Team"
            style={{ font: "800 150px/1 var(--f-display)", letterSpacing: "-.045em", color: "#F5F3EC" }}
          >
            Team <span style={{ color: "#3DDC97" }}>Juniors</span>
          </Interactive.Div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 64, marginTop: 170 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40, opacity: appear(frame, 1.71, 0.3) }}>
            <DrawnLogo frame={frame} at={1.71} size={160} />
            <div
              style={{
                font: "800 150px/1 var(--f-display)",
                letterSpacing: "-.04em",
                color: "#F5F3EC",
                clipPath: `inset(0 ${100 - appear(frame, 2.0, 0.7) * 100}% 0 0)`,
              }}
            >
              Borrow<span style={{ color: "#3DDC97" }}>Board</span>
            </div>
          </div>
          <Tagline frame={frame} at={[4.06, 5.16, 6.28]} size={76} />
        </div>

        <Stamp
          frame={frame}
          at={7.4}
          text="Built in 3 hours"
          small="NHU TECHNOFEST · TEAM JUNIORS"
          color="#3DDC97"
          size={56}
          rotate={-9}
          style={{ right: 150, bottom: 110 }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#0C2621", opacity: end }} />
    </SceneFade>
  );
};
