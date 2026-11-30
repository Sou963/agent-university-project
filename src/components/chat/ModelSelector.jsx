import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Cpu, Sparkles } from "lucide-react";
import { AI_MODELS } from "../../utils/constants";
import { cn } from "../../utils/helpers";
import { useChat } from "../../hooks/useChat";

export default function ModelSelector() {
  const { models, selectedModel, setSelectedModel, loadModels } = useChat();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    loadModels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const available = models.length ? models : AI_MODELS;
  const current =
    available.find((model) => model.id === selectedModel) || available[0];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex max-w-56 items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-fg transition hover:border-accent/40"
      >
        <Sparkles className="size-3.5 shrink-0 text-accent" />
        <span className="truncate">{current?.name || "Select model"}</span>
        <ChevronDown
          className={cn("size-3.5 shrink-0 text-faint transition", open && "rotate-180")}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-2xl fade-in">
          <div className="flex items-center gap-2 px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-faint">
            <Cpu className="size-3" /> Available models
          </div>
          {available.map((model) => {
            const active = model.id === current?.id;
            return (
              <button
                key={model.id}
                onClick={() => {
                  setSelectedModel(model.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition",
                  active ? "bg-accent-soft" : "hover:bg-surface-hover"
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "truncate text-xs font-semibold",
                        active ? "text-accent" : "text-fg"
                      )}
                    >
                      {model.name}
                    </span>
                    {model.badge && (
                      <span className="rounded-full bg-surface-strong px-1.5 py-0.5 text-[9px] text-muted">
                        {model.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted">
                    {model.description}
                  </p>
                  <p className="mt-1 text-[10px] text-faint">
                    {model.provider} · {model.contextWindow} context
                  </p>
                </div>
                {active && <Check className="mt-0.5 size-4 shrink-0 text-accent" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
