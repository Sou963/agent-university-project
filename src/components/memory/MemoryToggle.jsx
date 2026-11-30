import React from "react";
import { Brain } from "lucide-react";
import { toast } from "sonner";
import Toggle from "../common/Toggle";
import { useMemoryStore } from "../../store/memoryStore";

export default function MemoryToggle() {
  const memoryEnabled = useMemoryStore((state) => state.memoryEnabled);
  const setGlobalEnabled = useMemoryStore((state) => state.setGlobalEnabled);

  const handleChange = async (enabled) => {
    const result = await setGlobalEnabled(enabled);
    if (result.success)
      toast.success(enabled ? "Memory enabled" : "Memory disabled");
    else toast.error("Could not update memory settings");
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
        <Brain className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <Toggle
          size="sm"
          label="Conversation memory"
          description={
            memoryEnabled
              ? "Nova remembers details you approve across chats"
              : "Nova will not use saved memories in replies"
          }
          checked={memoryEnabled}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
