import React from "react";
import { BrainCircuit, FileText, MessagesSquare, ShieldCheck, Sparkles } from "lucide-react";
import Logo from "../common/Logo";
import Badge from "../common/Badge";
import { USE_MOCK_DATA } from "../../utils/constants";

const features = [
  { icon: MessagesSquare, text: "Natural conversations with multiple AI models" },
  { icon: BrainCircuit, text: "Persistent memory that learns your preferences" },
  { icon: FileText, text: "Ask questions about your PDFs and documents" },
  { icon: Sparkles, text: "Voice conversations and custom personalities" },
];

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="flex min-h-[100dvh] bg-bg">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-line bg-bg-elevated p-10 lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-blue-500/10 blur-3xl" />
        <Logo size={36} showText />

        <div className="relative z-10 max-w-md">
          <Badge tone="accent" className="mb-5">
            <Sparkles className="size-3" /> Intelligent assistant
          </Badge>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-fg">
            Your ideas, <span className="gradient-text">amplified.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            One workspace for thinking, writing, research and building — powered by
            the model that fits the job.
          </p>
          <div className="mt-8 space-y-3.5">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="size-4" />
                </div>
                <span className="text-xs text-muted">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-[11px] text-faint">
          <ShieldCheck className="size-3.5" /> Your data stays under your control
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo size={34} showText />
          </div>
          {USE_MOCK_DATA && (
            <div className="mb-5 rounded-xl border border-warning/25 bg-warning/5 px-3 py-2 text-[11px] text-warning">
              Demo mode is on — any valid email and password will work.
            </div>
          )}
          <h1 className="text-2xl font-bold tracking-tight text-fg">{title}</h1>
          <p className="mt-2 text-[13px] text-muted">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
}
