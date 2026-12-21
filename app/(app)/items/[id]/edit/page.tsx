import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { updateItem } from "@/app/actions/lending";
import { ItemForm } from "@/components/lending/ItemForm";
import { requireUser } from "@/lib/auth";
import { getItem } from "@/lib/lending";

export const metadata: Metadata = { title: "Edit item · BorrowBoard" };

export default function EditItemPage({ params }: PageProps<"/items/[id]/edit">) {
  return (
    <section className="narrow">
      <span className="label">Edit item</span>
      <Suspense fallback={<p className="app-sub">Loading…</p>}>
        {params.then(({ id }) => (
          <EditForm id={id} />
        ))}
      </Suspense>
    </section>
  );
}

async function EditForm({ id }: { id: string }) {
  const user = await requireUser();
  const { item } = await getItem(id);
  if (!item) notFound();
  if (item.owner_id !== user.id) redirect(`/items/${id}`);
  return (
    <>
      <h1 className="h2">{item.name}</h1>
      <ItemForm action={updateItem.bind(null, id)} initial={{ name: item.name, category: item.category, description: item.description }}submitLabel="Save changes" cancelHref={`/items/${id}`} />
    </>
  );
}
