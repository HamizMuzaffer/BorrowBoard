import React from "react";
import { useCurrentFrame } from "remotion";
import { appear, typed, SceneFade, sec } from "../lib";
import { AppPage, BrowserFrame, ItemTag, Press, WhoPill } from "../ui";
import { BOARD, CATEGORIES, SARA } from "../data";
import { interpolate } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Filter state over time (seconds into the scene), same rules as BoardClient.tsx.
const SEARCH_AT = 2.75;
const CLEAR_AT = 4.95;
const BOOKS_AT = 5.15;
const AVAIL_AT = 6.9;
const stateAt = (t: number) => {
  const f = sec(t);
  const q = t >= CLEAR_AT ? "" : typed(f, "calc", SEARCH_AT, 8);
  const cat = t >= BOOKS_AT ? "Books" : "All";
  const avail = t >= AVAIL_AT;
  return { q, cat, avail };
};
const visibleAt = (t: number, id: string) => {
  const { q, cat, avail } = stateAt(t);
  const c = BOARD.find((x) => x.id === id)!;
  const free = c.status === "available" || c.status === "requested";
  return (cat === "All" || c.category === cat) && (!avail || free) && c.name.toLowerCase().includes(q);
};
// Moments when the filter changes (each typed letter, clear, chip, toggle).
const CHANGES = [0, SEARCH_AT, SEARCH_AT + 1 / 8, SEARCH_AT + 2 / 8, SEARCH_AT + 3 / 8, SEARCH_AT + 4 / 8, CLEAR_AT, BOOKS_AT, AVAIL_AT];

// "Everyone on campus sees the same board. Search for 'calc'… there it is.
//  Filter by category, or show only what's free right now."
export const Board: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const { q, cat, avail } = stateAt(t);
  const shown = BOARD.filter((c) => visibleAt(t, c.id));
  const enter = appear(frame, 0, 0.6);
  // When did each card last appear? It pops in again at that moment.
  const since = (id: string) => {
    let start = 0;
    for (const c of CHANGES) if (c <= t && !visibleAt(c - 0.001, id) && visibleAt(c, id)) start = c;
    return start === 0 ? undefined : start;
  };

  return (
    <SceneFade frame={frame}>
      <WhoPill person={SARA} role="browsing the board" style={{ left: 180, top: 52, opacity: appear(frame, 0.2, 0.4) }} />
      <BrowserFrame
        url="borrowboard / board"
        width={1560}
        height={900}
        zoom={1.18}
        style={{ left: 180, top: 140, transform: `translateY(${(1 - enter) * 120}px)`, opacity: enter }}
      >
        <AppPage user={SARA} active="board">
          <section>
            <div className="page-head">
              <div>
                <span className="label">The board</span>
                <h1 className="h2">Everything you can borrow</h1>
              </div>
              <span className="btn btn-mint">+ List an item</span>
            </div>
            <div className="tools">
              <Press frame={frame} from={2.45} until={4.4} block>
                <label
                  className="search"
                  style={{ minWidth: 640, ...(q ? { borderColor: "#0C2621", boxShadow: "0 0 0 4px rgba(61,220,151,.35)" } : {}) }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#55615C" strokeWidth="2.2">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                  <input readOnly value={q} placeholder="Search by name" />
                </label>
              </Press>
              <Press frame={frame} from={6.55} press={6.85}>
                <span className={avail ? "chip on" : "chip"}>
                  <span className="knob" />
                  Available now
                </span>
              </Press>
            </div>
            <div className="chips">
              {["All", ...CATEGORIES].map((c) =>
                c === "Books" ? (
                  <Press key={c} frame={frame} from={4.85} press={5.1} until={6.3}>
                    <span className={c === cat ? "chip on" : "chip"}>{c}</span>
                  </Press>
                ) : (
                  <span key={c} className={c === cat ? "chip on" : "chip"}>
                    {c}
                  </span>
                ),
              )}
            </div>
            <p className="board-count">
              {shown.length} of {BOARD.length} items
            </p>
            <div className="tags-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
              {shown.map((c) => {
                const n = BOARD.indexOf(c);
                const s = since(c.id);
                const glow =
                  c.id === "calc" ? interpolate(frame, [sec(3.8), sec(4.1), sec(4.9), sec(5.1)], [0, 1, 1, 0], clamp) : 0;
                return <ItemTag key={c.id} c={c} n={n} frame={frame} enterAt={s ?? 0.15 + n * 0.08} glow={glow} />;
              })}
            </div>
          </section>
        </AppPage>
      </BrowserFrame>
    </SceneFade>
  );
};
