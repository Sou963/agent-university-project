import React from "react";
import { Settings2 } from "lucide-react";
import Select from "../common/Select";
import Toggle from "../common/Toggle";
import { LANGUAGES, AI_MODELS } from "../../utils/constants";

export default function VoiceSettings({ language, onLanguageChange, autoSpeak, onAutoSpeakChange, model }) {
  return (
    <div className="rounded-xl border border-line bg-bg-elevated p-3">
      <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold text-muted">
        <Settings2 className="size-3.5 text-accent" /> Voice settings
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label="Voice language"
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
          options={LANGUAGES}
        />
        <div>
          <span className="label">Provider model</span>
          <div className="field flex items-center truncate text-xs text-muted">
            {AI_MODELS.find((item) => item.id === model)?.name || "Backend default"}
          </div>
        </div>
      </div>
      <div className="mt-3">
        <Toggle
          size="sm"
          label="Speak replies aloud"
          description="Play the assistant's response through your speakers"
          checked={autoSpeak}
          onChange={onAutoSpeakChange}
        />
      </div>
    </div>
  );
}
