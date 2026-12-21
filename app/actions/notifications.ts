"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/** Marks one notification read, or all of them when no id is given. */
export async function markNotificationsRead(id?: string): Promise<{ error?: string }> {
  if (id !== undefined && !/^[0-9a-f-]{36}$/i.test(id)) return {}; // overdue alerts aren't stored
  const supabase = await createClient();
  const { error } = await supabase.rpc("mark_notifications_read", { p_id: id ?? null });
  if (error) return { error: "Couldn't update notifications. Please try again." };
  revalidatePath("/", "layout");
  return {};
}
