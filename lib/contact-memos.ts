import type { SupabaseClient } from "@supabase/supabase-js";
import type { Contact } from "./types/contact";

export const memoCategories = [
  "General note", "Phone call", "Text message", "Email", "Meeting",
  "Showing", "Offer submitted", "Contract executed", "Closing", "Other",
] as const;
export type MemoCategory = (typeof memoCategories)[number];

export type MemoScope =
  | { kind: "contact"; id: number; label?: string }
  | { kind: "packet"; id: number }
  | { kind: "follow-ups" };

export type Memo = {
  id: string;
  category: MemoCategory;
  event_date: string;
  body: string;
  follow_up_needed: boolean;
  packet_id: number | null;
  create_date: string;
  update_date: string;
  packets: { id: number; label: string; status: string } | null;
  links: { contact_id: number; contacts: Contact | null }[];
};

export type MemoDraft = {
  category: MemoCategory;
  eventDate: string;
  body: string;
  followUp: boolean;
  contactIds: number[];
  packetId: number | null;
};

export function localDay(now: Date) {
  return [now.getFullYear().toString().padStart(4, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")].join("-");
}

export function eventLabel(day: string) {
  // A calendar day is not a UTC instant. Avoid shifting it to the previous day.
  return new Date(day + "T12:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
}

export function draftFor(scope: MemoScope, memo: Memo | null, now: Date): MemoDraft {
  return {
    category: memo?.category ?? "General note",
    eventDate: memo?.event_date ?? localDay(now),
    body: memo?.body ?? "",
    followUp: memo?.follow_up_needed ?? (scope.kind === "follow-ups"),
    contactIds: memo ? memo.links.map((link) => link.contact_id)
      : scope.kind === "contact" ? [scope.id] : [],
    packetId: memo ? memo.packet_id : scope.kind === "packet" ? scope.id : null,
  };
}

export function memoError(draft: MemoDraft) {
  if (!draft.contactIds.length) return "Select at least one contact.";
  if (!draft.eventDate) return "Enter an event date.";
  if (!draft.body.trim()) return "Enter a memo.";
  if (draft.body.length > 10000) return "Keep your memo under 10,001 characters.";
  return null;
}

export const pageSize = 10;

// The same author-only policies as Follow-ups apply to both sides of this join.
// Fetch only identifiers, independently of the memo history's ten-row pages.
export async function followUpContactIds(client: SupabaseClient) {
  const ids = new Set<number>();
  const batch = 500;
  for (let offset = 0; ; offset += batch) {
    const { data, error } = await client.from("contact_memo_contacts")
      .select("contact_id,memo:contact_memos!inner(id)")
      .eq("memo.status", "ACTIVE")
      .eq("memo.follow_up_needed", true)
      .order("contact_id").order("memo_id")
      .range(offset, offset + batch - 1);
    if (error) throw new Error("Could not load follow-up flags.");
    for (const row of data) ids.add(row.contact_id);
    if (data.length < batch) return ids;
  }
}

export async function listMemos(client: SupabaseClient, scope: MemoScope, page: number) {
  // A separate filter join keeps the other contacts on a shared memo visible.
  const select = `
    id, category, event_date, body, follow_up_needed, packet_id, create_date, update_date,
    packets(id,label,status),
    links:contact_memo_contacts(contact_id,contacts(
      id,status,contact_type,preferred_name,first_name,middle_name,last_name,suffix,entity_name
    ))
    ${scope.kind === "contact" ? ",matched:contact_memo_contacts!inner(contact_id)" : ""}
  `;
  let query = client.from("contact_memos").select(select).eq("status", "ACTIVE");
  if (scope.kind === "contact") query = query.eq("matched.contact_id", scope.id);
  if (scope.kind === "packet") query = query.eq("packet_id", scope.id);
  if (scope.kind === "follow-ups") query = query.eq("follow_up_needed", true);
  const { data, error } = await query
    .order("event_date", { ascending: false })
    .order("create_date", { ascending: false })
    .order("id", { ascending: false })
    .range(page * pageSize, (page + 1) * pageSize);
  if (error) throw new Error("Could not load your memos. Please try again.");
  const results = data as unknown as Memo[];
  return { rows: results.slice(0, pageSize), more: results.length > pageSize };
}

export async function saveMemo(client: SupabaseClient, draft: MemoDraft, memo: Memo | null) {
  const problem = memoError(draft);
  if (problem) throw new Error(problem);
  const { error } = await client.rpc("save_contact_memo", {
    p_id: memo?.id ?? null,
    p_expected_update: memo?.update_date ?? null,
    p_contacts: [...new Set(draft.contactIds)],
    p_packet: draft.packetId,
    p_event_date: draft.eventDate,
    p_category: draft.category,
    p_body: draft.body.trim(),
    p_follow_up: draft.followUp,
  });
  if (error) {
    if (error.code === "P0001") throw new Error(error.message);
    throw new Error("Memo could not be saved. Check your contacts and packet and try again.");
  }
}

export async function changeMemo(client: SupabaseClient, memo: Memo, action: "flag" | "delete") {
  const patch = action === "flag" ? { follow_up_needed: !memo.follow_up_needed } : { status: "DELETED" };
  const { data, error } = await client.from("contact_memos").update(patch)
    .eq("id", memo.id).eq("status", "ACTIVE").eq("update_date", memo.update_date)
    .select("id").maybeSingle();
  if (error || !data) throw new Error("Memo could not be updated. Refresh to see the latest version.");
}
