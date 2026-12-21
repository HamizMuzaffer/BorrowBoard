import React from "react";
import { useCurrentFrame } from "remotion";
import { appear, after, pop, SceneFade } from "../lib";
import { AppPage, BrowserFrame, FlipBadge, Press, Stamp, WhoPill, shake } from "../ui";
import { ALI, SARA } from "../data";
import { ItemHead, ItemPage } from "./ItemView";

// "When it's back, the owner marks it returned. It's free to borrow again,
//  the history remembers, and your profile keeps your on-time record."
export const Returned: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = appear(frame, 0, 0.6);
  const back = after(frame, 2.55);
  const profile = pop(frame, 5.9, 0.6);

  return (
    <SceneFade frame={frame}>
      <WhoPill person={ALI} role="gets it back" color="#F2D58C" style={{ left: 180, top: 52, opacity: appear(frame, 0.2, 0.4) }} />
      <div style={{ position: "absolute", inset: 0, transform: shake(frame, 1.5, 0.22, 6) }}>
        <BrowserFrame
          url="borrowboard / items / ti-84-plus-calculator"
          width={1560}
          height={900}
          zoom={1.25}
          style={{ left: 180, top: 140, transform: `translateY(${(1 - enter) * 120}px)`, opacity: enter }}
        >
          <AppPage user={ALI}>
            <ItemPage>
              <ItemHead owner late={!back} lent={!back} badge={<FlipBadge frame={frame} from="overdue" to="available" at={2.6} big />} />
              {!back ? (
                <div className="panel-box late">
                  <h2 className="box-title">Overdue</h2>
                  <p className="box-line">With Sara Khan · 2 days overdue (was due 24 Dec)</p>
                  <Press frame={frame} from={0.45} press={1.05}>
                    <span className="btn btn-sm btn-ink">{after(frame, 1.1) ? "Returned ✓" : "Mark returned"}</span>
                  </Press>
                </div>
              ) : (
                <div className="panel-box" style={{ opacity: appear(frame, 2.6, 0.4) }}>
                  <h2 className="box-title">Requests</h2>
                  <p className="box-note">No requests yet. When someone asks to borrow it, you approve or decline here.</p>
                </div>
              )}
              <div
                className="history"
                style={{ opacity: appear(frame, 4.2, 0.4), transform: `translateY(${(1 - appear(frame, 4.2, 0.5)) * 30}px)` }}
              >
                <h2 className="box-title">History</h2>
                <ul>
                  <li>
                    <span className="badge st-returned">Returned</span>
                    Sara Khan · until 24 Dec · back 26 Dec
                  </li>
                </ul>
              </div>
            </ItemPage>
          </AppPage>
        </BrowserFrame>

        <div style={{ position: "absolute", inset: 0, opacity: 1 - 0.7 * appear(frame, 3.6, 0.6) }}>
          <Stamp frame={frame} at={1.5} text="Returned" small="BACK ON THE BOARD" color="#0E7A55" size={110} rotate={-10} style={{ right: 260, top: 210 }} />
        </div>
      </div>

      {/* Sara's profile: her on-time record */}
      <div
        style={{
          position: "absolute",
          right: 120,
          bottom: 90,
          width: 560,
          opacity: Math.min(1, profile * 1.5),
          transform: `translateY(${(1 - profile) * 80}px) rotate(1.5deg)`,
        }}
      >
        <WhoPill person={SARA} role="her profile" style={{ position: "relative", marginBottom: 14, display: "inline-flex" }} />
        <div className="bb" style={{ background: "transparent" }}>
          <div className="panel-box" style={{ boxShadow: "0 40px 70px -30px rgba(0,0,0,.6)", padding: "26px 30px" }}>
            <h2 className="box-title" style={{ fontSize: 28 }}>
              Borrowing record
            </h2>
            <p className="box-line" style={{ fontSize: 24 }}>
              <b>4 of 5</b> returned on time
            </p>
            <div style={{ width: "100%", height: 12, borderRadius: 999, background: "#EAE4D3", overflow: "hidden" }}>
              <div style={{ width: `${80 * appear(frame, 6.3, 0.9)}%`, height: "100%", borderRadius: 999, background: "#3DDC97" }} />
            </div>
            <p className="box-note" style={{ fontSize: 17 }}>
              Counts things you borrowed and gave back by the date you picked.
            </p>
          </div>
        </div>
      </div>
    </SceneFade>
  );
};
