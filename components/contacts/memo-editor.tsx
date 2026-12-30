"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ContactPicker } from "@/components/contacts/contact-picker";
import { AppCheckbox } from "@/components/ui/app-checkbox";
import { Button } from "@/components/ui/button";
import { FormActions } from "@/components/ui/form-actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  draftFor, memoCategories, memoError, saveMemo,
  type Memo, type MemoDraft, type MemoScope,
} from "@/lib/contact-memos";
import { createClient } from "@/lib/supabase/client";
import { loadCurrentUserDataVisibility } from "@/lib/user-preferences";

type Choice = { id: number; label: string };

function PacketPicker({ selected, onSelect }: {
  selected: Choice | null;
  onSelect: (packet: Choice | null) => void;
}) {
  const id = useId();
  const [search, setSearch] = useState("");
  const [matches, setMatches] = useState<Choice[]>([]);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (selected || !open) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const client = createClient();
        const visibility = await loadCurrentUserDataVisibility(client);
        if (!visibility) throw new Error();
        let query = client.from("packets").select("id,label").eq("status", "ACTIVE")
          .order("create_date", { ascending: false }).limit(12);
        if (visibility.onlyMyData) query = query.eq("owner_user_id", visibility.userId);
        if (search.trim()) query = query.ilike("label", "%" + search.trim() + "%");
        const { data, error } = await query;
        if (error) throw error;
        if (!cancelled) {
          setMatches(data ?? []);
          setMessage(data?.length ? "" : "No matching packets.");
        }
      } catch {
        if (!cancelled) setMessage("Could not load packets. Try again.");
      }
    }, 200);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [search, open, selected]);

  return (
    <div className="space-y-2">
      <Label htmlFor={open && !selected ? id : undefined}>Packet (optional)</Label>
      {selected ? (
        <div className="flex items-center justify-between gap-3 rounded-md border p-3 text-sm">
          <span className="break-words">{selected.label} (#{selected.id})</span>
          <Button type="button" variant="outline" size="sm" onClick={() => {
            setSearch(""); setMatches([]); setOpen(false); onSelect(null);
          }}>Unlink</Button>
        </div>
      ) : !open ? (
        <div><Button type="button" variant="outline" size="sm" onClick={() => {
          setMessage("Loading packets…"); setOpen(true);
        }}>Link a packet</Button></div>
      ) : (
        <>
          <Input id={id} value={search} placeholder="Search by packet label" onChange={(event) => {
            setSearch(event.target.value); setMatches([]); setMessage("Searching…");
          }} />
          {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
          <div className="max-h-44 divide-y overflow-auto">
            {matches.map((packet) => (
              <button type="button" key={packet.id} className="block w-full p-2 text-left text-sm hover:bg-muted"
                onClick={() => onSelect(packet)}>{packet.label} (#{packet.id})</button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function MemoEditor({ scope, memo, packet, people, onSaved, onCancel, onSavingChange }: {
  scope: MemoScope;
  memo: Memo | null;
  packet?: Choice;
  people: Choice[];
  onSaved: () => void;
  onCancel: () => void;
  onSavingChange?: (saving: boolean) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState(() => draftFor(scope, memo, new Date()));
  // Only a new contact-scoped memo has a fixed recipient. Existing links stay editable.
  const origin = !memo && scope.kind === "contact" ? scope : null;
  const [showOthers, setShowOthers] = useState(false);
  const selectableIds = useMemo(() => origin
    ? draft.contactIds.filter((key) => key !== origin.id)
    : draft.contactIds, [draft.contactIds, origin]);
  const [selected, setSelected] = useState<Choice | null>(() =>
    memo ? memo.packets ?? (memo.packet_id ? { id: memo.packet_id, label: "Unavailable packet" } : null)
      : packet ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(false);
  const issue = memoError(draft);

  function patch(fields: Partial<MemoDraft>) {
    setDraft((previous) => ({ ...previous, ...fields }));
    setError("");
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending.current || issue) return;
    pending.current = true;
    setBusy(true);
    onSavingChange?.(true);
    try {
      await saveMemo(createClient(), draft, memo);
      onSaved();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save memo.");
      pending.current = false;
      setBusy(false);
    } finally {
      onSavingChange?.(false);
    }
  }

  const actions = (
    <FormActions className="border-0 pt-0">
      <Button type="button" variant="outline" onClick={onCancel} disabled={busy}>Cancel</Button>
      <Button type="submit" disabled={busy || !!issue}>{busy ? "Saving…" : "Save memo"}</Button>
    </FormActions>
  );

  return (
    <form
      onSubmit={submit}
      onKeyDown={(event) => {
        // Searching for a contact or packet must never submit the memo.
        if (event.key === "Enter" && event.target instanceof HTMLInputElement &&
            event.target.type === "text") event.preventDefault();
      }}
      className="space-y-4 rounded-lg border bg-background p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold [overflow-wrap:anywhere]">
          {memo ? "Edit memo" : origin ? `New memo for ${origin.label || "Contact #" + origin.id}` : "New memo"}
        </h3>
        {actions}
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <fieldset disabled={busy} className="min-w-0 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={id + "-date"}>Event date</Label>
            <Input id={id + "-date"} type="date" required value={draft.eventDate}
              onChange={(e) => patch({ eventDate: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor={id + "-type"}>Type</Label>
            <Select id={id + "-type"} value={draft.category}
              onChange={(e) => patch({ category: e.target.value as MemoDraft["category"] })}>
              {memoCategories.map((category) => <option key={category}>{category}</option>)}
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor={id + "-body"}>Memo</Label>
          <Textarea id={id + "-body"} value={draft.body} maxLength={10000} required
            placeholder="What happened? What do you want to remember?"
            onChange={(e) => patch({ body: e.target.value })} />
          {origin && !draft.body.trim() && (
            <p className="text-sm text-muted-foreground">Enter memo text to enable Save. No other contact is required.</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <AppCheckbox id={id + "-flag"} checked={draft.followUp}
            onCheckedChange={(followUp) => patch({ followUp })} />
          <Label htmlFor={id + "-flag"}>Follow-up needed</Label>
        </div>
        {people.some((person) => !draft.contactIds.includes(person.id)) && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            From this packet
            {people.filter((person) => !draft.contactIds.includes(person.id)).map((person) => (
              <Button type="button" size="sm" variant="outline" key={person.id}
                onClick={() => patch({ contactIds: [...draft.contactIds, person.id] })}>
                + {person.label}
              </Button>
            ))}
          </div>
        )}
        {origin && !showOthers ? (
          <Button type="button" variant="outline" size="sm" onClick={() => setShowOthers(true)}>
            Add another contact (optional)
          </Button>
        ) : (
          <ContactPicker allowReorder={false} selectedContactIds={selectableIds}
            excludeContactId={origin?.id}
            onChange={(ids) => patch({ contactIds: origin ? [origin.id, ...ids] : ids })}
            selectedLabel={origin ? "Additional contacts" : "Show this memo on"}
            emptySelectedMessage={origin ? "No additional contacts." : undefined}
            searchLabel={origin ? "Search for another contact" : "Add a contact"} />
        )}
        {memo?.links.filter((link) => link.contacts?.status !== "ACTIVE" && draft.contactIds.includes(link.contact_id))
          .map((link) => (
            <Button key={link.contact_id} type="button" size="sm" variant="outline"
              onClick={() => patch({ contactIds: draft.contactIds.filter((key) => key !== link.contact_id) })}>
              Unlink unavailable contact #{link.contact_id}
            </Button>
          ))}
        <PacketPicker selected={selected} onSelect={(choice) => {
          setSelected(choice); patch({ packetId: choice?.id ?? null });
        }} />
      </fieldset>
      {draft.contactIds.length > 1 && (
        <p className="text-sm text-muted-foreground">All selected contacts will show the same private memo. Changes apply everywhere.</p>
      )}
      {issue && !(origin && !draft.body.trim() && draft.eventDate) && (
        <p className="text-sm text-muted-foreground">{issue}</p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {actions}
    </form>
  );
}
