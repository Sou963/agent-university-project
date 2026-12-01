import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarDays, KeyRound, Mail, ShieldCheck, UserRound } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../components/common/PageHeader";
import Card, { CardHeader, CardContent } from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Avatar from "../components/common/Avatar";
import Badge from "../components/common/Badge";
import { useAuth } from "../hooks/useAuth";
import { formatDate } from "../utils/formatDate";

const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function ProfilePage() {
  const { user, updateProfile, changePassword, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || "", email: user?.email || "" },
  });
  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  useEffect(() => {
    if (user) profileForm.reset({ name: user.name, email: user.email });
    setMounted(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const saveProfile = async (values) => {
    const result = await updateProfile(values);
    if (result.success) toast.success("Profile updated");
    else toast.error(result.error || "Could not update profile");
  };

  const savePassword = async (values) => {
    const result = await changePassword({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
    });
    if (result.success) {
      toast.success("Password changed");
      passwordForm.reset();
    } else toast.error(result.error || "Could not change password");
  };

  if (!mounted || !user) return null;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Account" title="Your profile" description="Manage your personal details and password." />

      <Card className="mb-5">
        <CardContent className="flex flex-wrap items-center gap-4">
          <Avatar name={user.name} src={user.avatar} size="xl" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-fg">{user.name}</h2>
              <Badge tone="accent">{user.role}</Badge>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <Mail className="size-3.5" /> {user.email}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-faint">
              <CalendarDays className="size-3.5" /> Member since{" "}
              {formatDate(user.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-success/20 bg-success/5 px-3 py-2 text-[11px] font-semibold text-success">
            <ShieldCheck className="size-4" /> Account active
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader title="Personal details" subtitle="Shown across your workspace" />
          <CardContent>
            <form
              onSubmit={profileForm.handleSubmit(saveProfile)}
              className="space-y-4"
              noValidate
            >
              <Input
                label="Full name"
                icon={UserRound}
                error={profileForm.formState.errors.name?.message}
                {...profileForm.register("name")}
              />
              <Input
                label="Email address"
                type="email"
                icon={Mail}
                error={profileForm.formState.errors.email?.message}
                {...profileForm.register("email")}
              />
              <Button
                type="submit"
                size="sm"
                loading={profileForm.formState.isSubmitting || isLoading}
              >
                Save changes
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Change password" subtitle="Keep your account secure" />
          <CardContent>
            <form
              onSubmit={passwordForm.handleSubmit(savePassword)}
              className="space-y-4"
              noValidate
            >
              <Input
                label="Current password"
                type="password"
                autoComplete="current-password"
                icon={KeyRound}
                error={passwordForm.formState.errors.currentPassword?.message}
                {...passwordForm.register("currentPassword")}
              />
              <Input
                label="New password"
                type="password"
                autoComplete="new-password"
                icon={KeyRound}
                error={passwordForm.formState.errors.newPassword?.message}
                {...passwordForm.register("newPassword")}
              />
              <Input
                label="Confirm new password"
                type="password"
                autoComplete="new-password"
                icon={KeyRound}
                error={passwordForm.formState.errors.confirmPassword?.message}
                {...passwordForm.register("confirmPassword")}
              />
              <Button
                type="submit"
                size="sm"
                variant="outline"
                loading={passwordForm.formState.isSubmitting || isLoading}
              >
                Update password
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
