"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/actions/lending";

type Props = { action: (prev: FormState, form: FormData) => Promise<FormState> };

/** Request an item until a chosen date. No minimum date: past dates are allowed on purpose. */
export function RequestForm({ action }: Props) {
  const [state, run, pending] = useActionState(action, {});
  return (
    <form action={run} className="request-form" noValidate>
      <div className="field">
        <label htmlFor="return_date">I&apos;ll bring it back by</label>
        <input id="return_date" name="return_date" type="date" required defaultValue={state.values?.return_date} />
      </div>
      <button className="btn btn-mint" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request it"}
      </button>
      {state.error && (
        <p className="auth-msg err" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}
