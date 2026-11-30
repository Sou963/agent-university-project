import React, { useEffect, useState } from "react";
import { FileCheck2, FileClock, Files, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import ConfirmDialog from "../components/common/ConfirmDialog";
import FileUploader from "../components/documents/FileUploader";
import DocumentList from "../components/documents/DocumentList";
import DocumentChatPanel from "../components/documents/DocumentChatPanel";
import { documentService } from "../services/documentService";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [askDocument, setAskDocument] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await documentService.listDocuments();
      setDocuments(data);
    } catch {
      setError("Could not load documents. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await documentService.deleteDocument(deleteTarget.id);
      toast.success("Document deleted");
      await load();
    } catch {
      toast.error("Could not delete the document");
    } finally {
      setBusy(false);
      setDeleteTarget(null);
    }
  };

  const ready = documents.filter((document) => document.status === "ready").length;
  const processing = documents.filter(
    (document) => document.status === "processing"
  ).length;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Knowledge base"
        title="Documents"
        description="Upload files for Nova to read. Ask questions about them here or directly in chat."
        actions={
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={load} loading={loading}>
            Refresh
          </Button>
        }
      />

      {error && (
        <p className="mb-4 rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-xs text-danger">
          {error}
        </p>
      )}

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FileUploader onUploaded={load} />
        </div>
        <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
          {[
            { label: "Total files", value: documents.length, icon: Files, tone: "text-accent" },
            { label: "Ready", value: ready, icon: FileCheck2, tone: "text-success" },
            { label: "Processing", value: processing, icon: FileClock, tone: "text-warning" },
          ].map(({ label, value, icon: Icon, tone }) => (
            <div key={label} className="card flex items-center gap-3 p-3.5">
              <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-hover ${tone}`}>
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-fg">{value}</p>
                <p className="truncate text-[10px] text-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 className="mb-3 text-sm font-semibold text-fg">Your documents</h2>
      <DocumentList
        documents={documents}
        loading={loading}
        onDelete={setDeleteTarget}
        onAsk={(document) => {
          setAskDocument(document);
          setPanelOpen(true);
        }}
      />

      <DocumentChatPanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        documents={documents.filter((document) => document.status === "ready")}
        initialDocument={askDocument}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={busy}
        title="Delete document?"
        message={`${deleteTarget?.name || "This document"} will be removed from your knowledge base.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
