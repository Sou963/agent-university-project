import React from "react";
import { Code2, Globe2, Lightbulb, Sparkles, FileText } from "lucide-react";
import Logo from "../common/Logo";
import { useAuth } from "../../hooks/useAuth";

const prompts = [
  { icon: Code2, title: "Write better code", text: "Help me refactor a JavaScript function and explain each change." },
  { icon: FileText, title: "Understand documents", text: "Summarise the key points of my uploaded lecture notes." },
  { icon: Lightbulb, title: "Brainstorm ideas", text: "Brainstorm five project ideas for a university AI club." },
  { icon: Globe2, title: "Learn anything", text: "Explain how large language models work in simple terms." },
];

export default function WelcomeScreen({ onSend }) {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 scrollbar-thin">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center py-10 text-center">
        <div className="relative mb-5">
          <Logo size={54} />
          <div className="absolute -inset-4 rounded-3xl border border-accent/15 pulse-ring" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          Hello, <span className="gradient-text">{firstName}</span>
        </h1>
        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted">
          I'm Nova, your AI assistant. Ask me anything, explore your documents, or
          switch models to find the best fit for your task.
        </p>

        <div className="mt-9 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
          {prompts.map(({ icon: Icon, title, text }) => (
            <button
              key={title}
              onClick={() => onSend(text)}
              className="group flex items-start gap-3 rounded-2xl border border-line bg-surface p-3.5 text-left transition hover:border-accent/40 hover:bg-surface-hover"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-fg">{title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted">
                  {text}
                </p>
              </div>
              <Sparkles className="ml-auto size-3.5 shrink-0 text-faint opacity-0 transition group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
