import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShieldCheck, FlaskConical } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import Badge from "../common/Badge";
import { useAuth } from "../../hooks/useAuth";
import { USE_MOCK_DATA } from "../../utils/constants";

const titles = {
  "/history": "Conversation history",
  "/memory": "Memory",
  "/documents": "Documents",
  "/settings": "Settings",
  "/profile": "Profile",
};

export default function Header({ onMenu }) {
  const { pathname } = useLocation();
  const { isAdmin } = useAuth();
  const isChat = pathname === "/chat";
  if (isChat) return null;

  return (
    <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-bg/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="rounded-lg p-2 text-muted transition hover:bg-surface-hover hover:text-fg lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <span className="text-[13px] font-semibold text-fg">
          {titles[pathname] || "Workspace"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {USE_MOCK_DATA && (
          <Badge tone="warning" className="hidden sm:inline-flex">
            <FlaskConical className="size-3" /> Demo data
          </Badge>
        )}
        {isAdmin && (
          <Link
            to="/admin"
            className="hidden items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[11px] font-semibold text-muted transition hover:border-accent/40 hover:text-accent sm:flex"
          >
            <ShieldCheck className="size-3.5" /> Admin
          </Link>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}
