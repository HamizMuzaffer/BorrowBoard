"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { approveRequest, cancelRequest, declineRequest, markReturned } from "@/app/actions/lending";
import { ActionButton } from "@/components/lending/ActionButton";
import { STATUS_LABEL, dueText, formatDate, isOverdue, type ItemStatus } from "@/lib/status";

export type StuffLoan = {
  id: string;
  item_id: string;
  item_name: string;
  owner_name: string;
  borrower_name: string;
  return_date: string;
};
export type StuffItem = { id: string; name: string; category: string; status: ItemStatus };
export type StuffData = {
  day: string;
  lent: StuffLoan[];
  borrowed: StuffLoan[];
  waitingOnMe: StuffLoan[];
  myRequests: StuffLoan[];
  mine: StuffItem[];
};

type Tab = "all" | "overdue" | "waiting" | "lent" | "borrowed";

/** My Stuff with working tabs: All, Overdue, Waiting on you, Lent out, Borrowed. */
export function MyStuffTabs({ data }: { data: StuffData }) {
  const { day } = data;
  const [tab, setTab] = useState<Tab>("all");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const late = (l: StuffLoan) => isOverdue(l.return_date, day);
  const overdueLent = data.lent.filter(late);
  const overdueBorrowed = data.borrowed.filter(late);
  const overdueCount = overdueLent.length + overdueBorrowed.length;

  const tabs: { id: Tab; label: string; count?: number; tone?: "late" }[] = [
    { id: "all", label: "All" },
    { id: "overdue", label: "overdue", count: overdueCount, tone: overdueCount ? "late" : undefined },
    { id: "waiting", label: "waiting on you", count: data.waitingOnMe.length },
    { id: "lent", label: "lent out", count: data.lent.length },
    { id: "borrowed", label: "borrowed", count: data.borrowed.length },
  ];

  // Arrow keys move between tabs (standard tablist behaviour).
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = tabs.findIndex((t) => t.id === tab);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].id;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  // ----- rows -----
  const lentRow = (l: StuffLoan) =>
    late(l) ? (
      <Row key={l.id} l={l} late sub={`With ${l.borrower_name} · ${dueText(l.return_date, day)} (was due ${formatDate(l.return_date, day)})`}>
        <ActionButton action={() => markReturned(l.id)} pendingLabel="Saving…">
          Mark returned
        </ActionButton>
      </Row>
    ) : (
      <Row key={l.id} l={l} sub={`With ${l.borrower_name} · ${dueText(l.return_date, day)}`}>
        <ActionButton action={() => markReturned(l.id)} pendingLabel="Saving…">
          Mark returned
        </ActionButton>
      </Row>
    );

  const borrowedRow = (l: StuffLoan) =>
    late(l) ? (
      <Row key={l.id} l={l} late sub={`You borrowed it from ${l.owner_name} · ${dueText(l.return_date, day)} (was due ${formatDate(l.return_date, day)})`}>
        <span className="tag-note">Give it back to {l.owner_name}</span>
      </Row>
    ) : (
      <Row key={l.id} l={l} sub={`From ${l.owner_name} · ${dueText(l.return_date, day)}`}>
        <span className="badge st-lent">Lent out</span>
      </Row>
    );

  const waitingRow = (l: StuffLoan) => (
    <Row key={l.id} l={l} sub={`${l.borrower_name} wants it until ${formatDate(l.return_date, day)}${late(l) ? " (date already passed)" : ""}`}>
      <ActionButton action={() => declineRequest(l.id)} className="btn btn-sm btn-line" pendingLabel="…">
        Decline
      </ActionButton>
      <ActionButton action={() => approveRequest(l.id)} className="btn btn-sm btn-mint" pendingLabel="…">
        Approve
      </ActionButton>
    </Row>
  );

  // ----- sections -----
  const overdueSection = (
    <Section key="overdue" title="Overdue" tone="late" count={overdueCount} empty="Nothing is overdue. Everything out is still on time.">
      {overdueLent.map(lentRow)}
      {overdueBorrowed.map(borrowedRow)}
    </Section>
  );
  const waitingSection = (
    <Section key="waiting" title="Requests waiting on you" count={data.waitingOnMe.length} empty="Nobody is waiting on you right now.">
      {data.waitingOnMe.map(waitingRow)}
    </Section>
  );
  const myRequestsSection = (
    <Section key="requests" title="Your requests" count={data.myRequests.length} empty="You haven't asked for anything. Find something on the board.">
      {data.myRequests.map((l) => (
        <Row key={l.id} l={l} sub={`Asked ${l.owner_name} for it until ${formatDate(l.return_date, day)} · waiting for an answer`}>
          <ActionButton action={() => cancelRequest(l.id)} className="btn btn-sm btn-line" pendingLabel="…">
            Cancel
          </ActionButton>
        </Row>
      ))}
    </Section>
  );
  const itemsSection = (
    <Section key="items" title="Your items" count={data.mine.length} empty="You haven't listed anything yet.">
      {data.mine.map((i) => (
        <li key={i.id} className={`row${i.status === "overdue" ? " late" : ""}`}>
          <div className="grow">
            <Link className="t row-link" href={`/items/${i.id}`}>
              {i.name}
            </Link>
            <div className="s">{i.category}</div>
          </div>
          <span className={`badge st-${i.status}`}>{STATUS_LABEL[i.status]}</span>
        </li>
      ))}
    </Section>
  );

  let content: ReactNode;
  if (tab === "overdue") content = overdueSection;
  else if (tab === "waiting") content = waitingSection;
  else if (tab === "lent")
    content = (
      // Every loan of yours, overdue ones first and in red
      <Section title="Lent out" count={data.lent.length} empty="Nothing of yours is out right now.">
        {[...overdueLent, ...data.lent.filter((l) => !late(l))].map(lentRow)}
      </Section>
    );
  else if (tab === "borrowed")
    content = (
      <>
        <Section title="Borrowed" count={data.borrowed.length} empty="You aren't borrowing anything.">
          {[...overdueBorrowed, ...data.borrowed.filter((l) => !late(l))].map(borrowedRow)}
        </Section>
        {myRequestsSection}
      </>
    );
  else
    content = (
      <>
        {overdueCount > 0 && overdueSection}
        {waitingSection}
        <Section title="Lent out" count={data.lent.length - overdueLent.length} empty={overdueLent.length ? "Everything you lent out is overdue (above)." : "Nothing of yours is out right now."}>
          {data.lent.filter((l) => !late(l)).map(lentRow)}
        </Section>
        <Section title="Borrowed" count={data.borrowed.length - overdueBorrowed.length} empty={overdueBorrowed.length ? "Everything you borrowed is overdue (above)." : "You aren't borrowing anything."}>
          {data.borrowed.filter((l) => !late(l)).map(borrowedRow)}
        </Section>
        {myRequestsSection}
        {itemsSection}
      </>
    );

  return (
    <>
      <div className="stuff-tabs" role="tablist" aria-label="Filter My Stuff" onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="stuff-panel"
            tabIndex={tab === t.id ? 0 : -1}
            className={`sum stuff-tab${t.tone ? ` ${t.tone}` : ""}${tab === t.id ? " on" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.count !== undefined && <b>{t.count}</b>} {t.label}
          </button>
        ))}
      </div>
      <div id="stuff-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {content}
      </div>
    </>
  );
}

function Section({ title, count, empty, tone, children }: { title: string; count: number; empty: string; tone?: "late"; children: ReactNode }) {
  return (
    <div className={`stuff-section${tone && count ? ` ${tone}` : ""}`}>
      <h2 className="box-title">
        {title} <span className="count">{count}</span>
      </h2>
      {count === 0 ? <p className="box-note">{empty}</p> : <ul className="rows">{children}</ul>}
    </div>
  );
}

function Row({ l, sub, late, children }: { l: StuffLoan; sub: string; late?: boolean; children?: ReactNode }) {
  return (
    <li className={`row${late ? " late" : ""}`}>
      <div className="grow">
        <Link className="t row-link" href={`/items/${l.item_id}`}>
          {l.item_name}
        </Link>
        <div className="s">{sub}</div>
      </div>
      <div className="acts">{children}</div>
    </li>
  );
}
