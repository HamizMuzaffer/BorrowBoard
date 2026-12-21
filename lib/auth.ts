import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type CurrentUser = { id: string; email: string; name: string };

/**
 * The signed-in user, or null. Reads the session cookie, so call it only from
 * a component inside a <Suspense> boundary (required with Cache Components).
 * Deduplicated per request.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) return null;

  const email = typeof claims.email === "string" ? claims.email : "";
  // The profile row is the source of truth for the display name (editable on /profile).
  const { data: profile } = await supabase.from("profiles").select("name").eq("id", claims.sub).maybeSingle();
  const meta = (claims.user_metadata ?? {}) as { name?: unknown };
  const metaName = typeof meta.name === "string" ? meta.name.trim() : "";
  const name = profile?.name || metaName || email.split("@")[0] || "Someone";
  if (!profile) {
    // Self-heal: the sign-up trigger normally creates this row, and items need it
    // (items.owner_id → profiles). Allowed by 0003_profile_self_heal.sql.
    await supabase.from("profiles").upsert({ id: claims.sub, name: name.slice(0, 40) }, { onConflict: "id", ignoreDuplicates: true });
  }
  return { id: claims.sub, email, name };
});

/** The signed-in user; sends signed-out visitors to /login. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "?";
  const second = parts.length > 1 ? parts[parts.length - 1][0] : (parts[0]?.[1] ?? "");
  return (first + second).toUpperCase();
}
