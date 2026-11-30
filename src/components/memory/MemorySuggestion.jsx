import React from "react";
import { Check, Sparkles, X } from "lucide-react";
import Badge from "../common/Badge";
import Button from "../common/Button";
import { MEMORY_CATEGORIES } from "../../utils/constants";
import { formatRelative } from "../../utils/helpers";

export default function MemorySuggestion({ suggestion, onApprove, onReject, busy }) {
  const category = MEMORY_CATEGORIES.find((item) => item.value === suggestion.category);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-accent/20 bg-accent-soft/50 p-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="mb-1.5 flex items-center gap-2">
          <Sparkles className="size-3.5 text-accent" />
          <Badge tone="accent">{category?.label || "Suggestion"}</Badge>
          <span className="text-[10px] text-faint">
            {formatRelative(suggestion.createdAt)}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-fg">{suggestion.content}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button
          size="sm"
          variant="subtle"
          icon={Check}
          disabled={busy}
          onClick={() => onApprove(suggestion.id)}
        >
          Approve
        </Button>
        <Button
          size="sm"
          variant="ghost"
          icon={X}
          disabled={busy}
          onClick={() => onReject(suggestion.id)}
        >
          Reject
        </Button>
      </div>
    </div>
  );
}
