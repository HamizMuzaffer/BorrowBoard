import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "The board · BorrowBoard" };

// Placeholder until the board (items, search, filters) is built.
export default function BoardPage() {
  return (
    <section>
      <span className="label">The board</span>
      <h1 className="h2">Everything you can borrow</h1>
      <Suspense fallback={<p className="app-sub">Loading…</p>}>
        <Greeting />
      </Suspense>
    </section>
  );
}

async function Greeting() {
  const user = await requireUser();
  return <p className="app-sub">Hi {user.name}. Items will show up here once the board is built.</p>;
}
