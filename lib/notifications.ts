import "server-only";
import { createClient } from "@/lib/supabase/server";
import { today } from "@/lib/lending";
import type { NotificationKind, NotificationView } from "@/lib/notify-text";

const LIMIT = 30;

type RawNotification = {
  id: string;
  kind: Exclude<NotificationKind, "overdue">;
  item_id: string | null;
  item_name: string;
  return_date: string | null;
  read_at: string | null;
  created_at: string;
  actor: { name: string } | null;
};

type RawLoan = {
  id: string;
  return_date: string;
  borrower_id: string;
  decided_at: string | null;
  created_at: string;
  borrower: { name: string } | null;
  item: { id: string; name: string; owner_id: string; owner: { name: string } | null } | null;
};

/**
 * The user's latest notifications, newest first, with overdue alerts on top.
 * Overdue alerts aren't stored (a date passing changes no row); they last until
 * the item is marked returned. `unread` counts both.
 */
export async function getNotifications(userId: string) {
  const supabase = await createClient();
  const [list, unread, loans] = await Promise.all([
    supabase
      .from("notifications")
      .select("id, kind, item_id, item_name, return_date, read_at, created_at, actor:profiles!actor_id(name)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(LIMIT),
    supabase.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", userId).is("read_at", null),
    supabase
      .from("requests")
      .select("id, return_date, borrower_id, decided_at, created_at, borrower:profiles(name), item:items!inner(id, name, owner_id, owner:profiles(name))")
      .eq("status", "approved"),
  ]);
  if (list.error) throw new Error(`Couldn't load notifications: ${list.error.message}`);
  if (loans.error) throw new Error(`Couldn't load loans: ${loans.error.message}`);

  const day = today();
  const overdue: NotificationView[] = (loans.data as unknown as RawLoan[])
    .filter((l) => l.item && l.return_date < day && (l.borrower_id === userId || l.item.owner_id === userId))
    .sort((a, b) => a.return_date.localeCompare(b.return_date))
    .map((l) => {
      const mine = l.borrower_id === userId;
      return {
        id: `overdue:${l.id}`,
        kind: "overdue",
        actor: (mine ? l.item!.owner?.name : l.borrower?.name) ?? "Someone",
        item_id: l.item!.id,
        item_name: l.item!.name,
        return_date: l.return_date,
        created_at: l.decided_at ?? l.created_at,
        unread: true,
        mine,
      };
    });

  const stored: NotificationView[] = (list.data as unknown as RawNotification[]).map((n) => ({
    id: n.id,
    kind: n.kind,
    actor: n.actor?.name ?? "Someone",
    item_id: n.item_id,
    item_name: n.item_name,
    return_date: n.return_date,
    created_at: n.created_at,
    unread: !n.read_at,
  }));

  return { day, items: [...overdue, ...stored], unread: (unread.count ?? 0) + overdue.length, overdue: overdue.length };
}
