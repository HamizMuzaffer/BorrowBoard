// All timing comes from the voiceover (public/voiceover.mp3, 120.76 s).
// Scene starts are where each scene's first line begins, found from the pauses
// in the audio (ffmpeg silencedetect). Nudge a number here to re-time a scene.

export const FPS = 30;
export const VO_SECONDS = 120.76;
export const END_SECONDS = 124.4;
export const TOTAL_FRAMES = Math.round(END_SECONDS * FPS);

/** Scene start times, in seconds of the voiceover. */
export const SCENES = {
  intro: 0, // "NHU Technofest."
  problem: 10.19, // "Think about it."
  reveal: 31.14, // "So we built one."
  list: 38.0, // "You sign up with your name"
  board: 46.3, // "Everyone on campus sees the same board."
  request: 54.86, // "Sara needs a calculator…"
  overdue: 71.37, // "My Stuff keeps it all in one place"
  returned: 87.82, // "When it's back…"
  hours: 96.31, // "And all of this… in three hours."
  outro: 113.54, // "We're Team Juniors."
} as const;

/** Frames a scene overlaps the next one, for the cross-fade. */
export const FADE = 12;

/** Pauses in the voiceover [start, end] in seconds (silencedetect, -38 dB, ≥0.35 s). */
const PAUSES: [number, number][] = [
  [1.61, 2.42], [3.22, 3.89], [5.23, 5.72], [7.34, 7.87], [8.94, 10.19], [10.74, 11.21],
  [14.13, 14.71], [15.26, 15.92], [17.96, 18.48], [20.48, 21.19], [22.78, 23.17], [23.85, 24.53],
  [30.61, 31.14], [32.07, 32.56], [34.05, 34.5], [34.91, 35.3], [35.78, 36.16], [36.82, 38.0],
  [39.9, 40.39], [41.25, 41.68], [44.82, 45.22], [45.72, 46.3], [48.49, 48.94], [49.78, 50.16],
  [50.81, 51.19], [54.31, 54.86], [58.32, 58.71], [60.1, 60.5], [61.09, 61.74], [64.1, 64.46],
  [66.33, 66.89], [68.24, 68.66], [70.79, 71.37], [76.85, 77.37], [79.31, 79.83], [80.73, 81.13],
  [82.08, 82.61], [83.36, 83.83], [87.36, 87.82], [90.06, 90.44], [95.72, 96.31], [98.8, 99.38],
  [110.31, 110.69], [112.96, 113.54], [114.88, 115.25], [116.99, 117.6], [118.07, 118.7],
  [119.22, 119.82], [120.76, 999],
];

const isSpeaking = (sec: number) => !PAUSES.some(([a, b]) => sec >= a && sec < b);

/**
 * Background music volume for every frame. The music dips while the voice
 * speaks and rises gently in the pauses, so it breathes with the story.
 * Louder at the very start and end, where there is less talking.
 */
export const MUSIC_VOLUME: number[] = (() => {
  const out: number[] = [];
  let v = 0;
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const sec = f / FPS;
    let target = isSpeaking(sec) ? 0.1 : 0.2;
    if (sec > VO_SECONDS) target = 0.32; // outro swell
    // Move slowly towards the target (≈0.4 s down, ≈0.7 s up) so it never pumps.
    const k = target < v ? 0.08 : 0.045;
    v += (target - v) * k;
    // Fade in over the first 2 s and out over the last 2.5 s.
    const fade = Math.min(1, sec / 2, (END_SECONDS - sec) / 2.5);
    out.push(Math.max(0, v * fade));
  }
  return out;
})();
