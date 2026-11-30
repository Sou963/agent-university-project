import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="flex h-full items-center justify-center px-6">
      <div className="text-center">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <Compass className="size-6" />
        </div>
        <p className="text-5xl font-extrabold tracking-tight gradient-text">404</p>
        <h1 className="mt-3 text-base font-semibold text-fg">Page not found</h1>
        <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-muted">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/chat" className="mt-6 inline-block">
          <Button icon={ArrowLeft} size="sm">
            Back to chat
          </Button>
        </Link>
      </div>
    </div>
  );
}
