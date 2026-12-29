"use client";

import { MemoHistory } from "@/components/contacts/memo-history";
import { formatContactDisplayName } from "@/lib/types/contact";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { InfoDialog } from "@/components/ui/info-dialog";
import { DownloadAllFormsProgressDialog } from "@/components/packets/download-all-forms-progress-dialog";
import {
  downloadAllFilledPacketForms,
} from "@/lib/packet-form-download";
import { createClient } from "@/lib/supabase/client";
import {
  formatAgreementReference,
  formatAgreementStatus,
  formatDate,
  getBuyerRepDetails,
  getOrderedContactNames,
} from "@/lib/types/buyer-rep-agreement";
import {
  type PacketForm,
  type PacketDetail,
  deletePacket,
  formatDateTime,
  formatPacketReference,
  formatPacketStatus,
  isPacketDeleted,
  PACKET_DETAIL_SELECT,
  restorePacket,
} from "@/lib/types/packet";
import { getOrderedPacketContactNames } from "@/lib/types/packet-contact";
import { formatCollectionType } from "@/lib/types/collection";
import { formatPropertyAddress } from "@/lib/types/property";
import { PacketFormsLiveEditor } from "@/components/packets/packet-forms-live-editor";
import { sortPacketForms } from "@/lib/types/packet-form";
import {
  createSigningFromPacketAction,
  getPacketSigningEligibilityAction,
} from "@/lib/signing/actions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type PacketDetailProps = {
  packetId: number;
};

export function PacketDetail({ packetId }: PacketDetailProps) {
  const router = useRouter();
  const [packet, setPacket] = useState<PacketDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [createWarnings, setCreateWarnings] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);
  const [downloadWarning, setDownloadWarning] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<{
    completed: number;
    total: number;
    currentDocumentName: string | null;
  } | null>(null);
  const [downloadCompleteDialog, setDownloadCompleteDialog] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const [overwritePrompt, setOverwritePrompt] = useState<{
    fileName: string;
    documentName: string;
  } | null>(null);
  const overwriteResolverRef = useRef<((overwrite: boolean) => void) | null>(
    null,
  );
  const downloadingDocumentId: number | null = null;
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [isCreatingSigning, setIsCreatingSigning] = useState(false);
  const [signingEligibility, setSigningEligibility] = useState<{
    eligible: boolean;
    reasonCode: string | null;
    message: string | null;
  } | null>(null);
  const [duplicateSigningDialogOpen, setDuplicateSigningDialogOpen] =
    useState(false);
  const [duplicateSigningMessage, setDuplicateSigningMessage] = useState("");

  const loadPacket = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);

    const supabase = createClient();
    const [{ data, error }, eligibility] = await Promise.all([
      supabase
        .from("packets")
        .select(PACKET_DETAIL_SELECT)
        .eq("id", packetId)
        .maybeSingle(),
      getPacketSigningEligibilityAction({ packetId }),
    ]);

    // Hidden only when Signing is off; otherwise shown, disabled with a reason.
    setSigningEligibility(
      eligibility.ok
        ? eligibility.data
        : eligibility.code === "NATIVE_SIGNING_DISABLED"
          ? null
          : { eligible: false, reasonCode: null, message: eligibility.error },
    );

    if (error) {
      setLoadError(error.message);
      setPacket(null);
    } else if (!data) {
      setLoadError("Generated packet not found.");
      setPacket(null);
    } else {
      setPacket(data as PacketDetail);
    }

    setIsLoading(false);
  }, [packetId]);

  useEffect(() => {
    void loadPacket();
  }, [loadPacket]);

  useEffect(() => {
    const key = `packet-create-warnings:${packetId}`;
    const stored = window.sessionStorage.getItem(key);
    if (stored) {
      setCreateWarnings(stored);
      window.sessionStorage.removeItem(key);
    }
  }, [packetId]);

  const confirmOverwrite = useCallback(
    (fileName: string, documentName: string): Promise<boolean> => {
      return new Promise((resolve) => {
        overwriteResolverRef.current = resolve;
        setOverwritePrompt({ fileName, documentName });
      });
    },
    [],
  );

  const resolveOverwritePrompt = (overwrite: boolean) => {
    overwriteResolverRef.current?.(overwrite);
    overwriteResolverRef.current = null;
    setOverwritePrompt(null);
  };

  const downloadAllDocuments = async (
    documentsToDownload: PacketForm[],
    contactNames: string,
  ) => {
    const downloadable = documentsToDownload.filter(
      (document) => document.storage_path,
    );

    if (downloadable.length === 0) {
      setDownloadError("No copied PDFs are available to download.");
      setDownloadNotice(null);
      setDownloadWarning(null);
      return;
    }

    setDownloadError(null);
    setDownloadNotice(null);
    setDownloadWarning(null);
    setDownloadCompleteDialog(null);
    setIsDownloadingAll(true);
    setDownloadProgress({ completed: 0, total: downloadable.length, currentDocumentName: null });

    try {
      const supabase = createClient();
      const result = await downloadAllFilledPacketForms(
        supabase,
        downloadable,
        {
          contactNames:
            contactNames !== "Unnamed packet" ? contactNames : null,
          onProgress: setDownloadProgress,
          onDuplicateFile: async ({ fileName, documentName }) =>
            confirmOverwrite(fileName, documentName),
        },
      );

      if (result.cancelled) {
        return;
      }

      const skippedDetails =
        result.skipped.length > 0
          ? result.skipped
              .map((entry) => `• ${entry.fileName}`)
              .join("\n")
          : "";

      if (result.failed.length > 0) {
        const failureDetails = result.failed
          .map(
            (failure) =>
              `• ${failure.documentName}: ${failure.error}`,
          )
          .join("\n");

        setDownloadWarning(
          result.savedCount > 0
            ? `Saved ${result.savedCount} of ${downloadable.length} forms. Some forms could not be saved.`
            : "Could not save any forms.",
        );

        setDownloadCompleteDialog({
          title: "Download completed with warnings",
          message: [
            result.savedCount > 0
              ? `${result.savedCount} of ${downloadable.length} forms were saved successfully.`
              : "No forms could be saved.",
            result.skippedCount > 0
              ? `${result.skippedCount} form${result.skippedCount === 1 ? "" : "s"} skipped because a file already existed and overwrite was not confirmed.`
              : "",
            result.skippedCount > 0 ? skippedDetails : "",
            "",
            "The following forms failed:",
            failureDetails,
          ]
            .filter(Boolean)
            .join("\n"),
        });
      } else if (result.savedCount === 0 && result.skippedCount > 0) {
        setDownloadCompleteDialog({
          title: "Download complete",
          message: [
            `No forms were overwritten.`,
            `${result.skippedCount} form${result.skippedCount === 1 ? "" : "s"} already existed in the selected folder and ${result.skippedCount === 1 ? "was" : "were"} skipped:`,
            skippedDetails,
          ].join("\n"),
        });
      } else {
        setDownloadNotice(null);
        setDownloadWarning(null);

        const successMessage = result.usedDirectoryPicker
          ? [
              `${result.savedCount} form${result.savedCount === 1 ? "" : "s"} ${result.savedCount === 1 ? "was" : "were"} saved to the folder you selected.`,
              result.skippedCount > 0
                ? `${result.skippedCount} existing file${result.skippedCount === 1 ? "" : "s"} ${result.skippedCount === 1 ? "was" : "were"} skipped:`
                : "",
              result.skippedCount > 0 ? skippedDetails : "",
            ]
              .filter(Boolean)
              .join("\n")
          : [
              `${result.savedCount} form${result.savedCount === 1 ? "" : "s"} ${result.savedCount === 1 ? "was" : "were"} downloaded successfully.`,
              result.fallbackNotice ?? "",
              "Check your browser's downloads folder for the PDF files.",
            ]
              .filter(Boolean)
              .join("\n\n");

        setDownloadCompleteDialog({
          title: "Download complete",
          message: successMessage,
        });
      }
    } catch (error) {
      setDownloadError(
        error instanceof Error ? error.message : "Failed to download PDFs.",
      );
    } finally {
      setIsDownloadingAll(false);
      setDownloadProgress(null);
    }
  };

  const openDeleteDialog = () => {
    setDeleteDialogOpen(true);
    setActionError(null);
  };

  const closeDeleteDialog = () => {
    if (isDeleting) {
      return;
    }
    setDeleteDialogOpen(false);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setActionError(null);

    const supabase = createClient();

    try {
      await deletePacket(supabase, packetId);
      setDeleteDialogOpen(false);
      await loadPacket();
    } catch (deleteError) {
      setActionError(
        deleteError instanceof Error
          ? deleteError.message
          : "Failed to delete generated packet.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleRestore = async () => {
    setIsRestoring(true);
    setActionError(null);

    const supabase = createClient();

    try {
      await restorePacket(supabase, packetId);
      await loadPacket();
    } catch (restoreError) {
      setActionError(
        restoreError instanceof Error
          ? restoreError.message
          : "Failed to restore generated packet.",
      );
    } finally {
      setIsRestoring(false);
    }
  };

  const handleCreateSigning = async (confirmDuplicate = false) => {
    setIsCreatingSigning(true);
    setActionError(null);

    const result = await createSigningFromPacketAction({
      packetId,
      confirmDuplicate,
    });

    if (!result.ok) {
      if (result.code === "CONFIRM_DUPLICATE") {
        setDuplicateSigningMessage(result.error);
        setDuplicateSigningDialogOpen(true);
        setIsCreatingSigning(false);
        return;
      }
      setActionError(result.error);
      setIsCreatingSigning(false);
      return;
    }

    setDuplicateSigningDialogOpen(false);
    setIsCreatingSigning(false);
    router.push(`/signings/${result.data.signingId}`);
  };

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">Loading generated packet…</p>
    );
  }

  if (loadError || !packet) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-destructive">
          {loadError ?? "Generated packet not found."}
        </p>
        <Button variant="outline" asChild>
          <Link href="/">Back to generated packets</Link>
        </Button>
      </div>
    );
  }

  const agreement = packet.representation_agreements;
  const buyerRepDetails = agreement ? getBuyerRepDetails(agreement) : null;
  const packetContactNames = getOrderedPacketContactNames(
    packet.packet_contacts ?? [],
  );
  const displayContactNames = agreement
    ? getOrderedContactNames(agreement)
    : packetContactNames;
  const isDeleted = isPacketDeleted(packet);
  const memoPeople = new Map<number, string>();
  for (const entry of packet.packet_contacts ?? []) {
    if (entry.status === "ACTIVE" && entry.contacts?.status === "ACTIVE") {
      memoPeople.set(entry.contact_id, formatContactDisplayName(entry.contacts));
    }
  }
  const documents = sortPacketForms(
    [...(packet.packet_forms ?? [])].filter((document) =>
      isDeleted
        ? document.status === "ACTIVE" || document.status === "DELETED"
        : document.status === "ACTIVE",
    ),
  );

  return (
    <div className="flex w-full max-w-6xl flex-col gap-6">
      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        objectType="generated packet"
        itemName={
          packet
            ? `${packet.label} (${formatPacketReference(packet.id)})`
            : null
        }
        consequence="It will be hidden from normal use along with its generated documents and can be restored later."
        canRestore
        isConfirming={isDeleting}
        confirmingLabel="Deleting…"
        onConfirm={() => void handleConfirmDelete()}
        onCancel={closeDeleteDialog}
      />

      <DownloadAllFormsProgressDialog
        open={isDownloadingAll && downloadProgress != null}
        completed={downloadProgress?.completed ?? 0}
        total={downloadProgress?.total ?? 0}
        currentDocumentName={downloadProgress?.currentDocumentName ?? null}
      />

      <ConfirmDialog
        open={duplicateSigningDialogOpen}
        title="Create another Signing?"
        message={duplicateSigningMessage}
        confirmLabel="Create Signing"
        confirmingLabel="Creating…"
        isConfirming={isCreatingSigning}
        onConfirm={() => void handleCreateSigning(true)}
        onCancel={() => {
          if (!isCreatingSigning) {
            setDuplicateSigningDialogOpen(false);
          }
        }}
      />

      <ConfirmDialog
        open={overwritePrompt != null}
        title="Replace existing file?"
        message={
          overwritePrompt
            ? `"${overwritePrompt.fileName}" already exists in the selected folder.\n\nDo you want to replace it with the downloaded version of ${overwritePrompt.documentName}?`
            : ""
        }
        confirmLabel="Replace"
        cancelLabel="Skip"
        elevated
        onConfirm={() => resolveOverwritePrompt(true)}
        onCancel={() => resolveOverwritePrompt(false)}
      />

      <InfoDialog
        open={downloadCompleteDialog != null}
        title={downloadCompleteDialog?.title ?? "Download complete"}
        message={downloadCompleteDialog?.message ?? ""}
        onClose={() => setDownloadCompleteDialog(null)}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              {packet.label}
            </h1>
            {isDeleted && (
              <Badge variant="destructive">
                {formatPacketStatus(packet.status)}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {formatPacketReference(packet.id)} · Created{" "}
            {formatDateTime(packet.create_date)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isDeleted && (
            <>
              <Button variant="outline" asChild>
                <Link href={`/packets/${packetId}/edit`}>Edit packet</Link>
              </Button>
            </>
          )}
          {signingEligibility ? (
            <Button
              type="button"
              variant="outline"
              disabled={
                !signingEligibility.eligible ||
                isCreatingSigning ||
                isDeleting ||
                isRestoring
              }
              aria-describedby={
                signingEligibility.eligible ? undefined : "create-signing-unavailable"
              }
              onClick={() => void handleCreateSigning(false)}
            >
              {isCreatingSigning ? "Creating…" : "Create Signing"}
            </Button>
          ) : null}
          {!isDeleted && (
            <Button
              variant="destructive"
              onClick={openDeleteDialog}
              disabled={isDeleting || isRestoring}
            >
              {isDeleting ? "Deleting…" : "Delete"}
            </Button>
          )}
          {isDeleted && (
            <Button
              onClick={() => void handleRestore()}
              disabled={isDeleting || isRestoring}
            >
              {isRestoring ? "Restoring..." : "Restore"}
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href="/">Back to list</Link>
          </Button>
        </div>
      </div>

      {createWarnings && (
        <p className="whitespace-pre-line text-sm text-amber-800 dark:text-amber-200">
          {createWarnings}
        </p>
      )}
      {signingEligibility && !signingEligibility.eligible ? (
        <p id="create-signing-unavailable" className="text-sm text-muted-foreground">
          Create Signing unavailable: {signingEligibility.message}
        </p>
      ) : null}
      {actionError && <p className="text-sm text-destructive">{actionError}</p>}

      {isDeleted && (
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle>Status</CardTitle>
              <CardDescription>
                This generated packet is hidden from normal use. PDF files
                remain in storage.
              </CardDescription>
            </div>
            <Button
              onClick={() => void handleRestore()}
              disabled={isDeleting || isRestoring}
            >
              {isRestoring ? "Restoring..." : "Restore"}
            </Button>
          </CardHeader>
          <CardContent>
            <Badge variant="destructive">
              {formatPacketStatus(packet.status)}
            </Badge>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Packet overview</CardTitle>
          <CardDescription>
            {agreement
              ? "Generated from a collection and linked legacy representation agreement."
              : "Created from a collection with assigned contacts."}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium">Collection</p>
            <p className="text-sm text-muted-foreground">
              {packet.collections?.collection_name ?? "—"}
              {packet.collections?.collection_type
                ? ` (${formatCollectionType(packet.collections.collection_type)})`
                : ""}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Contacts</p>
            <p className="text-sm text-muted-foreground">
              {displayContactNames !== "Unnamed packet"
                ? displayContactNames
                : "—"}
            </p>
          </div>
          {packet.properties && (
            <div>
              <p className="text-sm font-medium">Property</p>
              <p className="text-sm text-muted-foreground">
                {formatPropertyAddress(packet.properties)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {agreement && (
        <Card>
          <CardHeader>
            <CardTitle>Legacy representation agreement</CardTitle>
            <CardDescription>
              This packet was generated from a legacy representation agreement
              record. New packets should be created from the Packets page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">{getOrderedContactNames(agreement)}</p>
              <Badge variant="outline">
                {formatAgreementStatus(agreement.agreement_status)}
              </Badge>
            </div>
            <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              <p>{formatAgreementReference(agreement.id)}</p>
              <p>Effective: {formatDate(agreement.effective_date)}</p>
              <p>Expiration: {formatDate(agreement.expiration_date)}</p>
              {buyerRepDetails && (
                <p>Market area: {buyerRepDetails.market_area}</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {!isDeleted && (
        <details className="space-y-3">
          <summary className="cursor-pointer text-sm font-medium">Private memos for this packet</summary>
          <MemoHistory key={packetId} scope={{ kind: "packet", id: packetId }}
            packet={{ id: packetId, label: packet.label }}
            people={Array.from(memoPeople, ([id, label]) => ({ id, label }))} />
        </details>
      )}

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>Packet forms</CardTitle>
            <CardDescription>
              Collection defaults, optional internal forms, and external
              uploads. Use Fill form on internal template forms to edit field
              values and placement overrides for this packet.
            </CardDescription>
          </div>
          {!isDeleted &&
            documents.some((document) => document.storage_path) && (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  void downloadAllDocuments(documents, displayContactNames)
                }
                disabled={isDownloadingAll || downloadingDocumentId !== null}
              >
                {isDownloadingAll ? "Saving…" : "Download All Forms"}
              </Button>
            )}
        </CardHeader>
        <CardContent className="space-y-4">
          {downloadError && (
            <p className="text-sm text-destructive">{downloadError}</p>
          )}
          {downloadNotice && (
            <p className="text-sm text-muted-foreground">{downloadNotice}</p>
          )}
          {downloadWarning && (
            <p className="text-sm text-warning">
              {downloadWarning}
            </p>
          )}

          <PacketFormsLiveEditor
            packetId={packetId}
            forms={packet.packet_forms ?? []}
            disabled={isDeleted}
            onFormsChange={() => void loadPacket()}
            emptyMessage={
              packet.packet_type === "custom"
                ? "This custom packet does not contain any forms yet. Upload documents to build the packet."
                : "No active forms in this packet."
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
