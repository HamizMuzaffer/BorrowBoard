import "server-only";
import { createClient } from "@/lib/supabase/server";
import { itemStatus, type ItemStatus, type RequestStatus } from "@/lib/status";

// Dates are compared as local calendar days in the campus time zone, so an item
// turns Overdue at local midnight, whatever time zone the server runs in.
const TIME_ZONE = process.env.APP_TIME_ZONE || "Asia/Karachi";

/** Today as YYYY-MM-DD in the campus time zone. Call only after reading request data. */
export function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export type RequestRow = {
  id: string;
  item_id: string;
  borrower_id: string;
  borrower_name: string;
  return_date: string;
  status: RequestStatus;
  created_at: string;
  returned_at: string | null;
};

export type BoardItem = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  owner_id: string;
  owner_name: string;
  created_at: string;
  status: ItemStatus;
  loan: RequestRow | null;
  pending: RequestRow[];
};

type RawRequest = Omit<RequestRow, "borrower_name"> & { borrower: { name: string } | null };
type RawItem = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  owner_id: string;
  created_at: string;
  owner: { name: string } | null;
  requests: RawRequest[];
};

const ITEM_SELECT =
  "id, name, category, description, owner_id, created_at, owner:profiles(name), requests(id, item_id, borrower_id, return_date, status, created_at, returned_at, borrower:profiles(name))";

function toRequest(r: RawRequest): RequestRow {
  const { borrower, ...rest } = r;
  return { ...rest, borrower_name: borrower?.name ?? "Someone" };
}

function toItem(raw: RawItem, day: string): BoardItem & { history: RequestRow[] } {
  const requests = (raw.requests ?? []).map(toRequest).sort((a, b) => b.created_at.localeCompare(a.created_at));
  const loan = requests.find((r) => r.status === "approved") ?? null;
  const pending = requests.filter((r) => r.status === "pending").reverse(); // oldest first
  return {
    id: raw.id,
    name: raw.name,
    category: raw.category,
    description: raw.description,
    owner_id: raw.owner_id,
    owner_name: raw.owner?.name ?? "Someone",
    created_at: raw.created_at,
    status: itemStatus(loan, pending.length, day),
    loan,
    pending,
    history: requests.filter((r) => r.status === "returned" || r.status === "declined" || r.status === "cancelled"),
  };
}

/** Every item with its owner, current loan and pending requests. Newest first. */
export async function getBoardItems() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("items").select(ITEM_SELECT).order("created_at", { ascending: false });
  if (error) throw new Error(`Couldn't load the board: ${error.message}`);
  const day = today();
  return { day, items: (data as unknown as RawItem[]).map((r) => toItem(r, day)) };
}

/** One item with its full request history, or null if it doesn't exist. */
export async function getItem(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { day: today(), item: null };
  const supabase = await createClient();
  const { data, error } = await supabase.from("items").select(ITEM_SELECT).eq("id", id).maybeSingle();
  if (error) throw new Error(`Couldn't load the item: ${error.message}`);
  const day = today();
  return { day, item: data ? toItem(data as unknown as RawItem, day) : null };
}

export type Loan = RequestRow & { item_name: string; owner_id: string; owner_name: string };

/** Everything that involves this user: what they own, lend, borrow and are waiting on. */
export async function getMyStuff(userId: string) {
  const { day, items } = await getBoardItems();
  const mine = items.filter((i) => i.owner_id === userId);
  const asLoan = (i: BoardItem, r: RequestRow): Loan => ({ ...r, item_name: i.name, owner_id: i.owner_id, owner_name: i.owner_name });

  const lent = mine.filter((i) => i.loan).map((i) => asLoan(i, i.loan!));
  const waitingOnMe = mine.flatMap((i) => i.pending.map((r) => asLoan(i, r)));
  const borrowed = items.filter((i) => i.loan?.borrower_id === userId).map((i) => asLoan(i, i.loan!));
  const myRequests = items.flatMap((i) => i.pending.filter((r) => r.borrower_id === userId).map((r) => asLoan(i, r)));

  const byDue = (a: Loan, b: Loan) => a.return_date.localeCompare(b.return_date);
  return {
    day,
    mine,
    lent: lent.sort(byDue),
    borrowed: borrowed.sort(byDue),
    waitingOnMe,
    myRequests,
  };
}

/** Calendar day (YYYY-MM-DD, campus time zone) of a timestamp. */
function dayOf(ts: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ts));
}

/** Counts for the profile page, including the borrower's on-time return record. */
export async function getProfileStats(userId: string) {
  const { day, items } = await getBoardItems();
  const mine = items.filter((i) => i.owner_id === userId);
  const borrowedNow = items.filter((i) => i.loan?.borrower_id === userId);
  const returnedByMe = items.flatMap((i) => i.history.filter((r) => r.borrower_id === userId && r.status === "returned" && r.returned_at));
  const onTime = returnedByMe.filter((r) => dayOf(r.returned_at!) <= r.return_date).length;
  return {
    listed: mine.length,
    lentNow: mine.filter((i) => i.loan).length,
    borrowedNow: borrowedNow.length,
    overdueNow: borrowedNow.filter((i) => i.status === "overdue").length + mine.filter((i) => i.status === "overdue").length,
    returned: returnedByMe.length,
    onTime,
    day,
  };
}
