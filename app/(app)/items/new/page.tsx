import type { Metadata } from "next";
import { createItem } from "@/app/actions/lending";
import { ItemForm } from "@/components/lending/ItemForm";

export const metadata: Metadata = { title: "List an item · BorrowBoard" };

export default function NewItemPage() {
  return (
    <section className="narrow">
      <span className="label">List an item</span>
      <h1 className="h2">What can you lend?</h1>
      <p className="app-sub">It goes on the board straight away. You can edit or remove it whenever you like.</p>
      <ItemForm action={createItem} submitLabel="Put it on the board" cancelHref="/board" />
    </section>
  );
}
