"use client";

import { useActionState, type ReactNode } from "react";
import type { ActionResult } from "@/app/actions/lending";

type Props = {
  /** A Server Action with its arguments already bound, e.g. approveRequest.bind(null, id). */
  action: () => Promise<ActionResult>;
  children: ReactNode;
  pendingLabel?: string;
  className?: string;
  /** Ask before running, e.g. for removing an item. */
  confirm?: string;
};

/** A one-click action button that shows its own pending state and error. */
export function ActionButton({ action, children, pendingLabel, className = "btn btn-sm btn-ink", confirm }: Props) {
  const [state, run, pending] = useActionState<ActionResult>(() => action(), {});
  return (
    <form
      action={run}
      className="act-form"
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      <button className={className} type="submit" disabled={pending}>
        {pending ? (pendingLabel ?? "Working…") : children}
      </button>
      {state.error && (
        <span className="act-err" role="alert">
          {state.error}
        </span>
      )}
    </form>
  );
}
