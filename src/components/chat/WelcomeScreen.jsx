import React from "react";
import Logo from "../common/Logo";

export default function WelcomeScreen() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 scrollbar-thin">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center py-10 text-center">
        <div className="relative mb-5">
          <Logo size={54} />
          <div className="absolute -inset-4 rounded-3xl border border-accent/15 pulse-ring" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          Hello, <span className="gradient-text">there</span>
        </h1>
        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted">
          I'm Nova, your AI assistant. Ask me anything, explore your documents, or
          switch models to find the best fit for your task.
        </p>

      </div>
    </div>
  );
}
