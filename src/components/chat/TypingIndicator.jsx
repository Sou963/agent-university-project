import React from "react";

export default function TypingIndicator({ label = "Nova is thinking" }) {
  return (
    <div className="flex items-center gap-2.5 py-1 fade-in">
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-line bg-surface px-3.5 py-2.5">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="typing-dot dot bg-accent"
            style={{ animationDelay: `${index * 0.16}s` }}
          />
        ))}
      </div>
      <span className="text-[11px] text-faint">{label}…</span>
    </div>
  );
}
