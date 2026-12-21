import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "My Stuff · BorrowBoard" };

// Placeholder until My Stuff (lent, borrowed, overdue, requests) is built.
export default function MyStuffPage() {
  return (
    <section>
      <span className="label">My Stuff</span>
      <h1 className="h2">Lent, borrowed and running late</h1>
      <Suspense fallback={<p className="app-sub">Loading…</p>}>
        <Greeting />
      </Suspense>
    </section>
  );
}

async function Greeting() {
  const user = await requireUser();
  return <p className="app-sub">Signed in as {user.email}. Your loans will show up here.</p>;
}
