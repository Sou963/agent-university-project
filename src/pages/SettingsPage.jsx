import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Bot, Moon, Save, SlidersHorizontal, Sun, Waves } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../components/common/PageHeader";
import Card, { CardHeader, CardContent } from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Textarea from "../components/common/Textarea";
import Select from "../components/common/Select";
import Toggle from "../components/common/Toggle";
import { useSettingsStore } from "../store/settingsStore";
import { useTheme } from "../context/ThemeContext";
import {
  LANGUAGES,
  RESPONSE_LENGTHS,
  TONES,
} from "../utils/constants";
import { cn } from "../utils/helpers";

const schema = z.object({
  assistantName: z.string().trim().min(1, "Give your assistant a name").max(40),
  personality: z.string().trim().min(5, "Describe the personality"),
  systemInstructions: z.string().trim().min(10, "Add clearer instructions"),
  language: z.string().min(1),
  tone: z.string().min(1),
  responseLength: z.string().min(1),
  creativity: z.coerce.number().min(0).max(1),
});

export default function SettingsPage() {
  const personality = useSettingsStore((state) => state.personality);
  const loadPersonality = useSettingsStore((state) => state.loadPersonality);
  const savePersonality = useSettingsStore((state) => state.savePersonality);
  const storeLoading = useSettingsStore((state) => state.loading);
  const streamResponses = useSettingsStore((state) => state.streamResponses);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const setPreference = useSettingsStore((state) => state.setPreference);
  const { theme, setTheme } = useTheme();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: personality });

  useEffect(() => {
    loadPersonality().then((result) => {
      if (result.success) reset(useSettingsStore.getState().personality);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const creativity = watch("creativity");

  const onSubmit = async (values) => {
    const result = await savePersonality(values);
    if (result.success) toast.success("Assistant settings saved");
    else toast.error(result.error || "Could not save settings");
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Customisation"
        title="Assistant settings"
        description="Shape how Nova thinks, sounds and responds. Settings are saved through the backend."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Card>
          <CardHeader
            title="Identity & personality"
            subtitle="The core character of your assistant"
            action={
              <div className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Bot className="size-4" />
              </div>
            }
          />
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Assistant name"
              placeholder="Nova"
              error={errors.assistantName?.message}
              {...register("assistantName")}
            />
            <Select
              label="Response language"
              options={LANGUAGES}
              error={errors.language?.message}
              {...register("language")}
            />
            <div className="sm:col-span-2">
              <Textarea
                label="Personality"
                rows={2}
                placeholder="Helpful, thoughtful and concise…"
                error={errors.personality?.message}
                {...register("personality")}
              />
            </div>
            <div className="sm:col-span-2">
              <Textarea
                label="Custom system instructions"
                rows={4}
                placeholder="Tell Nova how to behave…"
                error={errors.systemInstructions?.message}
                {...register("systemInstructions")}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Response style"
            subtitle="Tune tone, length and creativity"
            action={
              <div className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <SlidersHorizontal className="size-4" />
              </div>
            }
          />
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Select label="Tone" options={TONES} {...register("tone")} />
            <Select
              label="Response length"
              options={RESPONSE_LENGTHS}
              {...register("responseLength")}
            />
            <div className="sm:col-span-2">
              <div className="mb-2 flex items-center justify-between">
                <span className="label !mb-0">Creativity</span>
                <span className="text-[11px] font-semibold text-accent">
                  {Math.round((creativity ?? 0.6) * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                {...register("creativity")}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[var(--accent)]"
              />
              <div className="mt-1 flex justify-between text-[10px] text-faint">
                <span>Precise</span>
                <span>Balanced</span>
                <span>Imaginative</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="App preferences"
            subtitle="Stored locally on this device"
          />
          <CardContent className="space-y-4">
            <div>
              <span className="label">Appearance</span>
              <div className="inline-flex rounded-xl border border-line bg-bg-elevated p-1">
                {[
                  { value: "dark", label: "Dark", icon: Moon },
                  { value: "light", label: "Light", icon: Sun },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition",
                      theme === value
                        ? "bg-accent text-accent-fg"
                        : "text-muted hover:text-fg"
                    )}
                  >
                    <Icon className="size-3.5" /> {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-line pt-4">
              <Toggle
                label="Stream responses"
                description="Show answers word-by-word as they are generated"
                checked={streamResponses}
                onChange={(value) => setPreference("streamResponses", value)}
              />
            </div>
            <div className="border-t border-line pt-4">
              <Toggle
                label="Sound effects"
                description="Play a subtle sound when a reply finishes"
                checked={soundEnabled}
                onChange={(value) => setPreference("soundEnabled", value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" icon={Save} loading={isSubmitting || storeLoading}>
            Save settings
          </Button>
        </div>
      </form>
    </div>
  );
}
