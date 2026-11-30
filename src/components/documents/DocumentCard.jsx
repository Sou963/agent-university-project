import React from "react";
import { FileText, MessageSquareText, Trash2 } from "lucide-react";
import Badge from "../common/Badge";
import { DOCUMENT_STATUSES } from "../../utils/constants";
import { formatBytes } from "../../utils/helpers";
import { formatDate } from "../../utils/formatDate";

export default function DocumentCard({ document, onDelete, onAsk }) {
  const status = DOCUMENT_STATUSES[document.status] || DOCUMENT_STATUSES.processing;

  return (
    <div className="card card-hover flex flex-col gap-3 p-4">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <FileText className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-fg" title={document.name}>
            {document.name}
          </p>
          <p className="mt-0.5 text-[10px] text-faint">
            {formatBytes(document.size)} · {formatDate(document.uploadedAt)}
          </p>
        </div>
        <button
          onClick={() => onDelete?.(document)}
          className="rounded-lg p-1.5 text-faint transition hover:bg-danger/10 hover:text-danger"
          aria-label={`Delete ${document.name}`}
          title="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={status.tone} dot>
          {status.label}
        </Badge>
        {document.pages != null && (
          <span className="text-[10px] text-muted">{document.pages} pages</span>
        )}
        {document.chunks != null && (
          <span className="text-[10px] text-muted">· {document.chunks} chunks</span>
        )}
      </div>

      {document.status === "ready" && (
        <button
          onClick={() => onAsk?.(document)}
          className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-line py-2 text-[11px] font-semibold text-muted transition hover:border-accent/40 hover:text-accent"
        >
          <MessageSquareText className="size-3.5" /> Ask about this document
        </button>
      )}
    </div>
  );
}
