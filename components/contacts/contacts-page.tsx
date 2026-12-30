"use client";

import { ContactForm } from "@/components/contacts/contact-form";
import { MemoEditor } from "@/components/contacts/memo-editor";
import { followUpContactIds } from "@/lib/contact-memos";
import { Flag } from "lucide-react";
import { ListEmptyState } from "@/components/list-empty-state";
import { ListPageHeader } from "@/components/list-page-header";
import { ListRowActions } from "@/components/list-row-actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { InfoDialog } from "@/components/ui/info-dialog";
import { createClient } from "@/lib/supabase/client";
import { loadCurrentUserDataVisibility } from "@/lib/user-preferences";
import { saveContactWithOptionalProperty } from "@/lib/contact-save";
import {
  PROPERTY_DUPLICATE_TITLE,
  formatPropertyDuplicateInfoMessage,
} from "@/lib/property-duplicate";
import {
  type Contact,
  contactToInput,
  emptyContactInput,
  formatContactDisplayName,
  validateContactInput,
} from "@/lib/types/contact";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACTS_LIST_RESET_EVENT } from "@/lib/contacts-list-reset";
import { useScrollEditorIntoView } from "@/lib/ui/use-scroll-editor-into-view";

type FormMode = "hidden" | "create" | "edit";

export function ContactsPage() {
  const pathname = usePathname();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [memoContact, setMemoContact] = useState<Contact | null>(null);
  const memoDialog = useRef<HTMLDialogElement>(null);
  const savingMemo = useRef(false);
  const [memoNotice, setMemoNotice] = useState("");
  const [flaggedIds, setFlaggedIds] = useState<Set<number>>(new Set());
  const [flagError, setFlagError] = useState(false);
  const [flagRevision, setFlagRevision] = useState(0);
  const refreshFlags = useCallback(() => setFlagRevision((value) => value + 1), []);

  useEffect(() => {
    if (memoContact) memoDialog.current?.showModal();
  }, [memoContact]);

  useEffect(() => {
    if (pathname !== "/contacts") return;
    let current = true;
    followUpContactIds(createClient()).then((ids) => {
      if (!current) return;
      setFlaggedIds(ids);
      setFlagError(false);
    }).catch(() => {
      if (!current) return;
      setFlaggedIds(new Set());
      setFlagError(true);
    });
    return () => { current = false; };
  }, [pathname, flagRevision]);

  useEffect(() => {
    if (pathname !== "/contacts") return;
    window.addEventListener("focus", refreshFlags);
    window.addEventListener("pageshow", refreshFlags);
    return () => {
      window.removeEventListener("focus", refreshFlags);
      window.removeEventListener("pageshow", refreshFlags);
    };
  }, [pathname, refreshFlags]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formMode, setFormMode] = useState<FormMode>("hidden");
  const [editingContactId, setEditingContactId] = useState<number | null>(null);
  const [formValue, setFormValue] = useState(emptyContactInput());
  const [addAddressAsProperty, setAddAddressAsProperty] = useState(false);
  const [propertyDuplicateMessage, setPropertyDuplicateMessage] = useState<
    string | null
  >(null);
  const [contactPendingDelete, setContactPendingDelete] =
    useState<Contact | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const formPanelRef = useRef<HTMLDivElement>(null);

  const loadContacts = useCallback(async () => {
    const supabase = createClient();
    setIsLoading(true);
    setListError(null);

    const visibility = await loadCurrentUserDataVisibility(supabase);

    let query = supabase
      .from("contacts")
      .select("*")
      .eq("status", "ACTIVE")
      .order("last_name", { ascending: true, nullsFirst: false })
      .order("entity_name", { ascending: true, nullsFirst: false });

    if (visibility?.onlyMyData) {
      query = query.eq("owner_user_id", visibility.userId);
    }

    const trimmedSearch = searchQuery.trim();
    if (trimmedSearch) {
      const term = `%${trimmedSearch}%`;
      query = query.or(
        [
          `first_name.ilike.${term}`,
          `last_name.ilike.${term}`,
          `preferred_name.ilike.${term}`,
          `entity_name.ilike.${term}`,
          `company_name.ilike.${term}`,
          `trec_license_number.ilike.${term}`,
          `email.ilike.${term}`,
          `phone_primary.ilike.${term}`,
          `phone_secondary.ilike.${term}`,
        ].join(","),
      );
    }

    const { data, error } = await query;

    if (error) {
      setListError(error.message);
      setContacts([]);
    } else {
      setContacts((data as Contact[]) ?? []);
    }

    setIsLoading(false);
  }, [searchQuery]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      void loadContacts();
    }, 250);

    return () => clearTimeout(timeout);
  }, [loadContacts]);

  const closeForm = useCallback(() => {
    setFormMode("hidden");
    setEditingContactId(null);
    setFormValue(emptyContactInput());
    setAddAddressAsProperty(false);
    setFormError(null);
  }, []);

  useEffect(() => {
    if (pathname === "/contacts") {
      closeForm();
      setMemoNotice("");
    }
  }, [pathname, closeForm]);

  useEffect(() => {
    const handleReset = () => {
      closeForm();
      setMemoNotice("");
      refreshFlags();
    };

    window.addEventListener(CONTACTS_LIST_RESET_EVENT, handleReset);
    return () => {
      window.removeEventListener(CONTACTS_LIST_RESET_EVENT, handleReset);
    };
  }, [closeForm, refreshFlags]);

  useScrollEditorIntoView(formPanelRef, formMode, editingContactId);

  const openCreateForm = () => {
    setFormMode("create");
    setEditingContactId(null);
    setFormValue(emptyContactInput());
    setAddAddressAsProperty(false);
    setFormError(null);
  };

  const openEditForm = (contact: Contact) => {
    setFormMode("edit");
    setEditingContactId(contact.id);
    setFormValue(contactToInput(contact));
    setAddAddressAsProperty(false);
    setFormError(null);
  };

  const handleSave = async () => {
    const validationError = validateContactInput(formValue);

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    const supabase = createClient();

    try {
      const result = await saveContactWithOptionalProperty(supabase, {
        contact: formValue,
        addAddressAsProperty,
        mode: formMode === "create" ? "create" : "edit",
        contactId: editingContactId ?? undefined,
      });

      if (result.propertyDuplicateSkipped && result.duplicatePropertyAddress) {
        setPropertyDuplicateMessage(
          formatPropertyDuplicateInfoMessage(result.duplicatePropertyAddress),
        );
        setAddAddressAsProperty(false);
        if (formMode === "create") {
          setFormMode("edit");
          setEditingContactId(result.contactId);
        }
        setIsSubmitting(false);
        await loadContacts();
        return;
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Failed to save contact.",
      );
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    closeForm();
    await loadContacts();
  };

  const openDeleteDialog = (contact: Contact) => {
    setContactPendingDelete(contact);
    setListError(null);
  };

  const closeDeleteDialog = () => {
    if (isDeleting) {
      return;
    }
    setContactPendingDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!contactPendingDelete) {
      return;
    }

    setIsDeleting(true);
    setListError(null);

    const supabase = createClient();
    const { error } = await supabase
      .from("contacts")
      .update({ status: "DELETED" })
      .eq("id", contactPendingDelete.id)
      .eq("status", "ACTIVE");

    setIsDeleting(false);

    if (error) {
      setListError(error.message);
      return;
    }

    if (editingContactId === contactPendingDelete.id) {
      closeForm();
    }

    setContactPendingDelete(null);
    await loadContacts();
  };

  return (
    <div className="flex w-full max-w-6xl flex-col gap-6">
      <dialog ref={memoDialog}
        aria-label={memoContact ? `Add memo for ${formatContactDisplayName(memoContact)}` : "Add memo"}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-lg bg-background text-foreground shadow-lg backdrop:bg-black/40"
        onCancel={(event) => { if (savingMemo.current) event.preventDefault(); }}
        onClose={() => setMemoContact(null)}
      >
        {memoContact && <MemoEditor key={memoContact.id}
          scope={{ kind: "contact", id: memoContact.id, label: formatContactDisplayName(memoContact) }}
          memo={null} people={[]}
          onSavingChange={(saving) => { savingMemo.current = saving; }}
          onCancel={() => memoDialog.current?.close()}
          onSaved={() => {
            memoDialog.current?.close();
            setMemoNotice(`Memo saved for ${formatContactDisplayName(memoContact)}.`);
            refreshFlags();
          }}
        />}
      </dialog>
      <ConfirmDeleteDialog
        open={contactPendingDelete != null}
        objectType="contact"
        itemName={
          contactPendingDelete
            ? formatContactDisplayName(contactPendingDelete)
            : null
        }
        canRestore
        isConfirming={isDeleting}
        confirmingLabel="Deleting…"
        onConfirm={() => void handleConfirmDelete()}
        onCancel={closeDeleteDialog}
      />
      <InfoDialog
        open={propertyDuplicateMessage != null}
        title={PROPERTY_DUPLICATE_TITLE}
        message={propertyDuplicateMessage ?? ""}
        onClose={() => setPropertyDuplicateMessage(null)}
      />
      <ListPageHeader
        title="Contacts"
        description="Add a private memo or select View to see the contact’s history. Flags show your open follow-ups."
        action={
          formMode === "hidden" ? (
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" asChild>
                <Link href="/contacts/follow-ups">Follow-ups</Link>
              </Button>
              <Button onClick={openCreateForm}>Add contact</Button>
            </div>
          ) : undefined
        }
      />

      {formMode !== "hidden" && (
        <Card ref={formPanelRef} className="scroll-mt-6">
          <CardHeader>
            <CardTitle>
              {formMode === "create" ? "Add contact" : "Edit contact"}
            </CardTitle>
            <CardDescription>
              {formMode === "create"
                ? "Create a new active contact record."
                : "Update the selected contact record."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm
              value={formValue}
              onChange={setFormValue}
              addAddressAsProperty={addAddressAsProperty}
              onAddAddressAsPropertyChange={setAddAddressAsProperty}
              onSubmit={() => void handleSave()}
              onCancel={closeForm}
              isSubmitting={isSubmitting}
              error={formError}
              mode={formMode}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Active contacts</CardTitle>
          <CardDescription>
            Search by name, entity, email, or phone.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          {listError && <p className="text-sm text-destructive">{listError}</p>}
          {memoNotice && <p role="status" className="text-sm">{memoNotice}</p>}
          {flagError && (
            <p role="alert" className="text-sm text-destructive">
              Follow-up flags unavailable.{" "}
              <button type="button" className="underline" onClick={refreshFlags}>Retry</button>
            </p>
          )}

          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading contacts…</p>
          ) : contacts.length === 0 ? (
            <ListEmptyState
              title="No contacts yet"
              description="Add your first contact to begin building a packet."
              action={
                formMode === "hidden" ? (
                  <Button size="sm" onClick={openCreateForm}>
                    Add contact
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className={`flex flex-col gap-3 px-4 py-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                    flaggedIds.has(contact.id)
                      ? "bg-amber-50 hover:bg-amber-100/70 dark:bg-amber-950/30 dark:hover:bg-amber-950/50"
                      : "hover:bg-muted/40 focus-within:bg-muted/30"
                  }`}
                >
                  <div className="min-w-0 space-y-0.5 [overflow-wrap:anywhere]">
                    <p className="flex flex-wrap items-center gap-2 font-medium text-foreground">
                      {formatContactDisplayName(contact)}
                      {flaggedIds.has(contact.id) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-900 dark:text-amber-100">
                          <Flag aria-hidden className="size-3.5" /> Follow-up needed
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {contact.contact_type === "ENTITY"
                        ? "Entity"
                        : "Individual"}
                      {contact.email ? ` · ${contact.email}` : ""}
                      {contact.phone_primary
                        ? ` · ${contact.phone_primary}`
                        : ""}
                    </p>
                    {(contact.mailing_city || contact.mailing_state) && (
                      <p className="text-sm text-muted-foreground">
                        {[contact.mailing_city, contact.mailing_state]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    )}
                  </div>
                  <ListRowActions align="start" wrap className="sm:shrink-0 sm:justify-end">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/contacts/${contact.id}`}>View</Link>
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => {
                      setMemoNotice("");
                      setMemoContact(contact);
                    }}>
                      Add memo
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEditForm(contact)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => openDeleteDialog(contact)}
                    >
                      Delete
                    </Button>
                  </ListRowActions>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
