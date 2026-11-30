import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Mic2, X } from "lucide-react";
import VoiceButton from "./VoiceButton";
import AudioVisualizer from "./AudioVisualizer";
import VoiceSettings from "./VoiceSettings";
import { useVoice } from "../../hooks/useVoice";
import { useChat } from "../../hooks/useChat";
import { useSettingsStore } from "../../store/settingsStore";
import { detectLanguage } from "../../utils/languageDetector";

const statusLabels = {
  idle: "Ready when you are",
  listening: "Listening… speak naturally",
  thinking: "Thinking…",
  speaking: "Speaking…",
};

export default function VoiceChat({ onClose, onSend }) {
  const { messages, isSending, selectedModel } = useChat();
  const personality = useSettingsStore((state) => state.personality);
  const [language, setLanguage] = useState(() => detectLanguage(personality.language));
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [hasUsedVoice, setHasUsedVoice] = useState(false);
  const spokenRef = useRef(null);

  const voice = useVoice({
    language,
    onTranscript: (text) => {
      setHasUsedVoice(true);
      onSend(text);
    },
  });

  // Speak the newest completed assistant reply after a voice-initiated message.
  useEffect(() => {
    if (!hasUsedVoice || !autoSpeak || isSending) return;
    const reply = [...messages].reverse().find(
      (message) =>
        message.role === "assistant" && !message.streaming && !message.error && message.content
    );
    if (reply && reply.id !== spokenRef.current) {
      spokenRef.current = reply.id;
      voice.speak(reply.content);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, isSending, hasUsedVoice, autoSpeak]);

  const handleToggle = () => {
    if (voice.status === "listening") voice.stop();
    else {
      setHasUsedVoice(true);
      voice.start();
    }
  };

  const lastReply = [...messages].reverse().find(
    (message) => message.role === "assistant" && !message.streaming
  );

  return (
    <div className="absolute inset-x-0 bottom-[124px] z-30 mx-auto max-w-2xl px-3 sm:bottom-[132px] sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-accent/25 bg-surface p-4 shadow-2xl fade-in sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Mic2 className="size-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-fg">Voice conversation</p>
              <p className="text-[10px] text-muted">{statusLabels[voice.status]}</p>
            </div>
          </div>
          <button
            onClick={() => {
              voice.cancelSpeech();
              if (voice.status === "listening") voice.stop();
              onClose();
            }}
            className="rounded-lg p-1.5 text-faint transition hover:bg-surface-hover hover:text-fg"
            aria-label="Close voice conversation"
          >
            <X className="size-4" />
          </button>
        </div>

        <AudioVisualizer level={voice.level} active={voice.status === "listening"} />

        <div className="mt-3 flex flex-col items-center gap-2">
          <VoiceButton status={voice.status} onClick={handleToggle} />
          <p className="text-[10px] text-faint">
            {voice.status === "listening"
              ? "Tap the button when you're finished"
              : "Tap the microphone to start speaking"}
          </p>
        </div>

        {(voice.transcript || lastReply?.content) && (
          <div className="mt-4 space-y-2">
            {voice.transcript && (
              <div className="rounded-xl border border-line bg-bg-elevated p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">
                  You said
                </p>
                <p className="mt-1 text-xs leading-relaxed text-fg">{voice.transcript}</p>
              </div>
            )}
            {lastReply?.content && (
              <div className="rounded-xl border border-accent/20 bg-accent-soft p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                  Nova
                </p>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-fg">
                  {lastReply.content.replace(/[*_`#]/g, "")}
                </p>
              </div>
            )}
          </div>
        )}

        {voice.error && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-danger/25 bg-danger/5 p-3 text-[11px] text-danger">
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
            <span className="flex-1">{voice.error}</span>
            <button onClick={voice.clearError} aria-label="Dismiss">
              <X className="size-3.5" />
            </button>
          </div>
        )}

        <div className="mt-4">
          <VoiceSettings
            language={language}
            onLanguageChange={setLanguage}
            autoSpeak={autoSpeak}
            onAutoSpeakChange={setAutoSpeak}
            model={selectedModel}
          />
        </div>
      </div>
    </div>
  );
}
