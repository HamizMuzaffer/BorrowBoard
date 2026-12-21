"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ProfileState = { error?: string; saved?: boolean; values?: { name: string } };

export async function updateProfile(_prev: ProfileState, form: FormData): Promise<ProfileState> {
  const name = String(form.get("name") ?? "").trim().replace(/\s+/g, " ");
  const values = { name };
  if (name.length < 2) return { error: "Enter your name (at least 2 letters).", values };
  if (name.length > 40) return { error: "Keep your name under 40 characters.", values };

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect("/login");
  const userId = claims.claims.sub;

  const { data, error } = await supabase.from("profiles").update({ name }).eq("id", userId).select("id");
  if (error || !data?.length) return { error: "Couldn't save your name. Please try again.", values };
  // Keep the account's metadata in step (not critical if it fails).
  await supabase.auth.updateUser({ data: { name } });

  revalidatePath("/", "layout");
  return { saved: true, values };
}
