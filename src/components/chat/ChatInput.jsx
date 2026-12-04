import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Mic, Paperclip, Square, X } from "lucide-react";
import { toast } from "sonner";
import Button from "../common/Button";
import { MAX_FILE_SIZE } from "../../utils/constants";
import { cn, formatBytes, uid } from "../../utils/helpers";

export default function ChatInput({
  onSend,
  isSending,
  onToggleVoice,
  voiceActive,
}) {
  const [value, setValue] = useState("");
  const [attachments, setAttachments] = useState([]);
  const textareaRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 180)}px`;
  }, [value]);

  const submit = () => {
    if (isSending) return;
    const text = value.trim();
    if (!text && !attachments.length) return;
    onSend(text, attachments);
    setValue("");
    setAttachments([]);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);
    const accepted = [];
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} is larger than ${formatBytes(MAX_FILE_SIZE)}`);
        continue;
      }
      accepted.push({
        id: uid("file"),
        name: file.name,
        size: file.size,
        type: file.type,
      });
    }
    if (accepted.length)
      setAttachments((current) => [...current, ...accepted].slice(0, 5));
    event.target.value = "";
  };

  return (
    <div className="shrink-0 border-t border-line bg-bg px-3 pb-3 pt-3 sm:px-6 sm:pb-4">
      <div className="mx-auto max-w-3xl">
        <div
          className={cn(
            "rounded-2xl border border-line bg-surface p-2 transition focus-within:border-accent/50 focus-within:shadow-[0_0_0_3px_var(--accent-soft)]"
          )}
        >
          {attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5 px-1">
              {attachments.map((attachment) => (
                <span
                  key={attachment.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-elevated py-1 pl-2 pr-1 text-[10px] text-muted"
                >
                  <Paperclip className="size-3 text-accent" />
                  <span className="max-w-32 truncate">{attachment.name}</span>
                  <button
                    onClick={() =>
                      setAttachments((current) =>
                        current.filter((item) => item.id !== attachment.id)
                      )
                    }
                    className="rounded p-0.5 hover:bg-surface-strong hover:text-fg"
                    aria-label={`Remove ${attachment.name}`}
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Message Nova…  (Shift + Enter for a new line)"
            aria-label="Message input"
            className="max-h-44 w-full resize-none bg-transparent px-2 py-1.5 text-[13px] leading-relaxed text-fg outline-none placeholder:text-faint scrollbar-thin"
          />

          <div className="mt-1 flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-1">
              <input
                ref={fileRef}
                type="file"
                multiple
                accept=".pdf,.txt,.md,.docx,application/pdf,text/plain"
                onChange={handleFiles}
                className="hidden"
              />
              <button
                onClick={() => fileRef.current?.click()}
                title="Attach a document"
                aria-label="Attach a document"
                className="flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-surface-hover hover:text-fg"
              >
                <Paperclip className="size-[18px]" />
              </button>
              <button
                onClick={onToggleVoice}
                title={voiceActive ? "Close voice chat" : "Voice conversation"}
                aria-label="Voice conversation"
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg transition hover:bg-surface-hover",
                  voiceActive ? "text-accent" : "text-muted hover:text-fg"
                )}
              >
                <Mic className="size-[18px]" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden text-[10px] text-faint sm:inline">
                Enter to send
              </span>
              <Button
                size="icon"
                onClick={submit}
                disabled={!value.trim() && !attachments.length}
                aria-label="Send message"
                className="size-9 rounded-xl"
              >
                {isSending ? (
                  <Square className="size-3.5 fill-current" />
                ) : (
                  <ArrowUp className="size-[18px]" />
                )}
              </Button>
            </div>
          </div>
        </div>
        <p className="mt-2 text-center text-[10px] text-faint">
          Nova can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
}
