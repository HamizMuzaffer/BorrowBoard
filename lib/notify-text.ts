// Wording for notifications, shared by the server (the list) and the browser (live toasts).
import { formatDate } from "@/lib/status";

export type NotificationKind = "requested" | "approved" | "declined" | "returned" | "cancelled" | "removed" | "overdue";

export type NotificationView = {
  /** Stored notifications use their row id; overdue alerts use "overdue:<request id>". */
  id: string;
  kind: NotificationKind;
  actor: string;
  item_id: string | null;
  item_name: string;
  return_date: string | null;
  created_at: string;
  unread: boolean;
  /** Overdue alerts only: whether the signed-in user is the borrower. */
  mine?: boolean;
};

/** One line of text, with the item name returned separately so it can be bolded. */
export function notificationText(n: Pick<NotificationView, "kind" | "actor" | "return_date" | "mine">, today?: string) {
  const due = n.return_date ? formatDate(n.return_date, today) : "";
  switch (n.kind) {
    case "requested":
      return { before: `${n.actor} wants to borrow `, after: due ? ` until ${due}.` : "." };
    case "approved":
      return { before: `${n.actor} approved your request for `, after: due ? `. Return it by ${due}.` : "." };
    case "declined":
      return { before: `${n.actor} declined your request for `, after: "." };
    case "returned":
      return { before: `${n.actor} marked `, after: " as returned. Thanks!" };
    case "cancelled":
      return { before: `${n.actor} cancelled their request for `, after: "." };
    case "removed":
      return { before: `${n.actor} removed `, after: ", so your request was closed." };
    case "overdue":
      return n.mine
        ? { before: "", after: ` was due back ${due}. Return it to ${n.actor}.` }
        : { before: `${n.actor} is late returning `, after: ` (due ${due}).` };
  }
}

/** Short toast text for a live notification, which arrives without the other person's name. */
export function toastText(kind: NotificationKind, item: string) {
  switch (kind) {
    case "requested":
      return `New request for ${item}`;
    case "approved":
      return `Approved: you can borrow ${item}`;
    case "declined":
      return `Your request for ${item} was declined`;
    case "returned":
      return `${item} was marked returned`;
    case "cancelled":
      return `A request for ${item} was cancelled`;
    case "removed":
      return `${item} was removed by its owner`;
    case "overdue":
      return `${item} is overdue`;
  }
}

/** "just now", "5m ago", "3h ago", "2d ago", then a date. */
export function timeAgo(iso: string, now = Date.now()) {
  const mins = Math.floor((now - Date.parse(iso)) / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso.slice(0, 10));
}
