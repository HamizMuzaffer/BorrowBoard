// Renders a handful of still frames for checking: node scripts/stills.mjs 200 900 1500 …
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "BorrowBoardExplainer" });
for (const frame of frames) {
  await renderStill({ composition, serveUrl, frame, output: `out/stills/f${frame}.jpg`, imageFormat: "jpeg", jpegQuality: 70, scale: 0.5 });
  console.log("rendered", frame);
}
