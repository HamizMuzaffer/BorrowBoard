"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/actions/lending";
import { CATEGORIES } from "@/lib/status";

type Props = {
  action: (prev: FormState, form: FormData) => Promise<FormState>;
  initial?: { name: string; category: string; description: string | null };
  submitLabel: string;
  cancelHref: string;
};

export function ItemForm({ action, initial, submitLabel, cancelHref }: Props) {
  const [state, run, pending] = useActionState(action, {});
  const v = state.values ?? { name: initial?.name ?? "", category: initial?.category ?? "", description: initial?.description ?? "" };

  return (
    // key resets the uncontrolled fields to the values sent back after an error
    <form action={run} className="auth-form item-form" key={JSON.stringify(state.values ?? null)} noValidate>
      {state.error && (
        <p className="auth-msg err" role="alert">
          {state.error}
        </p>
      )}
      <div className="field">
        <label htmlFor="name">Item name</label>
        <input id="name" name="name" type="text" required maxLength={80} placeholder="e.g. TI-84 Plus calculator" defaultValue={v.name} />
      </div>
      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" required defaultValue={v.category}>
          <option value="" disabled>
            Pick a category
          </option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="description">
          Notes <span className="opt">(optional)</span>
        </label>
        <textarea id="description" name="description" rows={3} maxLength={500} placeholder="Condition, what's included, where to collect it" defaultValue={v.description ?? ""} />
      </div>
      <div className="form-actions">
        <button className="btn btn-mint" type="submit" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link className="btn btn-line" href={cancelHref}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
