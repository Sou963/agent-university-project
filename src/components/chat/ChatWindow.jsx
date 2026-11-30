import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import WelcomeScreen from "./WelcomeScreen";
import ChatInput from "./ChatInput";
import VoiceChat from "../voice/VoiceChat";
import { useChat } from "../../hooks/useChat";

export default function ChatWindow({ onMenu }) {
  const {
    messages,
    error,
    clearError,
    isSending,
    loadConversations,
    loadModels,
    sendMessage,
    regenerate,
  } = useChat();
  const [voiceOpen, setVoiceOpen] = useState(false);

  useEffect(() => {
    loadConversations();
    loadModels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSend = async (content, attachments = []) => {
    await sendMessage({ content, attachments });
  };

  return (
    <div className="relative flex h-full flex-col bg-bg">
      <ChatHeader
        onMenu={onMenu}
        onToggleVoice={() => setVoiceOpen((value) => !value)}
        voiceActive={voiceOpen}
      />

      {error && (
        <div className="mx-auto mt-2 flex w-full max-w-3xl items-center gap-2 rounded-lg border border-danger/25 bg-danger/5 px-3 py-2 text-[11px] text-danger">
          <span className="flex-1">{error}</span>
          <button onClick={clearError} aria-label="Dismiss error">
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {messages.length ? (
        <MessageList onRegenerate={regenerate} />
      ) : (
        <WelcomeScreen onSend={(text) => handleSend(text)} />
      )}

      {voiceOpen && (
        <VoiceChat onClose={() => setVoiceOpen(false)} onSend={handleSend} />
      )}

      <ChatInput
        onSend={handleSend}
        isSending={isSending}
        onToggleVoice={() => setVoiceOpen((value) => !value)}
        voiceActive={voiceOpen}
      />
    </div>
  );
}
