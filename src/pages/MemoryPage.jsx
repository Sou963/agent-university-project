import React, { useEffect, useState } from "react";
import { Plus, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import ConfirmDialog from "../components/common/ConfirmDialog";
import EmptyState from "../components/common/EmptyState";
import MemoryToggle from "../components/memory/MemoryToggle";
import MemoryList from "../components/memory/MemoryList";
import MemoryEditor from "../components/memory/MemoryEditor";
import MemorySuggestion from "../components/memory/MemorySuggestion";
import { useMemory } from "../hooks/useMemory";

export default function MemoryPage() {
  const {
    memories,
    filteredMemories,
    suggestions,
    searchQuery,
    setSearchQuery,
    isLoading,
    error,
    loadAll,
    createMemory,
    updateMemory,
    deleteMemory,
    toggleMemory,
    approveSuggestion,
    rejectSuggestion,
  } = useMemory();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAdd = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const openEdit = (memory) => {
    setEditing(memory);
    setEditorOpen(true);
  };

  const handleSave = async (values) => {
    setBusy(true);
    const result = editing
      ? await updateMemory(editing.id, values)
      : await createMemory(values);
    setBusy(false);
    if (result.success) {
      toast.success(editing ? "Memory updated" : "Memory added");
      return { success: true };
    }
    toast.error(result.error || "Could not save memory");
    return { success: false };
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    const result = await deleteMemory(deleteTarget.id);
    setBusy(false);
    setDeleteTarget(null);
    if (result.success) toast.success("Memory deleted");
    else toast.error("Could not delete memory");
  };

  const handleToggle = async (id, enabled) => {
    const result = await toggleMemory(id, enabled);
    if (!result.success) toast.error("Could not update memory");
  };

  const handleSuggestion = async (fn, id, message) => {
    setBusy(true);
    const result = await fn(id);
    setBusy(false);
    if (result.success) toast.success(message);
    else toast.error("Could not update suggestion");
  };

  const enabledCount = memories.filter((memory) => memory.enabled).length;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Personalisation"
        title="Memory"
        description="Control what Nova remembers about you. All memories are stored by the backend, not in your browser."
        actions={
          <Button icon={Plus} onClick={openAdd}>
            Add memory
          </Button>
        }
      />

      {error && (
        <p className="mb-4 rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-xs text-danger">
          {error}
        </p>
      )}

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <MemoryToggle />
        </div>
        <div className="card flex items-center justify-around p-4">
          <div className="text-center">
            <p className="text-lg font-bold text-fg">{memories.length}</p>
            <p className="text-[10px] text-muted">Saved</p>
          </div>
          <div className="h-8 w-px bg-line" />
          <div className="text-center">
            <p className="text-lg font-bold text-success">{enabledCount}</p>
            <p className="text-[10px] text-muted">Active</p>
          </div>
          <div className="h-8 w-px bg-line" />
          <div className="text-center">
            <p className="text-lg font-bold text-accent">{suggestions.length}</p>
            <p className="text-[10px] text-muted">Suggestions</p>
          </div>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-fg">Saved memories</h2>
        <div className="w-full sm:w-72">
          <Input
            icon={Search}
            placeholder="Search memories…"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
      </div>

      <MemoryList
        memories={filteredMemories}
        loading={isLoading}
        query={searchQuery}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={setDeleteTarget}
        onToggle={handleToggle}
      />

      <section className="mt-9">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="size-4 text-accent" />
          <h2 className="text-sm font-semibold text-fg">AI suggestions</h2>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
            {suggestions.length}
          </span>
        </div>
        {suggestions.length ? (
          <div className="space-y-2.5">
            {suggestions.map((suggestion) => (
              <MemorySuggestion
                key={suggestion.id}
                suggestion={suggestion}
                busy={busy}
                onApprove={(id) =>
                  handleSuggestion(
                    approveSuggestion,
                    id,
                    "Memory saved"
                  )
                }
                onReject={(id) =>
                  handleSuggestion(rejectSuggestion, id, "Suggestion rejected")
                }
              />
            ))}
          </div>
        ) : (
          <div className="card">
            <EmptyState
              icon={Sparkles}
              title="No pending suggestions"
              description="As you chat, Nova may suggest facts worth remembering — you decide what to keep."
            />
          </div>
        )}
      </section>

      <MemoryEditor
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        memory={editing}
        onSave={handleSave}
        loading={busy}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={busy}
        title="Delete this memory?"
        message="Nova will stop using this detail in future conversations."
        confirmLabel="Delete"
      />
    </div>
  );
}
