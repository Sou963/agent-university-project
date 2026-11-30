import React from "react";
import { NavLink } from "react-router-dom";
import { Brain, FileText, History, MessageSquare, Settings2 } from "lucide-react";
import { cn } from "../../utils/helpers";

const items = [
  { to: "/chat", label: "Chat", icon: MessageSquare },
  { to: "/history", label: "History", icon: History },
  { to: "/memory", label: "Memory", icon: Brain },
  { to: "/documents", label: "Docs", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings2 },
];

export default function MobileNavigation() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-line bg-bg/95 px-2 backdrop-blur-xl lg:hidden">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              "flex min-w-14 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-medium transition",
              isActive ? "text-accent" : "text-faint hover:text-fg"
            )
          }
        >
          <Icon className="size-[18px]" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
