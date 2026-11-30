import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  MessageSquare,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../components/common/PageHeader";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import Modal from "../components/common/Modal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import EmptyState from "../components/common/EmptyState";
import Skeleton from "../components/common/Skeleton";
import { useChat } from "../hooks/useChat";
import { groupByDate, formatTime } from "../utils/formatDate";
import { matchesSearch } from "../utils/helpers";

export default function HistoryPage() {
  const navigate = useNavigate();
  const {
    conversations,
    isLoadingConversations,
    searchQuery,
    setSearchQuery,
    loadConversations,
    selectConversation,
    renameConversation,
    deleteConversation,
  } = useChat();

  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const groups = useMemo(() => {
    const filtered = conversations.filter((conversation) =>
      matchesSearch(conversation, searchQuery, ["title", "model"])
    );
    return groupByDate(filtered, "updatedAt");
  }, [conversations, searchQuery]);

  const open = async (id) => {
    await selectConversation(id);
    navigate("/chat");
  };

  const submitRename = async () => {
    if (!renameTarget || !renameValue.trim()) return;
    setBusy(true);
    const ok = await renameConversation(renameTarget.id, renameValue.trim());
    setBusy(false);
    setRenameTarget(null);
    if (ok) toast.success("Conversation renamed");
    else toast.error("Could not rename conversation");
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    const ok = await deleteConversation(deleteTarget.id);
    setBusy(false);
    setDeleteTarget(null);
    if (ok) toast.success("Conversation deleted");
    else toast.error("Could not delete conversation");
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Archive"
        title="Conversation history"
        description="Find, reopen and manage every chat you've had with Nova."
      />

      <div className="mb-5 w-full sm:w-80">
        <Input
          icon={Search}
          placeholder="Search by title or model…"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      {isLoadingConversations ? (
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((index) => (
            <Skeleton key={index} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : groups.length ? (
        <div className="space-y-6">
          {groups.map((group) => (
            <section key={group.label}>
              <h2 className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                {group.label}
              </h2>
              <div className="card divide-y divide-line overflow-hidden">
                {group.items.map((conversation) => (
                  <div
                    key={conversation.id}
                    className="group flex items-center gap-3 px-4 py-3 transition hover:bg-surface-hover"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-strong text-accent">
                      <MessageSquare className="size-4" />
                    </div>
                    <button
                      onClick={() => open(conversation.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-[13px] font-medium text-fg">
                        {conversation.title || "Untitled chat"}
                      </p>
                      <p className="mt-0.5 flex items-center gap-2 text-[10px] text-faint">
                        <span>{formatTime(conversation.updatedAt)}</span>
                        {conversation.model && (
                          <Badge className="text-[9px]">{conversation.model}</Badge>
                        )}
                      </p>
                    </button>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        onClick={() => {
                          setRenameTarget(conversation);
                          setRenameValue(conversation.title || "");
                        }}
                        className="rounded-lg p-2 text-faint transition hover:bg-surface-strong hover:text-fg"
                        aria-label="Rename conversation"
                        title="Rename"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(conversation)}
                        className="rounded-lg p-2 text-faint transition hover:bg-danger/10 hover:text-danger"
                        aria-label="Delete conversation"
                        title="Delete"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                      <button
                        onClick={() => open(conversation.id)}
                        className="rounded-lg p-2 text-faint transition hover:bg-surface-strong hover:text-accent"
                        aria-label="Open conversation"
                        title="Open"
                      >
                        <ArrowUpRight className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="card">
          <EmptyState
            icon={MessageSquare}
            title={searchQuery ? "No matching conversations" : "No conversations yet"}
            description={
              searchQuery
                ? "Try another search term."
                : "Start a new chat and it will appear here."
            }
            action={
              !searchQuery && (
                <Button size="sm" onClick={() => navigate("/chat")}>
                  Go to chat
                </Button>
              )
            }
          />
        </div>
      )}

      <Modal
        open={Boolean(renameTarget)}
        onClose={() => setRenameTarget(null)}
        title="Rename conversation"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setRenameTarget(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={submitRename} loading={busy}>
              Save
            </Button>
          </>
        }
      >
        <Input
          label="Conversation title"
          value={renameValue}
          autoFocus
          onChange={(event) => setRenameValue(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && submitRename()}
        />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={busy}
        title="Delete conversation?"
        message="This chat and all its messages will be permanently removed."
        confirmLabel="Delete"
      />
    </div>
  );
}
