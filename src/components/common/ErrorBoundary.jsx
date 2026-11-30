import React from "react";
import { AlertOctagon, RotateCcw } from "lucide-react";
import Button from "./Button";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Never surface internal stack traces to the user.
    console.error("UI error", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-6 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-danger/15 text-danger">
            <AlertOctagon className="size-6" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-fg">Something went wrong</h1>
            <p className="mt-1 text-xs text-muted">
              The page could not be displayed. Try reloading the application.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={RotateCcw}
            onClick={() => window.location.reload()}
          >
            Reload
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
