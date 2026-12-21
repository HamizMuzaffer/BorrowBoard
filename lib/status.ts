// Item status rules, shared by server and client code.
// Status is never stored: it is worked out from the item's requests.

export const CATEGORIES = ["Electronics", "Books", "Lab gear", "Sports", "Outdoors", "Stationery", "Other"] as const;
export type Category = (typeof CATEGORIES)[number];

export type ItemStatus = "available" | "requested" | "lent" | "overdue";
export type RequestStatus = "pending" | "approved" | "declined" | "returned" | "cancelled";

export const STATUS_LABEL: Record<ItemStatus, string> = {
  available: "Available",
  requested: "Requested",
  lent: "Lent out",
  overdue: "Overdue",
};

/** Overdue = lent out (approved), return date before today, not yet returned. */
export function isOverdue(returnDate: string, today: string) {
  return returnDate < today; // both YYYY-MM-DD, so text order is date order
}

export function itemStatus(loan: { return_date: string } | null, pendingCount: number, today: string): ItemStatus {
  if (loan) return isOverdue(loan.return_date, today) ? "overdue" : "lent";
  return pendingCount > 0 ? "requested" : "available";
}

export function isFree(s: ItemStatus) {
  return s === "available" || s === "requested";
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-18" → "18 Dec" (adds the year when it differs from `today`'s). */
export function formatDate(ymd: string, today?: string) {
  const [y, m, d] = ymd.split("-");
  const base = `${Number(d)} ${MONTHS[Number(m) - 1]}`;
  return today && today.slice(0, 4) !== y ? `${base} ${y}` : base;
}

/** Whole days from `a` to `b` (both YYYY-MM-DD). */
export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

export function dueText(returnDate: string, today: string) {
  const days = daysBetween(today, returnDate);
  if (days < 0) return `${-days} day${days === -1 ? "" : "s"} overdue`;
  if (days === 0) return "due today";
  if (days === 1) return "due tomorrow";
  return `due ${formatDate(returnDate, today)}`;
}

/** Tile colour for each category's icon. */
export const CATEGORY_TILE: Record<string, string> = {
  Electronics: "#DCE8FF",
  Books: "#DDF5E9",
  "Lab gear": "#FFF1CC",
  Sports: "#FCE3D6",
  Outdoors: "#F2D58C",
  Stationery: "#ECE3F7",
  Other: "#ECEAE3",
};
