import React, { useEffect, useState } from "react";
import { Boxes, Cpu, Pencil, Sparkles } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../../components/common/PageHeader";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import Toggle from "../../components/common/Toggle";
import Modal from "../../components/common/Modal";
import Input from "../../components/common/Input";
import Textarea from "../../components/common/Textarea";
import Skeleton from "../../components/common/Skeleton";
import { adminService } from "../../services/adminService";

export default function ModelsPage() {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", badge: "" });
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      setModels(await adminService.getModels());
    } catch {
      toast.error("Could not load models");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = async (model, enabled) => {
    setBusyId(model.id);
    try {
      const updated = await adminService.updateModel(model.id, { enabled });
      setModels((current) =>
        current.map((item) => (item.id === model.id ? { ...item, ...updated } : item))
      );
      toast.success(`${model.name} ${enabled ? "enabled" : "disabled"}`);
    } catch {
      toast.error("Could not update model");
    } finally {
      setBusyId(null);
    }
  };

  const openEdit = (model) => {
    setEditing(model);
    setForm({
      name: model.name,
      description: model.description || "",
      badge: model.badge || "",
    });
  };

  const save = async () => {
    if (!editing) return;
    setBusyId(editing.id);
    try {
      const updated = await adminService.updateModel(editing.id, form);
      setModels((current) =>
        current.map((item) => (item.id === editing.id ? { ...item, ...updated } : item))
      );
      toast.success("Model updated");
      setEditing(null);
    } catch {
      toast.error("Could not save model");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Administration"
        title="AI models"
        description="Control which provider models are available. Credentials remain on the backend."
      />

      {loading ? (
        <div className="grid gap-3 md:grid-cols-2">
          {[0, 1, 2, 3].map((index) => (
            <Skeleton key={index} className="h-40 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {models.map((model) => (
            <Card key={model.id} className="flex flex-col gap-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Sparkles className="size-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[13px] font-semibold text-fg">{model.name}</h3>
                      {model.badge && <Badge tone="accent">{model.badge}</Badge>}
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-faint">
                      <Cpu className="size-3" /> {model.provider} · {model.contextWindow} context
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => openEdit(model)}
                  className="rounded-lg p-1.5 text-faint hover:bg-surface-hover hover:text-fg"
                  aria-label={`Edit ${model.name}`}
                >
                  <Pencil className="size-3.5" />
                </button>
              </div>

              <p className="flex-1 text-xs leading-relaxed text-muted">
                {model.description}
              </p>

              <div className="flex items-center justify-between border-t border-line pt-3">
                <Badge tone={model.enabled ? "success" : "neutral"} dot>
                  {model.enabled ? "Available" : "Disabled"}
                </Badge>
                <Toggle
                  size="sm"
                  checked={model.enabled}
                  disabled={busyId === model.id}
                  onChange={(value) => toggle(model, value)}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      {!loading && !models.length && (
        <Card className="p-10 text-center text-xs text-muted">No models configured.</Card>
      )}

      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Edit model"
        description="These labels are shown to users; provider access is controlled by the backend."
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={save} loading={Boolean(busyId)}>
              Save
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Display name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          <Textarea
            label="Description"
            rows={2}
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
          <Input
            label="Badge (optional)"
            placeholder="Popular, Pro…"
            value={form.badge}
            onChange={(event) => setForm({ ...form, badge: event.target.value })}
          />
        </div>
      </Modal>
    </div>
  );
}
