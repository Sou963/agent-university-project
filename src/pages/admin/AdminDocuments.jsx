import React, { useEffect, useState } from "react";
import { FileStack, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../../components/common/PageHeader";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import Avatar from "../../components/common/Avatar";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";
import { adminService } from "../../services/adminService";
import { DOCUMENT_STATUSES } from "../../utils/constants";
import { formatBytes } from "../../utils/helpers";
import { formatDate } from "../../utils/formatDate";

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setDocuments(await adminService.getDocuments());
    } catch {
      toast.error("Could not load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await adminService.deleteDocument(deleteTarget.id);
      setDocuments((current) =>
        current.filter((document) => document.id !== deleteTarget.id)
      );
      toast.success("Document deleted");
    } catch {
      toast.error("Could not delete document");
    } finally {
      setBusy(false);
      setDeleteTarget(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Administration"
        title="Document management"
        description="Monitor uploaded files and processing status across the workspace."
        actions={
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={load} loading={loading}>
            Refresh
          </Button>
        }
      />

      <Card className="overflow-hidden">
        {loading ? (
          <div className="space-y-2 p-4">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="h-14 w-full" />
            ))}
          </div>
        ) : documents.length ? (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-line bg-bg-elevated/60 text-[10px] uppercase tracking-wider text-faint">
                  <th className="px-4 py-3 font-semibold">Document</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Details</th>
                  <th className="px-4 py-3 font-semibold">Uploaded</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {documents.map((document) => {
                  const status =
                    DOCUMENT_STATUSES[document.status] || DOCUMENT_STATUSES.processing;
                  return (
                    <tr key={document.id} className="hover:bg-surface-hover">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={document.name} size="sm" />
                          <span className="max-w-56 truncate text-xs font-medium text-fg">
                            {document.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={status.tone} dot>
                          {status.label}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-muted">
                        {formatBytes(document.size)}
                        {document.pages != null && ` · ${document.pages} pages`}
                        {document.chunks != null && ` · ${document.chunks} chunks`}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-muted">
                        {formatDate(document.uploadedAt)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setDeleteTarget(document)}
                          className="rounded-lg p-2 text-faint hover:bg-danger/10 hover:text-danger"
                          aria-label={`Delete ${document.name}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={FileStack}
            title="No documents"
            description="Files uploaded by users will appear here."
          />
        )}
      </Card>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={busy}
        title="Delete document?"
        message={`${deleteTarget?.name || "This document"} will be removed from the knowledge base.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
