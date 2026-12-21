import "../../../app/globals.css";
import "./video.css";
import React from "react";
import { AbsoluteFill, Composition, Folder } from "remotion";
import { Explainer, SCENE_FRAMES } from "./Explainer";
import { FONT_VARS } from "./fonts";
import { FPS, TOTAL_FRAMES } from "./timing";
import { Intro } from "./scenes/Intro";
import { Problem } from "./scenes/Problem";
import { Reveal } from "./scenes/Reveal";
import { ListItem } from "./scenes/ListItem";
import { Board } from "./scenes/Board";
import { Request } from "./scenes/Request";
import { Overdue } from "./scenes/Overdue";
import { Returned } from "./scenes/Returned";
import { Hours } from "./scenes/Hours";
import { Outro } from "./scenes/Outro";

const withFonts = (Scene: React.FC) => {
  const Wrapped: React.FC = () => (
    <AbsoluteFill style={{ background: "#0C2621", ...FONT_VARS }}>
      <Scene />
    </AbsoluteFill>
  );
  return Wrapped;
};

// Each scene on its own, for previewing (no audio).
const SCENE_COMPS = [
  ["Intro", Intro],
  ["Problem", Problem],
  ["Reveal", Reveal],
  ["ListItem", ListItem],
  ["Board", Board],
  ["Request", Request],
  ["Overdue", Overdue],
  ["Returned", Returned],
  ["Hours", Hours],
  ["Outro", Outro],
] as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BorrowBoardExplainer" component={Explainer} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
    <Folder name="Scenes">
      {SCENE_COMPS.map(([id, Scene], i) => (
        <Composition
          key={id}
          id={id}
          component={withFonts(Scene)}
          durationInFrames={SCENE_FRAMES[i].duration}
          fps={FPS}
          width={1920}
          height={1080}
        />
      ))}
    </Folder>
  </>
);
