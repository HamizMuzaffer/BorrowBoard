import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MyStuffTabs, type StuffData, type StuffLoan } from "@/components/lending/MyStuffTabs";
import { requireUser } from "@/lib/auth";
import { getMyStuff, type Loan } from "@/lib/lending";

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

// Only what the tabs render goes to the browser.
const toLoan = (l: Loan): StuffLoan => ({
  id: l.id,
  item_id: l.item_id,
  item_name: l.item_name,
  owner_name: l.owner_name,
  borrower_name: l.borrower_name,
  return_date: l.return_date,
});

async function MyStuff() {
  const user = await requireUser();
  const s = await getMyStuff(user.id);
  const data: StuffData = {
    day: s.day,
    lent: s.lent.map(toLoan),
    borrowed: s.borrowed.map(toLoan),
    waitingOnMe: s.waitingOnMe.map(toLoan),
    myRequests: s.myRequests.map(toLoan),
    mine: s.mine.map((i) => ({ id: i.id, name: i.name, category: i.category, status: i.status })),
  };
  return <MyStuffTabs data={data} />;
}
