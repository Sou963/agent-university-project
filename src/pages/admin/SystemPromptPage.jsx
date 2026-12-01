import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Save, Settings2, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../../components/common/PageHeader";
import Card, { CardHeader, CardContent } from "../../components/common/Card";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Textarea from "../../components/common/Textarea";
import Select from "../../components/common/Select";
import Toggle from "../../components/common/Toggle";
import { adminService } from "../../services/adminService";
import { LANGUAGES } from "../../utils/constants";
import { cn } from "../../utils/helpers";

const schema = z.object({
  defaultSystemPrompt: z.string().trim().min(10, "Add a longer system prompt"),
  defaultPersonality: z.string().trim().min(3, "Describe the default personality"),
  defaultLanguage: z.string().min(1),
  supportedLanguages: z.array(z.string()).min(1, "Select at least one language"),
  maintenanceMode: z.boolean(),
  allowRegistrations: z.boolean(),
  maxUploadMB: z.coerce.number().min(1).max(100),
});

export default function SystemPromptPage() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      defaultSystemPrompt: "",
      defaultPersonality: "",
      defaultLanguage: "en",
      supportedLanguages: ["en"],
      maintenanceMode: false,
      allowRegistrations: true,
      maxUploadMB: 15,
    },
  });

  useEffect(() => {
    adminService
      .getSettings()
      .then((settings) =>
        reset({
          defaultSystemPrompt: settings.defaultSystemPrompt || "",
          defaultPersonality: settings.defaultPersonality || "",
          defaultLanguage: settings.defaultLanguage || "en",
          supportedLanguages: settings.supportedLanguages || ["en"],
          maintenanceMode: Boolean(settings.maintenanceMode),
          allowRegistrations: settings.allowRegistrations !== false,
          maxUploadMB: settings.maxUploadMB || 15,
        })
      )
      .catch(() => toast.error("Could not load application settings"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const supported = watch("supportedLanguages") || [];

  const onSubmit = async (values) => {
    try {
      await adminService.updateSettings(values);
      toast.success("Application settings saved");
    } catch {
      toast.error("Could not save settings");
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Administration"
        title="System prompt & settings"
        description="Set the default assistant behaviour and global application configuration."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Card>
          <CardHeader
            title="Default assistant behaviour"
            subtitle="Applied to new users and as a fallback for all conversations"
            action={
              <div className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Settings2 className="size-4" />
              </div>
            }
          />
          <CardContent className="space-y-4">
            <Textarea
              label="Default system instructions"
              rows={6}
              placeholder="You are a helpful assistant…"
              error={errors.defaultSystemPrompt?.message}
              {...register("defaultSystemPrompt")}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Default personality"
                placeholder="Helpful, thoughtful and concise"
                error={errors.defaultPersonality?.message}
                {...register("defaultPersonality")}
              />
              <Select
                label="Default language"
                options={LANGUAGES}
                error={errors.defaultLanguage?.message}
                {...register("defaultLanguage")}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Supported languages" subtitle="Languages offered across the app" />
          <CardContent>
            <Controller
              control={control}
              name="supportedLanguages"
              render={({ field }) => (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {LANGUAGES.map((language) => {
                    const checked = field.value.includes(language.value);
                    return (
                      <label
                        key={language.value}
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs transition",
                          checked
                            ? "border-accent/40 bg-accent-soft text-fg"
                            : "border-line text-muted hover:bg-surface-hover"
                        )}
                      >
                        <input
                          type="checkbox"
                          className="accent-[var(--accent)]"
                          checked={checked}
                          onChange={() =>
                            field.onChange(
                              checked
                                ? field.value.filter((code) => code !== language.value)
                                : [...field.value, language.value]
                            )
                          }
                        />
                        {language.label}
                      </label>
                    );
                  })}
                </div>
              )}
            />
            {errors.supportedLanguages && (
              <p className="mt-2 text-[11px] text-danger">
                {errors.supportedLanguages.message}
              </p>
            )}
            <p className="mt-3 text-[10px] text-faint">
              {supported.length} language{supported.length === 1 ? "" : "s"} enabled
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Application controls"
            subtitle="Global switches and limits"
            action={
              <div className="flex size-9 items-center justify-center rounded-xl bg-warning/10 text-warning">
                <ShieldAlert className="size-4" />
              </div>
            }
          />
          <CardContent className="space-y-4">
            <Controller
              control={control}
              name="maintenanceMode"
              render={({ field }) => (
                <Toggle
                  label="Maintenance mode"
                  description="Temporarily block chat for non-admin users"
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <div className="border-t border-line pt-4">
              <Controller
                control={control}
                name="allowRegistrations"
                render={({ field }) => (
                  <Toggle
                    label="Allow registrations"
                    description="Let new users create accounts"
                    checked={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
            <div className="border-t border-line pt-4 sm:max-w-52">
              <Input
                label="Max upload size (MB)"
                type="number"
                error={errors.maxUploadMB?.message}
                {...register("maxUploadMB")}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" icon={Save} loading={isSubmitting}>
            Save settings
          </Button>
        </div>
      </form>
    </div>
  );
}
