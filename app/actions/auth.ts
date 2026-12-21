"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  error?: string;
  notice?: string;
  values?: { name?: string; email?: string };
};

const field = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signIn(_prev: AuthState, form: FormData): Promise<AuthState> {
  const email = field(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  const values = { email };

  if (!EMAIL.test(email)) return { error: "Enter a valid email address.", values };
  if (!password) return { error: "Enter your password.", values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === "email_not_confirmed") {
      return { error: "This email isn't confirmed yet. Check your inbox for the confirmation link.", values };
    }
    return { error: "Wrong email or password.", values };
  }
  redirect("/board");
}

export async function signUp(_prev: AuthState, form: FormData): Promise<AuthState> {
  const name = field(form, "name").replace(/\s+/g, " ");
  const email = field(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  const values = { name, email };

  if (name.length < 2) return { error: "Enter your name (at least 2 letters).", values };
  if (name.length > 40) return { error: "Keep your name under 40 characters.", values };
  if (!EMAIL.test(email)) return { error: "Enter a valid email address.", values };
  if (password.length < 6) return { error: "Use a password of at least 6 characters.", values };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
  if (error) {
    if (error.code === "user_already_exists") return { error: "That email already has an account. Log in instead.", values };
    if (error.code === "weak_password") return { error: error.message, values };
    return { error: "Couldn't create the account. Please try again.", values };
  }
  // Sign-up ends at the login page: drop any session Supabase opened,
  // so the person logs in with the account they just made.
  if (data.session) await supabase.auth.signOut();
  redirect("/login?created=1");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
