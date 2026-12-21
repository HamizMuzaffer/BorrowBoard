import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { approveRequest, cancelRequest, declineRequest, deleteItem, markReturned, requestItem } from "@/app/actions/lending";
import { ActionButton } from "@/components/lending/ActionButton";
import { RequestForm } from "@/components/lending/RequestForm";
import { requireUser } from "@/lib/auth";
import { getItem, type RequestRow } from "@/lib/lending";
import { CATEGORY_TILE, STATUS_LABEL, dueText, formatDate, isOverdue } from "@/lib/status";

export const metadata: Metadata = { title: "Item · BorrowBoard" };

export default function ItemPage({ params }: PageProps<"/items/[id]">) {
  return (
    <section>
      <Link className="back" href="/board">
        ← Back to the board
      </Link>
      <Suspense fallback={<p className="app-sub">Loading the item…</p>}>
        {params.then(({ id }) => (
          <ItemView id={id} />
        ))}
      </Suspense>
    </section>
  );
}

const HISTORY_LABEL: Record<string, string> = { returned: "Returned", declined: "Declined", cancelled: "Cancelled" };

async function ItemView({ id }: { id: string }) {
  const user = await requireUser();
  const { day, item } = await getItem(id);
  if (!item) notFound();

  const isOwner = item.owner_id === user.id;
  const loan = item.loan;
  const myPending = item.pending.find((r) => r.borrower_id === user.id);
  const iBorrowIt = loan?.borrower_id === user.id;

  return (
    <div className="item-page">
      <div className={`item-head${item.status === "overdue" ? " late" : ""}`}>
        <div className="itag-icon big" style={{ background: CATEGORY_TILE[item.category] ?? CATEGORY_TILE.Other }}>
          <span className="itag-letter">{item.category[0]}</span>
        </div>
        <div className="item-head-copy">
          <span className={`badge st-${item.status}`}>{STATUS_LABEL[item.status]}</span>
          <h1 className="h2">{item.name}</h1>
          <p className="item-meta">
            {item.category} · {isOwner ? "Yours" : `Owned by ${item.owner_name}`}
          </p>
          {item.description && <p className="item-desc">{item.description}</p>}
        </div>
        {isOwner && (
          <div className="item-owner-acts">
            <Link className="btn btn-sm btn-line" href={`/items/${item.id}/edit`}>
              Edit
            </Link>
            {loan ? (
              <span className="hint-inline">Can be removed once it&apos;s returned</span>
            ) : (
              <ActionButton
                action={deleteItem.bind(null, item.id)}
                className="btn btn-sm btn-red"
                pendingLabel="Removing…"
                confirm={`Remove "${item.name}" from the board? Its request history goes too.`}
              >
                Remove
              </ActionButton>
            )}
          </div>
        )}
      </div>

      {/* ----- who has it ----- */}
      {loan && (
        <div className={`panel-box${item.status === "overdue" ? " late" : ""}`}>
          <h2 className="box-title">{item.status === "overdue" ? "Overdue" : "Lent out"}</h2>
          <p className="box-line">
            {iBorrowIt ? "You have it" : `With ${loan.borrower_name}`} · {dueText(loan.return_date, day)}
            {isOverdue(loan.return_date, day) && <> (was due {formatDate(loan.return_date, day)})</>}
          </p>
          {isOwner && (
            <ActionButton action={markReturned.bind(null, loan.id)} pendingLabel="Saving…">
              Mark returned
            </ActionButton>
          )}
          {!isOwner && !iBorrowIt && <p className="box-note">It can&apos;t be requested until {item.owner_name} marks it returned.</p>}
        </div>
      )}

      {/* ----- borrower side ----- */}
      {!isOwner && !loan && (
        <div className="panel-box">
          {myPending ? (
            <>
              <h2 className="box-title">Request sent</h2>
              <p className="box-line">
                You asked to borrow it until {formatDate(myPending.return_date, day)}. Waiting for {item.owner_name} to answer.
              </p>
              <ActionButton action={cancelRequest.bind(null, myPending.id)} className="btn btn-sm btn-line" pendingLabel="Cancelling…">
                Cancel request
              </ActionButton>
            </>
          ) : (
            <>
              <h2 className="box-title">Borrow it</h2>
              <p className="box-line">
                Pick the day you&apos;ll bring it back. {item.owner_name} approves or declines.
                {item.pending.length > 0 && ` ${item.pending.length} other request${item.pending.length === 1 ? " is" : "s are"} waiting.`}
              </p>
              <RequestForm action={requestItem.bind(null, item.id)} />
            </>
          )}
        </div>
      )}

      {/* ----- owner side: requests waiting ----- */}
      {isOwner && !loan && (
        <div className="panel-box">
          <h2 className="box-title">Requests {item.pending.length > 0 && <span className="count">{item.pending.length}</span>}</h2>
          {item.pending.length === 0 ? (
            <p className="box-note">No requests yet. When someone asks to borrow it, you approve or decline here.</p>
          ) : (
            <ul className="req-list">
              {item.pending.map((r) => (
                <PendingRow key={r.id} r={r} day={day} />
              ))}
            </ul>
          )}
          {item.pending.length > 1 && <p className="box-note">Approving one turns the others down.</p>}
        </div>
      )}

      {/* ----- history ----- */}
      {item.history.length > 0 && (
        <div className="history">
          <h2 className="box-title">History</h2>
          <ul>
            {item.history.map((r) => (
              <li key={r.id}>
                <span className={`badge ${r.status === "returned" ? "st-returned" : "st-muted"}`}>{HISTORY_LABEL[r.status]}</span>
                {r.borrower_name} · until {formatDate(r.return_date, day)}
                {r.returned_at && <> · back {formatDate(r.returned_at.slice(0, 10), day)}</>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function PendingRow({ r, day }: { r: RequestRow; day: string }) {
  const past = isOverdue(r.return_date, day);
  return (
    <li className="req-row">
      <div className="grow">
        <div className="t">{r.borrower_name}</div>
        <div className="s">
          wants it until {formatDate(r.return_date, day)}
          {past && " · that date has passed, so it will show as Overdue"}
        </div>
      </div>
      <div className="acts">
        <ActionButton action={declineRequest.bind(null, r.id)} className="btn btn-sm btn-line" pendingLabel="…">
          Decline
        </ActionButton>
        <ActionButton action={approveRequest.bind(null, r.id)} className="btn btn-sm btn-mint" pendingLabel="…">
          Approve
        </ActionButton>
      </div>
    </li>
  );
}
