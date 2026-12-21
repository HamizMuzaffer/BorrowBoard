"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/app/actions/auth";

const initial: AuthState = {};

function Message({ state }: { state: AuthState }) {
  if (state.error) return <p className="auth-msg err" role="alert">{state.error}</p>;
  if (state.notice) return <p className="auth-msg ok" role="status">{state.notice}</p>;
  return null;
}

/** Shown on /login after a successful sign-up (/login?created=1). */
export function SignupDoneNotice() {
  const created = useSearchParams().get("created") === "1";
  if (!created) return null;
  return (
    <p className="auth-msg ok" role="status">
      Account created. Log in with your email and password.
    </p>
  );
}

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initial);
  return (
    <form action={action} className="auth-form" noValidate>
      <Message state={state} />
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <button className="btn btn-mint auth-submit" type="submit" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </button>
      <p className="auth-alt">
        New here? <Link href="/signup">Create an account</Link>
      </p>
    </form>
  );
}

export function SignupForm() {
  const [state, action, pending] = useActionState(signUp, initial);
  return (
    <form action={action} className="auth-form" noValidate>
      <Message state={state} />
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={40} placeholder="e.g. Sara Khan" defaultValue={state.values?.name} />
        <span className="hint">Shown on the board when you lend or borrow.</span>
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" required minLength={6} />
        <span className="hint">At least 6 characters.</span>
      </div>
      <button className="btn btn-mint auth-submit" type="submit" disabled={pending}>
        {pending ? "Creating account…" : "Create account"}
      </button>
      <p className="auth-alt">
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </form>
  );
}
