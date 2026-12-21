import type { Metadata } from "next";

export const metadata: Metadata = { title: "List an item · BorrowBoard" };

// Placeholder until the "list an item" form is built.
export default function NewItemPage() {
  return (
    <section>
      <span className="label">List an item</span>
      <h1 className="h2">What can you lend?</h1>
      <p className="app-sub">The form to list an item goes here.</p>
    </section>
  );
}
