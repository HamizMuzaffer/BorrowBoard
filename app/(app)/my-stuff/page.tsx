import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { approveRequest, cancelRequest, declineRequest, markReturned } from "@/app/actions/lending";
import { ActionButton } from "@/components/lending/ActionButton";
import { requireUser } from "@/lib/auth";
import { getMyStuff, type Loan } from "@/lib/lending";
import { STATUS_LABEL, dueText, formatDate, isOverdue } from "@/lib/status";

export const metadata: Metadata = { title: "My Stuff · BorrowBoard" };

export default function MyStuffPage() {
  return (
    <section>
      <div className="page-head">
        <div>
          <span className="label">My Stuff</span>
          <h1 className="h2">Lent, borrowed and running late</h1>
        </div>
        <Link className="btn btn-mint" href="/items/new">
          + List an item
        </Link>
      </div>
      <Suspense fallback={<p className="app-sub">Loading your stuff…</p>}>
        <MyStuff />
      </Suspense>
    </section>
  );
}

async function MyStuff() {
  const user = await requireUser();
  const s = await getMyStuff(user.id);
  const late = (l: Loan) => isOverdue(l.return_date, s.day);

  const overdueLent = s.lent.filter(late);
  const overdueBorrowed = s.borrowed.filter(late);
  const overdueCount = overdueLent.length + overdueBorrowed.length;

  return (
    <>
      <div className="summary">
        <span className="sum">
          <b>{s.lent.length}</b> lent out
        </span>
        <span className="sum">
          <b>{s.borrowed.length}</b> borrowed
        </span>
        <span className={`sum${overdueCount ? " late" : ""}`}>
          <b>{overdueCount}</b> overdue
        </span>
        <span className="sum">
          <b>{s.waitingOnMe.length}</b> waiting on you
        </span>
      </div>

      {overdueCount > 0 && (
        <Section title="Overdue" tone="late" count={overdueCount}>
          {overdueLent.map((l) => (
            <Row key={l.id} l={l} late sub={`With ${l.borrower_name} · ${dueText(l.return_date, s.day)} (was due ${formatDate(l.return_date, s.day)})`}>
              <ActionButton action={markReturned.bind(null, l.id)} pendingLabel="Saving…">
                Mark returned
              </ActionButton>
            </Row>
          ))}
          {overdueBorrowed.map((l) => (
            <Row key={l.id} l={l} late sub={`You borrowed it from ${l.owner_name} · ${dueText(l.return_date, s.day)} (was due ${formatDate(l.return_date, s.day)})`}>
              <span className="tag-note">Give it back to {l.owner_name}</span>
            </Row>
          ))}
        </Section>
      )}

      <Section title="Requests waiting on you" count={s.waitingOnMe.length} empty="Nobody is waiting on you right now.">
        {s.waitingOnMe.map((l) => (
          <Row key={l.id} l={l} sub={`${l.borrower_name} wants it until ${formatDate(l.return_date, s.day)}${late(l) ? " (date already passed)" : ""}`}>
            <ActionButton action={declineRequest.bind(null, l.id)} className="btn btn-sm btn-line" pendingLabel="…">
              Decline
            </ActionButton>
            <ActionButton action={approveRequest.bind(null, l.id)} className="btn btn-sm btn-mint" pendingLabel="…">
              Approve
            </ActionButton>
          </Row>
        ))}
      </Section>

      <Section title="Lent out" count={s.lent.length - overdueLent.length} empty="Nothing of yours is out right now.">
        {s.lent
          .filter((l) => !late(l))
          .map((l) => (
            <Row key={l.id} l={l} sub={`With ${l.borrower_name} · ${dueText(l.return_date, s.day)}`}>
              <ActionButton action={markReturned.bind(null, l.id)} pendingLabel="Saving…">
                Mark returned
              </ActionButton>
            </Row>
          ))}
      </Section>

      <Section title="Borrowed" count={s.borrowed.length - overdueBorrowed.length} empty="You aren't borrowing anything.">
        {s.borrowed
          .filter((l) => !late(l))
          .map((l) => (
            <Row key={l.id} l={l} sub={`From ${l.owner_name} · ${dueText(l.return_date, s.day)}`}>
              <span className="badge st-lent">Lent out</span>
            </Row>
          ))}
      </Section>

      <Section title="Your requests" count={s.myRequests.length} empty="You haven't asked for anything. Find something on the board.">
        {s.myRequests.map((l) => (
          <Row key={l.id} l={l} sub={`Asked ${l.owner_name} for it until ${formatDate(l.return_date, s.day)} · waiting for an answer`}>
            <ActionButton action={cancelRequest.bind(null, l.id)} className="btn btn-sm btn-line" pendingLabel="…">
              Cancel
            </ActionButton>
          </Row>
        ))}
      </Section>

      <Section title="Your items" count={s.mine.length} empty="You haven't listed anything yet.">
        {s.mine.map((i) => (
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
    </>
  );
}

function Section({ title, count, empty, tone, children }: { title: string; count: number; empty?: string; tone?: "late"; children: ReactNode }) {
  return (
    <div className={`stuff-section${tone ? ` ${tone}` : ""}`}>
      <h2 className="box-title">
        {title} <span className="count">{count}</span>
      </h2>
      {count === 0 && empty ? <p className="box-note">{empty}</p> : <ul className="rows">{children}</ul>}
    </div>
  );
}

function Row({ l, sub, late, children }: { l: Loan; sub: string; late?: boolean; children?: ReactNode }) {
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
