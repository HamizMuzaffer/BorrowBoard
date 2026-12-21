"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { links } from "@/lib/links";

type Status = "available" | "requested" | "lent" | "overdue" | "returned";
type Item = { name: string; cat: string; owner: string; status: Status; label: string; note: string; tile: string };

const ITEMS: Item[] = [
  { name: "TI-84 Plus calculator", cat: "Electronics", owner: "Ali R.", status: "overdue", label: "Overdue", note: "Was due 18 Dec", tile: "#DCE8FF" },
  { name: "Organic Chemistry, 8th ed.", cat: "Books", owner: "Hina M.", status: "available", label: "Available", note: "Free now", tile: "#DDF5E9" },
  { name: "Two-person tent", cat: "Outdoors", owner: "Omar F.", status: "lent", label: "Lent out", note: "Back 28 Dec", tile: "#F2D58C" },
  { name: "Canon EOS camera", cat: "Electronics", owner: "Zara A.", status: "requested", label: "Requested", note: "2 requests waiting", tile: "#DCE8FF" },
  { name: "Lab coat (M)", cat: "Lab gear", owner: "Bilal S.", status: "available", label: "Available", note: "Free now", tile: "#FFF1CC" },
  { name: "Badminton set", cat: "Sports", owner: "Ayesha N.", status: "returned", label: "Returned", note: "Back on 19 Dec", tile: "#FCE3D6" },
];
const CATS = ["All", "Electronics", "Books", "Lab gear", "Sports", "Outdoors"];
const TILTS = ["-1.2deg", "0.8deg", "-0.6deg", "1.3deg", "-0.9deg", "0.5deg"];
const isFree = (s: Status) => s === "available" || s === "returned";

export function BoardPreview() {
  const [cat, setCat] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ITEMS.filter(
      (i) =>
        (cat === "All" || i.cat === cat) &&
        (!availableOnly || isFree(i.status)) &&
        i.name.toLowerCase().includes(needle),
    );
  }, [cat, availableOnly, q]);

  return (
    <>
      <div className="tools">
        <label className="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#55615C" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="sr">Search items</span>
          <input type="search" placeholder="Search items, try “calc”" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <button
          type="button"
          className={availableOnly ? "chip on" : "chip"}
          aria-pressed={availableOnly}
          onClick={() => setAvailableOnly((v) => !v)}
        >
          <span className="knob" />
          Available now
        </button>
      </div>

      <div className="chips">
        {CATS.map((c) => (
          <button key={c} type="button" className={c === cat ? "chip on" : "chip"} aria-pressed={c === cat} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="tags-grid">
        {shown.map((it, n) => {
          const free = isFree(it.status);
          const cls = "itag" + (free ? " free" : "") + (it.status === "overdue" ? " late" : "");
          const style = { "--r": TILTS[n % TILTS.length], "--d": `${n * 0.06}s` } as CSSProperties;
          return (
            <article key={it.name} className={cls} style={style}>
              <div className="itag-top">
                <div className="itag-icon" style={{ background: it.tile }}>
                  <span style={{ font: "800 20px var(--f-display)", color: "#0C2621" }}>{it.cat[0]}</span>
                </div>
                <span className={`badge st-${it.status}`}>{it.label}</span>
              </div>
              <div>
                <div className="itag-name">{it.name}</div>
                <div className="itag-meta">
                  {it.cat} · from {it.owner}
                </div>
              </div>
              <div className="itag-foot">
                <span className="m">{it.note}</span>
                {(free || it.status === "requested") && (
                  <a className="btn btn-sm btn-ink" href={links.login}>
                    Request
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {shown.length === 0 && (
        <div className="empty">
          <span className="hand">nothing here yet…</span>
          Try another category, or switch off Available now to see who has it.
        </div>
      )}
    </>
  );
}
