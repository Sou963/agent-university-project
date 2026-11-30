import React from "react";
import { Brain } from "lucide-react";
import MemoryCard from "./MemoryCard";
import EmptyState from "../common/EmptyState";
import Skeleton from "../common/Skeleton";

export default function MemoryList({
  memories,
  loading,
  onEdit,
  onDelete,
  onToggle,
  onAdd,
  query,
}) {
  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Skeleton key={index} className="h-36 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!memories.length) {
    return (
      <div className="card">
        <EmptyState
          icon={Brain}
          title={query ? "No matching memories" : "No memories yet"}
          description={
            query
              ? "Try a different search term."
              : "Add a memory manually or approve a suggestion to get started."
          }
          action={
            !query && (
              <button
                onClick={onAdd}
                className="text-xs font-semibold text-accent hover:underline"
              >
                Add your first memory
              </button>
            )
          }
        />
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {memories.map((memory) => (
        <MemoryCard
          key={memory.id}
          memory={memory}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
