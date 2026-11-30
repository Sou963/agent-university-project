import React from "react";
import { Mic, MicOff, Square } from "lucide-react";
import { cn } from "../../utils/helpers";

export default function VoiceButton({ status, onClick, disabled = false }) {
  const listening = status === "listening";
  const busy = status === "thinking" || status === "speaking";

  return (
    <div className="relative flex size-20 items-center justify-center">
      {listening && (
        <>
          <span className="absolute inset-0 rounded-full border-2 border-accent/40 pulse-ring" />
          <span
            className="absolute inset-0 rounded-full border-2 border-accent/30 pulse-ring"
            style={{ animationDelay: "0.75s" }}
          />
        </>
      )}
      <button
        onClick={onClick}
        disabled={disabled || busy}
        aria-label={listening ? "Stop listening" : "Start listening"}
        className={cn(
          "relative z-10 flex size-16 items-center justify-center rounded-full text-white shadow-xl transition active:scale-95 disabled:opacity-60",
          listening
            ? "bg-danger shadow-danger/30"
            : "bg-accent shadow-accent/30 hover:bg-accent-hover"
        )}
      >
        {listening ? (
          <Square className="size-5 fill-current" />
        ) : busy ? (
          <span className="spin size-5 rounded-full border-2 border-white/40 border-t-white" />
        ) : (
          <Mic className="size-6" />
        )}
      </button>
      {status === "idle" && (
        <MicOff className="absolute -bottom-1 -right-1 size-4 text-faint" />
      )}
    </div>
  );
}
