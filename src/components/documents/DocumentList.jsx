import React from "react";
import { FileText } from "lucide-react";
import DocumentCard from "./DocumentCard";
import EmptyState from "../common/EmptyState";
import Skeleton from "../common/Skeleton";

export default function DocumentList({ documents, loading, onDelete, onAsk }) {
  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Skeleton key={index} className="h-32 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!documents.length) {
    return (
      <div className="card">
        <EmptyState
          icon={FileText}
          title="No documents yet"
          description="Upload a PDF or text file above, then ask Nova questions about it."
        />
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {documents.map((document) => (
        <DocumentCard
          key={document.id}
          document={document}
          onDelete={onDelete}
          onAsk={onAsk}
        />
      ))}
    </div>
  );
}
