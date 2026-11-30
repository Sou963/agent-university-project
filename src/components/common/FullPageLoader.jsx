import React from "react";
import { Spinner } from "./Loader";
import Logo from "./Logo";

export default function FullPageLoader({ label = "Loading" }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-bg">
      <div className="relative">
        <Logo size={52} />
        <div className="absolute -inset-3 rounded-2xl border border-accent/20 pulse-ring" />
      </div>
      <div className="flex items-center gap-2 text-muted">
        <Spinner size={16} />
        <span className="text-xs font-medium tracking-wide">{label}…</span>
      </div>
    </div>
  );
}
