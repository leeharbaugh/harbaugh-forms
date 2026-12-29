"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Flag, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { MemoEditor } from "@/components/contacts/memo-editor";
import { createClient } from "@/lib/supabase/client";
import { formatContactDisplayName } from "@/lib/types/contact";
import { changeMemo, eventLabel, listMemos, type Memo, type MemoScope } from "@/lib/contact-memos";

type Choice = { id: number; label: string };

export function MemoHistory({ scope, packet, people = [] }: {
  scope: MemoScope;
  packet?: Choice;
  people?: Choice[];
}) {
  const [page, setPage] = useState(0);
  const [revision, setRevision] = useState(0);
  const [rows, setRows] = useState<Memo[]>([]);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<Memo | "new" | null>(null);
  const [removing, setRemoving] = useState<Memo | null>(null);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const { kind } = scope;
  const scopeId = scope.kind === "follow-ups" ? 0 : scope.id;
  const followUps = kind === "follow-ups";

  useEffect(() => {
    let current = true;
    const query: MemoScope = kind === "follow-ups" ? { kind } : { kind, id: scopeId };
    listMemos(createClient(), query, page).then((result) => {
      if (!current) return;
      if (page > 0 && !result.rows.length) {
        setPage(page - 1);
        return;
      }
      setRows(result.rows);
      setMore(result.more);
      setLoading(false);
    }).catch((reason) => {
      if (!current) return;
      setError(reason instanceof Error ? reason.message : "Could not load memos.");
      setRows([]);
      setMore(false);
      setLoading(false);
    });
    return () => { current = false; };
  }, [kind, scopeId, page, revision]);

  function reload(message: string, next = page) {
    setError("");
    setNotice(message);
    setLoading(true);
    setPage(next);
    setRevision((value) => value + 1);
  }

  function openEditor(value: Memo | "new") {
    setEditing(value);
    setNotice("");
    setError("");
    panel.current?.scrollIntoView({ block: "start" });
  }

  async function update(memo: Memo, action: "flag" | "delete") {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await changeMemo(createClient(), memo, action);
      reload(action === "delete" ? "Memo deleted." :
        memo.follow_up_needed ? "Follow-up cleared." : "Added to follow-ups.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not update the memo.");
    } finally {
      pending.current = false;
      setBusy(false);
      setRemoving(null);
    }
  }

  return (
    <Card id="memos" ref={panel} className="scroll-mt-6">
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <CardTitle>{followUps ? "Follow-ups" : "Memo history"}</CardTitle>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <LockKeyhole className="size-3.5" aria-hidden /> Only you can see these memos.
          </p>
        </div>
        {!editing && (
          <div className="flex flex-wrap gap-2">
            {!followUps && <Button asChild size="sm" variant="outline">
              <Link href="/contacts/follow-ups">Follow-ups</Link>
            </Button>}
            <Button size="sm" disabled={busy} onClick={() => openEditor("new")}>Add memo</Button>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {editing && <MemoEditor scope={scope} memo={editing === "new" ? null : editing}
          packet={packet} people={people} onCancel={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload("Memo saved.", 0);
            panel.current?.scrollIntoView({ block: "start" });
          }} />}
        {notice && <p role="status" className="text-sm">{notice}</p>}
        {error && <div role="alert" className="flex items-center gap-2 text-sm text-destructive">
          {error} <Button size="sm" variant="outline" onClick={() => reload("")}>Reload</Button>
        </div>}
        {loading ? <p className="text-sm text-muted-foreground">Loading memos…</p>
          : !error && !rows.length && !editing ? (
            <p className="text-sm text-muted-foreground">{followUps
              ? "No open follow-ups. Check Follow-up needed on a memo to add it here."
              : "No memos yet. Add a conversation, showing or transaction milestone."}</p>
          ) : (
            <div className="divide-y">
              {rows.map((memo) => (
                <article key={memo.id} className="space-y-2 py-4 first:pt-0 last:pb-0">
                  <header className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <time className="font-semibold" dateTime={memo.event_date}>{eventLabel(memo.event_date)}</time>
                    <span className="text-muted-foreground">{memo.category}</span>
                    {memo.follow_up_needed && <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs font-medium">
                      <Flag className="size-3.5" aria-hidden /> Follow-up needed
                    </span>}
                  </header>
                  <p className="whitespace-pre-wrap break-words text-sm leading-relaxed [overflow-wrap:anywhere]">{memo.body}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    {memo.links.map(({ contact_id, contacts }) => contacts?.status === "ACTIVE" ? (
                      <Link className="underline underline-offset-2" key={contact_id} href={`/contacts/${contact_id}`}>
                        {formatContactDisplayName(contacts)}
                      </Link>
                    ) : <span key={contact_id}>Unavailable contact #{contact_id}</span>)}
                    {memo.packet_id && (memo.packets?.status === "ACTIVE" ?
                      <Link className="underline underline-offset-2" href={`/packets/${memo.packet_id}`}>
                        Packet #{memo.packet_id} · {memo.packets.label}
                      </Link> : <span>Unavailable packet #{memo.packet_id}</span>)}
                  </div>
                  {!editing && <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" size="sm" disabled={busy} onClick={() => void update(memo, "flag")}>
                      {memo.follow_up_needed ? "Clear follow-up" : "Flag for follow-up"}
                    </Button>
                    <Button variant="ghost" size="sm" disabled={busy} onClick={() => openEditor(memo)}>Edit memo</Button>
                    <Button variant="ghost" className="text-destructive" size="sm" disabled={busy}
                      onClick={() => setRemoving(memo)}>Delete memo</Button>
                  </div>}
                </article>
              ))}
            </div>
          )}
        {!editing && !loading && (page > 0 || more) && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={busy || !page} onClick={() => reload("", page - 1)}>Newer</Button>
            <Button variant="outline" size="sm" disabled={busy || !more} onClick={() => reload("", page + 1)}>Older</Button>
          </div>
        )}
        <ConfirmDeleteDialog open={!!removing} objectType="memo"
          description="This removes the memo from every linked contact, the packet and your follow-up list. The contacts and packet will stay unchanged."
          isConfirming={busy} onConfirm={() => { if (removing) void update(removing, "delete"); }}
          onCancel={() => setRemoving(null)} />
      </CardContent>
    </Card>
  );
}
