import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BoardClient, type BoardCard } from "@/components/lending/BoardClient";
import { requireUser } from "@/lib/auth";
import { getBoardItems } from "@/lib/lending";

export const metadata: Metadata = { title: "The board · BorrowBoard" };

export default function BoardPage() {
  return (
    <section>
      <div className="page-head">
        <div>
          <span className="label">The board</span>
          <h1 className="h2">Everything you can borrow</h1>
        </div>
        <Link className="btn btn-mint" href="/items/new">
          + List an item
        </Link>
      </div>
      <Suspense fallback={<p className="app-sub">Loading the board…</p>}>
        <Board />
      </Suspense>
    </section>
  );
}

async function Board() {
  const user = await requireUser();
  const { day, items } = await getBoardItems();
  const cards: BoardCard[] = items.map((i) => ({
    id: i.id,
    name: i.name,
    category: i.category,
    owner_name: i.owner_name,
    status: i.status,
    borrower_name: i.loan?.borrower_name ?? null,
    return_date: i.loan?.return_date ?? null,
    pending_count: i.pending.length,
    mine: i.owner_id === user.id,
  }));
  return <BoardClient cards={cards} today={day} />;
}
