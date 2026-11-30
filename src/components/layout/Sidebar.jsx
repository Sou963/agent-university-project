import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Brain,
  FileText,
  History,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import Logo from "../common/Logo";
import Button from "../common/Button";
import Avatar from "../common/Avatar";
import Skeleton from "../common/Skeleton";
import ConfirmDialog from "../common/ConfirmDialog";
import UserMenu from "./UserMenu";
import { useChat } from "../../hooks/useChat";
import { useAuth } from "../../hooks/useAuth";
import { USE_MOCK_DATA } from "../../utils/constants";
import { cn, formatRelative } from "../../utils/helpers";

const navLinkClass = ({ isActive }) =>
  cn(
    "flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition",
    isActive ? "bg-accent-soft text-accent" : "text-muted hover:bg-surface-hover hover:text-fg"
  );

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const {
    conversations,
    filteredConversations,
    activeConversationId,
    searchQuery,
    setSearchQuery,
    selectConversation,
    newConversation,
    renameConversation,
    deleteConversation,
    isLoadingConversations,
  } = useChat();
  const { isAdmin } = useAuth();

  const [menuId, setMenuId] = useState(null);
  const [renameId, setRenameId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [busy, setBusy] = useState(false);

  const recent = [...filteredConversations]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 9);

  const handleNew = async () => {
    await newConversation();
    onClose?.();
    navigate("/chat");
  };

  const handleOpen = async (id) => {
    await selectConversation(id);
    setMenuId(null);
    onClose?.();
    navigate("/chat");
  };

  const submitRename = async (id) => {
    if (!renameValue.trim()) {
      setRenameId(null);
      return;
    }
    setBusy(true);
    const ok = await renameConversation(id, renameValue.trim());
    setBusy(false);
    setRenameId(null);
    if (!ok) toast.error("Could not rename conversation");
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setBusy(true);
    const ok = await deleteConversation(deleteId);
    setBusy(false);
    if (ok) toast.success("Conversation deleted");
    else toast.error("Could not delete conversation");
    setDeleteId(null);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[272px] shrink-0 flex-col border-r border-line bg-bg-elevated transition-transform duration-200 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between px-4">
          <Link to="/chat" onClick={onClose} className="flex items-center">
            <Logo size={30} showText />
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-faint hover:bg-surface-hover hover:text-fg lg:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-3 pb-2">
          <Button className="w-full justify-start" icon={Plus} onClick={handleNew}>
            New chat
          </Button>
        </div>

        <div className="px-3 pb-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search conversations"
              className="field h-9 pl-9 text-xs"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 scrollbar-thin">
          <p className="px-2 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
            Recent
          </p>
          {isLoadingConversations ? (
            <div className="space-y-2 px-1">
              {[0, 1, 2, 3].map((index) => (
                <Skeleton key={index} className="h-11 w-full" />
              ))}
            </div>
          ) : recent.length ? (
            <div className="space-y-0.5">
              {recent.map((conversation) => {
                const active = activeConversationId === conversation.id;
                return (
                  <div key={conversation.id} className="group relative">
                    {renameId === conversation.id ? (
                      <input
                        autoFocus
                        value={renameValue}
                        disabled={busy}
                        onChange={(event) => setRenameValue(event.target.value)}
                        onBlur={() => submitRename(conversation.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") submitRename(conversation.id);
                          if (event.key === "Escape") setRenameId(null);
                        }}
                        className="field my-0.5 h-10 text-xs"
                      />
                    ) : (
                      <button
                        onClick={() => handleOpen(conversation.id)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition",
                          active
                            ? "bg-surface-strong text-fg"
                            : "text-muted hover:bg-surface-hover hover:text-fg"
                        )}
                      >
                        <MessageSquare
                          className={cn("size-4 shrink-0", active ? "text-accent" : "text-faint")}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-medium">
                            {conversation.title || "Untitled chat"}
                          </span>
                          <span className="block truncate text-[10px] text-faint">
                            {formatRelative(conversation.updatedAt)}
                          </span>
                        </span>
                      </button>
                    )}
                    <button
                      aria-label="Conversation options"
                      onClick={() => setMenuId(menuId === conversation.id ? null : conversation.id)}
                      className="absolute right-1.5 top-2 rounded-md p-1 text-faint opacity-0 transition hover:bg-surface-strong hover:text-fg group-hover:opacity-100 focus:opacity-100"
                    >
                      <MoreHorizontal className="size-4" />
                    </button>
                    {menuId === conversation.id && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setMenuId(null)}
                        />
                        <div className="absolute right-2 top-9 z-20 w-36 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-xl">
                          <button
                            onClick={() => {
                              setRenameId(conversation.id);
                              setRenameValue(conversation.title || "");
                              setMenuId(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted hover:bg-surface-hover hover:text-fg"
                          >
                            <Pencil className="size-3.5" /> Rename
                          </button>
                          <button
                            onClick={() => {
                              setDeleteId(conversation.id);
                              setMenuId(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-danger hover:bg-danger/10"
                          >
                            <Trash2 className="size-3.5" /> Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-3 py-6 text-center">
              <p className="text-xs text-faint">
                {searchQuery ? "No conversations match your search." : "No conversations yet."}
              </p>
              {!searchQuery && (
                <button
                  onClick={handleNew}
                  className="mt-2 text-xs font-semibold text-accent hover:underline"
                >
                  Start your first chat
                </button>
              )}
            </div>
          )}
          {!searchQuery && conversations.length > 9 && (
            <Link
              to="/history"
              onClick={onClose}
              className="mt-2 block rounded-xl px-3 py-2 text-center text-[11px] font-semibold text-accent transition hover:bg-accent-soft"
            >
              View all {conversations.length} conversations
            </Link>
          )}
        </div>

        <div className="space-y-0.5 border-t border-line px-3 py-2.5">
          <NavLink to="/memory" onClick={onClose} className={navLinkClass}>
            <Brain className="size-4" /> Memory
          </NavLink>
          <NavLink to="/documents" onClick={onClose} className={navLinkClass}>
            <FileText className="size-4" /> Documents
          </NavLink>
          <NavLink to="/history" onClick={onClose} className={navLinkClass}>
            <History className="size-4" /> History
          </NavLink>
          <NavLink to="/settings" onClick={onClose} className={navLinkClass}>
            <Settings2 className="size-4" /> Settings
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" onClick={onClose} className={navLinkClass}>
              <ShieldCheck className="size-4" /> Admin dashboard
            </NavLink>
          )}
          {USE_MOCK_DATA && (
            <p className="px-3 pt-2 text-[10px] text-faint">
              Running with labelled demo data
            </p>
          )}
        </div>

        <div className="border-t border-line p-2">
          <UserMenu />
        </div>
      </aside>

      <ConfirmDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        loading={busy}
        title="Delete conversation?"
        message="This conversation and its messages will be permanently removed."
        confirmLabel="Delete"
      />
    </>
  );
}
