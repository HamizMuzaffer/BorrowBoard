"use client";

import { useActionState } from "react";
import { updateProfile, type ProfileState } from "@/app/actions/profile";

export function ProfileForm({ name }: { name: string }) {
  const [state, run, pending] = useActionState<ProfileState, FormData>(updateProfile, {});
  return (
    <form action={run} className="auth-form profile-form" noValidate>
      {state.error && (
        <p className="auth-msg err" role="alert">
          {state.error}
        </p>
      )}
      {state.saved && (
        <p className="auth-msg ok" role="status">
          Saved. Your new name shows on the board and on your requests.
        </p>
      )}
      <div className="field">
        <label htmlFor="name">Display name</label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={40} defaultValue={state.values?.name ?? name} key={state.values?.name ?? name} />
        <span className="hint">Shown to others when you lend or borrow.</span>
      </div>
      <div className="form-actions">
        <button className="btn btn-mint" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save name"}
        </button>
      </div>
    </form>
  );
}
