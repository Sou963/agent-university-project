import React from "react";
import { AlertTriangle, RotateCw } from "lucide-react";
import Button from "./Button";

export default function ErrorState({ message, onRetry, className = "" }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-xl border border-danger/25 bg-danger/5 px-6 py-10 text-center ${className}`}>
      <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-danger/15 text-danger">
        <AlertTriangle className="size-5" />
      </div>
      <p className="max-w-md text-xs leading-relaxed text-muted">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" icon={RotateCw} className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
