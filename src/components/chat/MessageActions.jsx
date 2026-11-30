import React, { useState } from "react";
import { Check, Copy, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { copyToClipboard, cn } from "../../utils/helpers";

export default function MessageActions({ message, onRegenerate, onDelete, canRegenerate }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (await copyToClipboard(message.content || "")) {
      setCopied(true);
      toast.success("Message copied");
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mt-2 flex items-center gap-0.5 opacity-60 transition group-hover/message:opacity-100">
      <button
        onClick={handleCopy}
        title="Copy message"
        aria-label="Copy message"
        className={cn(
          "rounded-md p-1.5 text-faint transition hover:bg-surface-strong hover:text-fg",
          copied && "text-success"
        )}
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
      {message.role === "assistant" && canRegenerate && (
        <button
          onClick={onRegenerate}
          title="Regenerate response"
          aria-label="Regenerate response"
          className="rounded-md p-1.5 text-faint transition hover:bg-surface-strong hover:text-fg"
        >
          <RotateCcw className="size-3.5" />
        </button>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          title="Delete message"
          aria-label="Delete message"
          className="rounded-md p-1.5 text-faint transition hover:bg-danger/10 hover:text-danger"
        >
          <Trash2 className="size-3.5" />
        </button>
      )}
    </div>
  );
}
