import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import AdminSidebar from "../admin/AdminSidebar";
import ThemeToggle from "./ThemeToggle";
import Badge from "../common/Badge";
import { USE_MOCK_DATA } from "../../utils/constants";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-bg">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-bg/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open admin menu"
              className="rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-fg lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <span className="text-[13px] font-semibold text-fg">Administration</span>
          </div>
          <div className="flex items-center gap-2">
            {USE_MOCK_DATA && (
              <Badge tone="warning" className="hidden sm:inline-flex">
                Demo data
              </Badge>
            )}
            <ThemeToggle />
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto p-4 pb-24 scrollbar-thin sm:p-6 lg:pb-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
