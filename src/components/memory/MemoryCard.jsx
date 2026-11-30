import React from "react";
import { Pencil, Sparkles, Trash2, User } from "lucide-react";
import Badge from "../common/Badge";
import Toggle from "../common/Toggle";
import { MEMORY_CATEGORIES } from "../../utils/constants";
import { formatDate } from "../../utils/formatDate";

export default function MemoryCard({ memory, onEdit, onDelete, onToggle }) {
  const category = MEMORY_CATEGORIES.find((item) => item.value === memory.category);

  return (
    <div className="card card-hover flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-2">
        <Badge tone={memory.enabled ? "accent" : "neutral"}>
          <span
            className="dot"
            style={{ background: category?.color || "#64748b" }}
          />
          {category?.label || "Other"}
        </Badge>
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => onEdit?.(memory)}
            className="rounded-lg p-1.5 text-faint transition hover:bg-surface-hover hover:text-fg"
            aria-label="Edit memory"
            title="Edit"
          >
            <Pencil className="size-3.5" />
          </button>
          <button
            onClick={() => onDelete?.(memory)}
            className="rounded-lg p-1.5 text-faint transition hover:bg-danger/10 hover:text-danger"
            aria-label="Delete memory"
            title="Delete"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </div>

      <p className="flex-1 text-[13px] leading-relaxed text-fg">{memory.content}</p>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="flex items-center gap-1.5 text-[10px] text-faint">
          {memory.source === "ai" ? (
            <Sparkles className="size-3 text-accent" />
          ) : (
            <User className="size-3" />
          )}
          {memory.source === "ai" ? "AI generated" : "Added by you"} ·{" "}
          {formatDate(memory.createdAt)}
        </span>
        <Toggle
          size="sm"
          checked={memory.enabled}
          onChange={(value) => onToggle?.(memory.id, value)}
        />
      </div>
    </div>
  );
}
