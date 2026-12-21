import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/AuthForms";

export const metadata: Metadata = { title: "Create an account · BorrowBoard" };

export default function SignupPage() {
  return (
    <div className="auth-card">
      <span className="label">Takes about a minute</span>
      <h1 className="h2">Start lending</h1>
      <p className="auth-sub">Create an account to list your things and borrow from others.</p>
      <SignupForm />
    </div>
  );
}
