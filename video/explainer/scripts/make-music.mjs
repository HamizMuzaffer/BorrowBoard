// Generates the soft background music for the explainer: a slow, warm
// lo-fi bed (pad + gentle piano arpeggio + soft bass) with no percussion
// and no whooshes. Written from scratch, so there are no licensing questions.
//
//   node make-music.mjs <seconds> <out.wav>
import { writeFileSync } from "node:fs";

const seconds = Number(process.argv[2] ?? 150);
const out = process.argv[3] ?? "music.wav";
const SR = 44100;
const N = Math.ceil(seconds * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);

const BPM = 68;
const beat = 60 / BPM;
const bar = beat * 4;
const midi = (m) => 440 * 2 ** ((m - 69) / 12);

// Fmaj7 – G6 – Em7 – Am7, twice; then Dm9 – G – Cmaj9 – Cmaj9 (resolves for the ending).
const PROG = [
  [53, 57, 60, 64], // Fmaj7
  [55, 59, 62, 64], // G6
  [52, 55, 59, 62], // Em7
  [57, 60, 64, 67], // Am7
  [53, 57, 60, 64],
  [55, 59, 62, 64],
  [52, 55, 59, 62],
  [57, 60, 64, 67],
  [50, 53, 57, 64], // Dm9-ish
  [55, 59, 62, 65], // G7
  [48, 52, 55, 62], // Cmaj9-ish
  [48, 52, 55, 59],
];

// Deterministic "randomness" so every render is identical.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function addTone({ start, dur, freq, amp, attack, release, harmonics, pan = 0, vibrato = 0 }) {
  const s0 = Math.max(0, Math.floor(start * SR));
  const s1 = Math.min(N, Math.floor((start + dur + release) * SR));
  const gl = Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = s0; i < s1; i++) {
    const t = i / SR - start;
    let env;
    if (t < attack) env = t / attack;
    else if (t < dur) env = 1;
    else env = Math.max(0, 1 - (t - dur) / release);
    env = env * env * (3 - 2 * env); // smoothstep
    const f = freq * (1 + vibrato * Math.sin(2 * Math.PI * 4.5 * t));
    let v = 0;
    for (const [mult, a, decay] of harmonics) v += a * Math.exp(-decay * t) * Math.sin(2 * Math.PI * f * mult * t);
    v *= amp * env;
    L[i] += v * gl;
    R[i] += v * gr;
  }
}

const bars = Math.ceil(seconds / bar);
for (let b = 0; b < bars; b++) {
  const chord = PROG[b % PROG.length];
  const t0 = b * bar;

  // Pad: slow, airy, slightly detuned pairs for width.
  for (const n of chord) {
    for (const det of [-0.0025, 0.0025]) {
      addTone({
        start: t0, dur: bar, freq: midi(n) * (1 + det), amp: 0.045,
        attack: 1.6, release: 1.8, harmonics: [[1, 1, 0], [2, 0.25, 0.4], [3, 0.08, 0.8]],
        pan: det < 0 ? -0.5 : 0.5, vibrato: 0.0015,
      });
    }
  }

  // Soft bass on the root, once per bar.
  addTone({
    start: t0, dur: bar * 0.9, freq: midi(chord[0] - 12), amp: 0.11,
    attack: 0.08, release: 0.8, harmonics: [[1, 1, 0.35], [2, 0.18, 0.9]],
  });

  // Piano arpeggio in eighth notes, an octave up, with a gentle human feel.
  const arp = [0, 1, 2, 3, 2, 1, 3, 2];
  for (let k = 0; k < 8; k++) {
    if (b === 0 && k < 4) continue; // let the intro breathe
    if (rnd() < 0.18) continue; // leave some notes out so it doesn't feel mechanical
    const n = chord[arp[k]] + 12;
    addTone({
      start: t0 + k * (beat / 2) + (rnd() - 0.5) * 0.02,
      dur: beat * 0.9, freq: midi(n), amp: 0.05 + rnd() * 0.02,
      attack: 0.006, release: 0.9,
      harmonics: [[1, 1, 1.6], [2, 0.35, 3.2], [3, 0.12, 5], [4.01, 0.05, 7]],
      pan: (k % 2 ? 0.35 : -0.35),
    });
  }
}

// Simple stereo reverb (Schroeder: 4 combs + 2 allpasses per side).
function reverb(x, tweak) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(d + tweak), i: 0, fb: 0.8 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(d + tweak), i: 0 }));
  const y = new Float32Array(x.length);
  for (let n = 0; n < x.length; n++) {
    let s = 0;
    for (const c of combs) {
      const o = c.buf[c.i];
      c.buf[c.i] = x[n] + o * c.fb;
      c.i = (c.i + 1) % c.buf.length;
      s += o;
    }
    s *= 0.25;
    for (const a of aps) {
      const o = a.buf[a.i];
      const v = s + o * 0.5;
      a.buf[a.i] = v;
      a.i = (a.i + 1) % a.buf.length;
      s = o - v * 0.5;
    }
    y[n] = s;
  }
  return y;
}
const wl = reverb(L, 0);
const wr = reverb(R, 23);

// Gentle low-pass for warmth, mix, fades, normalise.
let lpL = 0, lpR = 0;
const a = 0.35;
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  lpL += a * (L[i] * 0.75 + wl[i] * 0.45 - lpL);
  lpR += a * (R[i] * 0.75 + wr[i] * 0.45 - lpR);
  const fade = Math.min(1, t / 3, (seconds - t) / 5);
  L[i] = lpL * Math.max(0, fade);
  R[i] = lpR * Math.max(0, fade);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const gain = 0.7 / peak;

// 16-bit stereo WAV.
const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * gain)) * 32767), i * 4);
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * gain)) * 32767), i * 4 + 2);
}
const h = Buffer.alloc(44);
h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8);
h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34);
h.write("data", 36); h.writeUInt32LE(data.length, 40);
writeFileSync(out, Buffer.concat([h, data]));
console.log(`wrote ${out}: ${seconds}s`);
