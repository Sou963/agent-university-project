import React from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowLeft,
  BarChart3,
  FileStack,
  LayoutDashboard,
  Settings2,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Logo from "../common/Logo";
import UserMenu from "../layout/UserMenu";
import { cn } from "../../utils/helpers";

const links = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/models", label: "AI models", icon: Sparkles },
  { to: "/admin/documents", label: "Documents", icon: FileStack },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/system-prompt", label: "System prompt", icon: Settings2 },
];

const linkClass = ({ isActive }) =>
  cn(
    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition",
    isActive
      ? "bg-accent-soft text-accent"
      : "text-muted hover:bg-surface-hover hover:text-fg"
  );

export default function AdminSidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[250px] shrink-0 flex-col border-r border-line bg-bg-elevated transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between px-4">
          <Link to="/admin" onClick={onClose}>
            <Logo size={30} showText />
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-faint hover:bg-surface-hover lg:hidden"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mx-3 mb-3 rounded-xl border border-accent/20 bg-accent-soft px-3 py-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
            Admin console
          </p>
          <p className="mt-0.5 text-[11px] text-muted">Manage your workspace</p>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-3 scrollbar-thin">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={linkClass}
            >
              <Icon className="size-4" /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-line px-3 py-3">
          <Link
            to="/chat"
            onClick={onClose}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-muted transition hover:bg-surface-hover hover:text-fg"
          >
            <ArrowLeft className="size-4" /> Back to chat
          </Link>
        </div>
        <div className="border-t border-line p-2">
          <UserMenu />
        </div>
      </aside>
    </>
  );
}
