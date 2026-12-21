import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { appear, after, SceneFade, sec } from "../lib";
import { AppPage, Badge, BrowserFrame, FlipBadge, Press, WhoPill } from "../ui";
import { ALI, OMAR, SARA } from "../data";
import { ItemHead, ItemPage } from "./ItemView";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Who is looking, and when (seconds into the scene).
const TO_ALI = 6.75;
const TO_OMAR = 11.9;

// "Sara needs a calculator for her exam. She taps Request, picks the day she'll bring it back… and waits.
//  The owner sees the request, approves it, and just like that — Lent out!
//  And if someone else wants it now? They can't. Not until it comes home."
export const Request: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = appear(frame, 0, 0.6);
  const aliIn = appear(frame, TO_ALI, 0.3);
  const omarIn = appear(frame, TO_OMAR, 0.3);
  const who = after(frame, TO_OMAR + 0.15) ? OMAR : after(frame, TO_ALI + 0.15) ? ALI : SARA;
  const role = who === SARA ? "wants to borrow it" : who === ALI ? "owns it" : "wants it too";
  const pillColor = who === SARA ? "#3DDC97" : who === ALI ? "#F2D58C" : "#DCE8FF";

  const date = after(frame, 4.0) ? "2026-12-24" : "";
  const sent = after(frame, 5.65);
  const approved = after(frame, 9.6);

  return (
    <SceneFade frame={frame}>
      <WhoPill person={who} role={role} color={pillColor} style={{ left: 180, top: 52, opacity: appear(frame, 0.2, 0.4) }} />
      <BrowserFrame
        url="borrowboard / items / ti-84-plus-calculator"
        width={1560}
        height={900}
        zoom={1.25}
        style={{ left: 180, top: 140, transform: `translateY(${(1 - enter) * 120}px)`, opacity: enter }}
      >
        {/* ---------- Sara asks to borrow it ---------- */}
        <div style={{ position: "absolute", inset: 0, opacity: 1 - aliIn }}>
          <AppPage user={SARA}>
            <ItemPage>
              <ItemHead owner={false} badge={<FlipBadge frame={frame} from="available" to="requested" at={5.65} />} />
              {!sent ? (
                <div className="panel-box">
                  <h2 className="box-title">Borrow it</h2>
                  <p className="box-line">Pick the day you&apos;ll bring it back. Ali Raza approves or declines.</p>
                  <div className="request-form">
                    <div className="field">
                      <label>I&apos;ll bring it back by</label>
                      <Press frame={frame} from={3.6} press={3.95} until={4.7} block>
                        <div className="field">
                          <input readOnly type="date" value={date} style={{ width: "100%" }} />
                        </div>
                      </Press>
                    </div>
                    <Press frame={frame} from={4.75} press={5.35}>
                      <span className="btn btn-mint">{after(frame, 5.4) ? "Sending…" : "Request it"}</span>
                    </Press>
                  </div>
                </div>
              ) : (
                <div className="panel-box" style={{ opacity: appear(frame, 5.65, 0.3) }}>
                  <h2 className="box-title">Request sent</h2>
                  <p className="box-line">You asked to borrow it until 24 Dec. Waiting for Ali Raza to answer.</p>
                  <span className="btn btn-sm btn-line">Cancel request</span>
                  <span
                    className="hand"
                    style={{ fontSize: 34, color: "#0E7A55", opacity: appear(frame, 5.9, 0.4), marginTop: 4 }}
                  >
                    fingers crossed…
                  </span>
                </div>
              )}
            </ItemPage>
          </AppPage>
        </div>

        {/* ---------- Ali, the owner, approves ---------- */}
        <div style={{ position: "absolute", inset: 0, opacity: aliIn * (1 - omarIn) }}>
          <AppPage user={ALI}>
            <ItemPage>
              <ItemHead owner lent={approved} badge={<FlipBadge frame={frame} from="requested" to="lent" at={9.6} big />} />
              {!approved ? (
                <div className="panel-box">
                  <h2 className="box-title">
                    Requests <span className="count">1</span>
                  </h2>
                  <ul className="req-list">
                    <li className="req-row">
                      <div className="grow">
                        <div className="t">Sara Khan</div>
                        <div className="s">wants it until 24 Dec</div>
                      </div>
                      <div className="acts">
                        <span className="btn btn-sm btn-line">Decline</span>
                        <Press frame={frame} from={8.0} press={8.55}>
                          <span className="btn btn-sm btn-mint">{after(frame, 8.6) ? "…" : "Approve"}</span>
                        </Press>
                      </div>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="panel-box" style={{ opacity: appear(frame, 9.6, 0.3) }}>
                  <h2 className="box-title">Lent out</h2>
                  <p className="box-line">With Sara Khan · due 24 Dec</p>
                  <span className="btn btn-sm btn-ink">Mark returned</span>
                </div>
              )}
            </ItemPage>
          </AppPage>
        </div>

        {/* ---------- Omar wants it too, but it's out ---------- */}
        <div style={{ position: "absolute", inset: 0, opacity: omarIn }}>
          <AppPage user={OMAR}>
            <ItemPage>
              <ItemHead owner={false} badge={<Badge status="lent" />} />
              <div className="panel-box">
                <h2 className="box-title">Lent out</h2>
                <p className="box-line">With Sara Khan · due 24 Dec</p>
                <p className="box-note" style={{ fontSize: 17, color: "#14201D", position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: -6,
                      right: -6,
                      top: 2,
                      bottom: 0,
                      background: "#F2D58C",
                      borderRadius: 4,
                      transformOrigin: "left",
                      transform: `scaleX(${interpolate(frame, [sec(13.75), sec(14.3)], [0, 1], clamp)})`,
                      zIndex: 0,
                    }}
                  />
                  <span style={{ position: "relative" }}>It can&apos;t be requested until Ali Raza marks it returned.</span>
                </p>
              </div>
            </ItemPage>
          </AppPage>
        </div>
      </BrowserFrame>
    </SceneFade>
  );
};
