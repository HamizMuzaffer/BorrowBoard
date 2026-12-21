import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm, SignupDoneNotice } from "@/components/auth/AuthForms";

export const metadata: Metadata = { title: "Log in · BorrowBoard" };

export default function LoginPage() {
  return (
    <div className="auth-card">
      <span className="label">Welcome back</span>
      <h1 className="h2">Log in</h1>
      <p className="auth-sub">Switching user? Log in with their email and password.</p>
      {/* Reads the URL, so it sits in its own boundary and the page stays static. */}
      <Suspense fallback={null}>
        <SignupDoneNotice />
      </Suspense>
      <LoginForm />
    </div>
  );
}
