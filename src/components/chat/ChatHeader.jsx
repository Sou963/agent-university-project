import React from "react";
import { Menu, Plus, Mic2 } from "lucide-react";
import ModelSelector from "./ModelSelector";
import ThemeToggle from "../layout/ThemeToggle";
import Badge from "../common/Badge";
import { useChat } from "../../hooks/useChat";
import { USE_MOCK_DATA } from "../../utils/constants";

export default function ChatHeader({ onMenu, onToggleVoice, voiceActive }) {
  const { conversations, activeConversationId, newConversation } = useChat();
  const conversation = conversations.find((item) => item.id === activeConversationId);

  return (
    <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line bg-bg/80 px-3 backdrop-blur-xl sm:px-5">
      <div className="flex min-w-0 items-center gap-2">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="rounded-lg p-2 text-muted transition hover:bg-surface-hover hover:text-fg lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-[13px] font-semibold text-fg">
            {conversation?.title || "New chat"}
          </h1>
          <p className="hidden text-[10px] text-faint sm:block">
            {conversation ? "Continue your conversation" : "Start a new conversation"}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {USE_MOCK_DATA && (
          <Badge tone="warning" className="hidden xl:inline-flex">
            Demo data
          </Badge>
        )}
        <button
          onClick={onToggleVoice}
          title="Voice conversation"
          aria-label="Voice conversation"
          className={`flex size-9 items-center justify-center rounded-lg border transition ${
            voiceActive
              ? "border-accent/40 bg-accent-soft text-accent"
              : "border-line text-muted hover:border-accent/40 hover:text-accent"
          }`}
        >
          <Mic2 className="size-4" />
        </button>
        <ModelSelector />
        <button
          onClick={newConversation}
          title="New chat"
          aria-label="New chat"
          className="hidden size-9 items-center justify-center rounded-lg border border-line text-muted transition hover:border-accent/40 hover:text-accent sm:flex"
        >
          <Plus className="size-4" />
        </button>
        <div className="hidden sm:block">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
