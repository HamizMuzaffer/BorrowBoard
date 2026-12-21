"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { CATEGORIES, CATEGORY_TILE, STATUS_LABEL, dueText, isFree, type ItemStatus } from "@/lib/status";

export type BoardCard = {
  id: string;
  name: string;
  category: string;
  owner_name: string;
  status: ItemStatus;
  borrower_name: string | null;
  return_date: string | null;
  pending_count: number;
  mine: boolean;
};

const TILTS = ["-1.2deg", "0.8deg", "-0.6deg", "1.3deg", "-0.9deg", "0.5deg"];

function footNote(c: BoardCard, today: string) {
  if (c.status === "overdue" || c.status === "lent") return `With ${c.borrower_name} · ${dueText(c.return_date!, today)}`;
  if (c.status === "requested") return `${c.pending_count} request${c.pending_count === 1 ? "" : "s"} waiting`;
  return "Free now";
}

export function BoardClient({ cards, today }: { cards: BoardCard[]; today: string }) {
  const [cat, setCat] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return cards.filter(
      (c) => (cat === "All" || c.category === cat) && (!availableOnly || isFree(c.status)) && c.name.toLowerCase().includes(needle),
    );
  }, [cards, cat, availableOnly, q]);

  return (
    <>
      <div className="tools">
        <label className="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#55615C" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="sr">Search items by name</span>
          <input type="search" placeholder="Search by name" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <button type="button" className={availableOnly ? "chip on" : "chip"} aria-pressed={availableOnly} onClick={() => setAvailableOnly((v) => !v)}>
          <span className="knob" />
          Available now
        </button>
      </div>

      <div className="chips" role="group" aria-label="Category">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} type="button" className={c === cat ? "chip on" : "chip"} aria-pressed={c === cat} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <p className="board-count" aria-live="polite">
        {shown.length} of {cards.length} item{cards.length === 1 ? "" : "s"}
      </p>

      <div className="tags-grid">
        {cards.map((c, n) => {
          if (!shown.includes(c)) return null;
          const free = isFree(c.status);
          const cls = "itag itag-link" + (free ? " free" : "") + (c.status === "overdue" ? " late" : "");
          const style = { "--r": TILTS[n % TILTS.length] } as CSSProperties;
          return (
            <Link key={c.id} href={`/items/${c.id}`} className={cls} style={style}>
              <div className="itag-top">
                <div className="itag-icon" style={{ background: CATEGORY_TILE[c.category] ?? CATEGORY_TILE.Other }}>
                  <span className="itag-letter">{c.category[0]}</span>
                </div>
                <span className={`badge st-${c.status}`}>{STATUS_LABEL[c.status]}</span>
              </div>
              <div>
                <div className="itag-name">{c.name}</div>
                <div className="itag-meta">
                  {c.category} · {c.mine ? "yours" : `from ${c.owner_name}`}
                </div>
              </div>
              <div className="itag-foot">
                <span className="m">{footNote(c, today)}</span>
                <span className="itag-go" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {shown.length === 0 && (
        <div className="empty">
          <span className="hand">{cards.length ? "nothing matches…" : "the board is empty…"}</span>
          {cards.length ? "Try another category or search, or switch off Available now." : "List the first item and it shows up here."}
        </div>
      )}
    </>
  );
}
