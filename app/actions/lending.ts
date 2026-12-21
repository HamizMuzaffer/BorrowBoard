"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CATEGORIES } from "@/lib/status";

export type FormState = { error?: string; values?: Record<string, string> };
export type ActionResult = { error?: string };

// Messages for the errors raised by the database rules (supabase/migrations/0002_lending.sql).
const DB_ERRORS: Record<string, string> = {
  not_signed_in: "Your session ended. Log in again.",
  item_not_found: "That item no longer exists.",
  request_not_found: "That request no longer exists.",
  own_item: "You can't request your own item.",
  already_lent: "This item is already lent out, so it can't be requested or approved right now.",
  already_requested: "You already have a request waiting on this item.",
  not_owner: "Only the item's owner can do that.",
  not_borrower: "Only the person who asked can cancel this request.",
  not_pending: "This request has already been answered.",
  not_lent: "This item isn't lent out.",
  item_is_lent: "This item is lent out. Mark it returned before removing it.",
  return_date_required: "Pick a return date.",
};

function dbError(message: string | undefined, fallback: string) {
  const key = Object.keys(DB_ERRORS).find((k) => message?.includes(k));
  return key ? DB_ERRORS[key] : fallback;
}

// Every page that shows items or loans reads fresh data after a change.
function refreshAll() {
  revalidatePath("/", "layout");
}

const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

function readItem(form: FormData) {
  const values = {
    name: text(form, "name").replace(/\s+/g, " "),
    category: text(form, "category"),
    description: text(form, "description"),
  };
  let error: string | undefined;
  if (!values.name) error = "Give the item a name.";
  else if (values.name.length > 80) error = "Keep the name under 80 characters.";
  else if (!(CATEGORIES as readonly string[]).includes(values.category)) error = "Pick a category.";
  else if (values.description.length > 500) error = "Keep the description under 500 characters.";
  return { values, error };
}

async function signedInUserId() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");
  return { supabase, userId: data.claims.sub };
}

// ---------- items ----------

export async function createItem(_prev: FormState, form: FormData): Promise<FormState> {
  const { values, error } = readItem(form);
  if (error) return { error, values };
  const { supabase, userId } = await signedInUserId();
  const { data, error: dbErr } = await supabase
    .from("items")
    .insert({ owner_id: userId, name: values.name, category: values.category, description: values.description || null })
    .select("id")
    .single();
  if (dbErr) return { error: "Couldn't save the item. Please try again.", values };
  refreshAll();
  redirect(`/items/${data.id}`);
}

export async function updateItem(itemId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const { values, error } = readItem(form);
  if (error) return { error, values };
  const { supabase } = await signedInUserId();
  const { data, error: dbErr } = await supabase
    .from("items")
    .update({ name: values.name, category: values.category, description: values.description || null })
    .eq("id", itemId)
    .select("id");
  if (dbErr) return { error: "Couldn't save your changes. Please try again.", values };
  if (!data?.length) return { error: DB_ERRORS.not_owner, values }; // RLS filtered it out
  refreshAll();
  redirect(`/items/${itemId}`);
}

export async function deleteItem(itemId: string): Promise<ActionResult> {
  const { supabase } = await signedInUserId();
  const { data, error } = await supabase.from("items").delete().eq("id", itemId).select("id");
  if (error) return { error: dbError(error.message, "Couldn't remove the item. Please try again.") };
  if (!data?.length) return { error: DB_ERRORS.not_owner };
  refreshAll();
  redirect("/my-stuff");
}

// ---------- requests ----------

export async function requestItem(itemId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const returnDate = text(form, "return_date");
  const values = { return_date: returnDate };
  // Past dates are allowed on purpose (the brief asks for it, to test Overdue).
  if (!/^\d{4}-\d{2}-\d{2}$/.test(returnDate) || Number.isNaN(Date.parse(returnDate))) {
    return { error: "Pick a return date.", values };
  }
  const { supabase } = await signedInUserId();
  const { error } = await supabase.rpc("request_item", { p_item_id: itemId, p_return_date: returnDate });
  if (error) return { error: dbError(error.message, "Couldn't send the request. Please try again."), values };
  refreshAll();
  return {};
}

async function requestRpc(fn: string, requestId: string, fallback: string): Promise<ActionResult> {
  const { supabase } = await signedInUserId();
  const { error } = await supabase.rpc(fn, { p_request_id: requestId });
  if (error) return { error: dbError(error.message, fallback) };
  refreshAll();
  return {};
}

export async function approveRequest(requestId: string) {
  return requestRpc("approve_request", requestId, "Couldn't approve the request. Please try again.");
}
export async function declineRequest(requestId: string) {
  return requestRpc("decline_request", requestId, "Couldn't decline the request. Please try again.");
}
export async function markReturned(requestId: string) {
  return requestRpc("mark_returned", requestId, "Couldn't mark it returned. Please try again.");
}
export async function cancelRequest(requestId: string) {
  return requestRpc("cancel_request", requestId, "Couldn't cancel the request. Please try again.");
}
