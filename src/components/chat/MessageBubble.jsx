import React from "react";
import { FileText } from "lucide-react";
import Logo from "../common/Logo";
import Badge from "../common/Badge";
import MarkdownMessage from "./MarkdownMessage";
import MessageActions from "./MessageActions";
import { cn, formatTime } from "../../utils/helpers";

export default function MessageBubble({
  message,
  isLastAssistant,
  onRegenerate,
  onDelete,
}) {
  const isUser = message.role === "user";
  const sources = Array.isArray(message.sources) ? message.sources : [];

  if (isUser) {
    return (
      <div className="group/message flex justify-end gap-3 fade-in">
        <div className="max-w-[85%] sm:max-w-[72%]">
          {message.attachments?.length > 0 && (
            <div className="mb-2 flex flex-wrap justify-end gap-1.5">
              {message.attachments.map((attachment, index) => (
                <span
                  key={attachment.id || index}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-1 text-[10px] text-muted"
                >
                  <FileText className="size-3 text-accent" />
                  {attachment.name || "Attachment"}
                </span>
              ))}
            </div>
          )}
          <div className="rounded-2xl rounded-br-md border border-accent/25 bg-accent-soft px-4 py-2.5 text-[13px] leading-relaxed text-fg">
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          </div>
          <div className="mt-1 flex justify-end px-1 text-[10px] text-faint">
            {formatTime(message.createdAt)}
          </div>
          <MessageActions message={message} onDelete={onDelete} />
        </div>
      </div>
    );
  }

  return (
    <div className="group/message flex gap-3 fade-in">
      <div className="mt-0.5 shrink-0">
        <Logo size={30} />
      </div>
      <div className="min-w-0 max-w-[88%] flex-1 sm:max-w-[78%]">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-semibold text-fg">Nova</span>
          {message.model && <Badge className="text-[9px]">{message.model}</Badge>}
          <span className="text-[10px] text-faint">{formatTime(message.createdAt)}</span>
        </div>

        <div
          className={cn(
            "min-h-5",
            message.error && "rounded-xl border border-danger/25 bg-danger/5 px-3 py-2 text-danger"
          )}
        >
          {message.streaming && !message.content ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <span className="typing-dot dot bg-accent" /> Thinking…
            </span>
          ) : (
            <MarkdownMessage content={message.content} />
          )}
          {message.streaming && message.content && (
            <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-accent align-middle" />
          )}
        </div>

        {sources.length > 0 && !message.streaming && (
          <div className="mt-3 rounded-xl border border-line bg-surface/60 px-3 py-2">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
              Sources
            </p>
            <ul className="space-y-1">
              {sources.map((source, index) => {
                const title =
                  source.title || source.documentName || "University source";
                const url = /^https?:\/\//i.test(source.url || "")
                  ? source.url
                  : null;
                return (
                  <li
                    key={`${source.documentId || source.type || title}-${index}`}
                    className="text-[11px] text-muted"
                  >
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent hover:underline"
                      >
                        {title}
                      </a>
                    ) : (
                      <span>{title}</span>
                    )}
                    {source.page ? ` · page ${source.page}` : ""}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {!message.streaming && (
          <MessageActions
            message={message}
            onRegenerate={onRegenerate}
            canRegenerate={isLastAssistant && !message.error}
          />
        )}
      </div>
    </div>
  );
}
