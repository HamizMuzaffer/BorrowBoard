// The item page (app/(app)/items/[id]/page.tsx), rebuilt for the video.
import React from "react";
import { CATEGORY_TILE, type ItemStatus } from "../data";

export const ItemHead: React.FC<{
  badge: React.ReactNode;
  owner: boolean;
  late?: boolean;
  lent?: boolean;
}> = ({ badge, owner, late, lent }) => (
  <div className={`item-head${late ? " late" : ""}`}>
    <div className="itag-icon big" style={{ background: CATEGORY_TILE.Electronics }}>
      <span className="itag-letter">E</span>
    </div>
    <div className="item-head-copy">
      {badge}
      <h1 className="h2">TI-84 Plus calculator</h1>
      <p className="item-meta">Electronics · {owner ? "Yours" : "Owned by Ali Raza"}</p>
      <p className="item-desc">Graphing calculator, comes with its case.</p>
    </div>
    {owner && (
      <div className="item-owner-acts">
        <span className="btn btn-sm btn-line">Edit</span>
        {lent ? (
          <span className="hint-inline">Can be removed once it&apos;s returned</span>
        ) : (
          <span className="btn btn-sm btn-red">Remove</span>
        )}
      </div>
    )}
  </div>
);

export const ItemPage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <section>
    <span className="back">← Back to the board</span>
    <div className="item-page">{children}</div>
  </section>
);

export type { ItemStatus };
