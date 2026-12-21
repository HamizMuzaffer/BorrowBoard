// The app's four fonts (see app/layout.tsx), loaded for the video.
import { loadFont as loadDisplay } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadBody } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadHand } from "@remotion/google-fonts/Caveat";

const display = loadDisplay("normal", { weights: ["800"], subsets: ["latin"] });
const body = loadBody("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] });
const hand = loadHand("normal", { weights: ["600"], subsets: ["latin"] });

/** CSS variables app/globals.css reads its fonts from. */
export const FONT_VARS = {
  "--font-display": display.fontFamily,
  "--font-body": body.fontFamily,
  "--font-mono": mono.fontFamily,
  "--font-hand": hand.fontFamily,
} as React.CSSProperties;
