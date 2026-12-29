import assert from "node:assert/strict";
import { it } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createClient } from "@supabase/supabase-js";
import { MemoEditor } from "../../components/contacts/memo-editor";
import {
  changeMemo, draftFor, eventLabel, listMemos, localDay, memoCategories,
  memoError, pageSize, saveMemo, type Memo,
} from "../contact-memos";

const today = new Date(2026, 11, 29, 23, 59);
const scope = { kind: "contact", id: 42 } as const;
const original: Memo = {
  id: "00000000-0000-4000-8000-000000000023",
  category: "Showing", event_date: "2026-01-04", body: "Look at two houses",
  follow_up_needed: true, packet_id: 18,
  create_date: "2026-12-28T22:44:11.000Z", update_date: "2026-12-29T08:00:00.123456Z",
  packets: { id: 18, label: "Buyer packet", status: "ACTIVE" },
  links: [{ contact_id: 42, contacts: null }, { contact_id: 47, contacts: null }],
};

function mockClient(response: unknown) {
  const requests: { url: URL; method: string; body: Record<string, unknown> }[] = [];
  const client = createClient("https://example.invalid", "fixture", {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: async (url, init) => {
        requests.push({
          url: new URL(String(url)), method: init?.method ?? "GET",
          body: init?.body ? JSON.parse(String(init.body)) : {},
        });
        return new Response(JSON.stringify(response), { headers: { "Content-Type": "application/json" } });
      },
    },
  });
  return { client, requests };
}

it("uses the local day for new notes and preserves the original event date when editing", () => {
  assert.equal(localDay(today), "2026-12-29");
  assert.equal(eventLabel("2026-01-04"), "Jan 4, 2026");
  const fresh = draftFor(scope, null, today);
  assert.deepEqual(fresh.contactIds, [42]);
  assert.equal(fresh.packetId, null);
  assert.equal(fresh.followUp, false);
  assert.equal(draftFor({ kind: "packet", id: 18 }, null, today).packetId, 18);
  const edit = draftFor(scope, original, today);
  assert.deepEqual(edit.contactIds, [42, 47]);
  assert.equal(edit.eventDate, "2026-01-04");
  assert.ok(memoCategories.includes("Contract executed"));
});

it("requires a contact, event date and text but never a packet or follow-up deadline", () => {
  const draft = { ...draftFor(scope, null, today), body: "Phone call", followUp: true };
  assert.equal(memoError(draft), null);
  assert.match(memoError({ ...draft, contactIds: [] })!, /contact/);
  assert.match(memoError({ ...draft, eventDate: "" })!, /date/);
  assert.match(memoError({ ...draft, body: "  \n" })!, /memo/);
});

it("uses one atomic save for two contacts and no client-supplied author", async () => {
  const { client, requests } = mockClient(original.id);
  await saveMemo(client, { ...draftFor(scope, original, today), contactIds: [42,47,42] }, original);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url.pathname, "/rest/v1/rpc/save_contact_memo");
  assert.deepEqual(requests[0].body, {
    p_id: original.id, p_expected_update: original.update_date, p_contacts: [42,47],
    p_packet: 18, p_event_date: original.event_date, p_category: "Showing",
    p_body: original.body, p_follow_up: true,
  });
});

it("uses a separate contact filter so the other linked people remain visible", async () => {
  const { client, requests } = mockClient(Array(pageSize + 1).fill(original));
  const result = await listMemos(client, scope, 0);
  assert.equal(result.more, true);
  assert.equal(result.rows.length, pageSize);
  const params = requests[0].url.searchParams;
  assert.equal(params.get("matched.contact_id"), "eq.42");
  assert.match(params.get("select")!, /links:contact_memo_contacts/);
  assert.match(params.get("select")!, /matched:contact_memo_contacts!inner/);
  assert.equal(params.get("order"), "event_date.desc,create_date.desc,id.desc");
  await listMemos(client, { kind: "packet", id: 18 }, 1);
  assert.equal(requests[1].url.searchParams.get("packet_id"), "eq.18");
  assert.equal(requests[1].url.searchParams.get("offset"), String(pageSize));
});

it("queries flagged memos once per entry and clears the flag without removing history", async () => {
  const { client, requests } = mockClient([original]);
  const result = await listMemos(client, { kind: "follow-ups" }, 0);
  assert.equal(result.rows.length, 1);
  assert.equal(requests[0].url.searchParams.get("follow_up_needed"), "eq.true");
  assert.equal(requests[0].url.searchParams.get("status"), "eq.ACTIVE");
  await changeMemo(client, original, "flag");
  assert.deepEqual(requests[1].body, { follow_up_needed: false });
  assert.equal(requests[1].url.searchParams.get("update_date"), "eq." + original.update_date);
  await changeMemo(client, original, "delete");
  assert.equal(requests[2].method, "PATCH");
  assert.deepEqual(requests[2].body, { status: "DELETED" });
  await assert.rejects(changeMemo(mockClient([]).client, original, "flag"), /Refresh/);
});

it("renders matching actions, a single flag and no due-date input", () => {
  const html = renderToStaticMarkup(<MemoEditor scope={scope} memo={original} people={[]}
    onCancel={() => {}} onSaved={() => {}} />);
  assert.equal(html.match(/>Save memo<\/button>/g)?.length, 2);
  assert.equal(html.match(/>Cancel<\/button>/g)?.length, 2);
  assert.equal(html.match(/type="date"/g)?.length, 1);
  assert.match(html, /Follow-up needed/);
  assert.match(html, /aria-checked="true"/);
  assert.match(html, /Buyer packet/);
});
