"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const STORAGE_KEY = "workflow-drill-settings";

const settingsSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, "Display name is required")
    .min(2, "Display name must be between 2 and 50 characters")
    .max(50, "Display name must be between 2 and 50 characters"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  themePreference: z.enum(["System", "Light", "Dark"]),
  emailNotifications: z.boolean(),
  defaultSessionDuration: z.enum(["15", "30", "45", "60"]),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

const defaultValues: SettingsFormValues = {
  displayName: "",
  email: "",
  themePreference: "System",
  emailNotifications: false,
  defaultSessionDuration: "30",
};

export default function SettingsPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues,
    mode: "onSubmit",
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as Partial<SettingsFormValues>;
      reset({
        ...defaultValues,
        ...parsed,
      });
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [reset]);

  const onSubmit = (values: SettingsFormValues) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-50">
      <main className="mx-auto flex max-w-2xl flex-col gap-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl shadow-black/30 sm:p-8">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-cyan-400">
            Preferences
          </p>
          <h1 className="text-3xl font-semibold text-white">Settings</h1>
          <p className="text-sm text-zinc-400">
            Update your profile details and preferred session defaults.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="displayName" className="block text-sm font-medium text-zinc-200">
              Display name
            </label>
            <input
              id="displayName"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.displayName)}
              aria-describedby={errors.displayName ? "displayName-error" : undefined}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-base text-zinc-50 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/40"
              {...register("displayName")}
            />
            {errors.displayName ? (
              <p id="displayName-error" role="alert" className="text-sm text-rose-400">
                {errors.displayName.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-zinc-200">
              Email
            </label>
            <input
              id="email"
              type="text"
              inputMode="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-base text-zinc-50 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/40"
              {...register("email")}
            />
            {errors.email ? (
              <p id="email-error" role="alert" className="text-sm text-rose-400">
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="themePreference" className="block text-sm font-medium text-zinc-200">
              Theme preference
            </label>
            <select
              id="themePreference"
              aria-invalid={Boolean(errors.themePreference)}
              aria-describedby={errors.themePreference ? "themePreference-error" : undefined}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-base text-zinc-50 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/40"
              {...register("themePreference")}
            >
              <option value="System">System</option>
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
            </select>
            {errors.themePreference ? (
              <p id="themePreference-error" role="alert" className="text-sm text-rose-400">
                {errors.themePreference.message}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-3">
            <input
              id="emailNotifications"
              type="checkbox"
              className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-cyan-400 focus:ring-cyan-500"
              {...register("emailNotifications")}
            />
            <label htmlFor="emailNotifications" className="text-sm font-medium text-zinc-200">
              Email notifications
            </label>
          </div>

          <div className="space-y-2">
            <label htmlFor="defaultSessionDuration" className="block text-sm font-medium text-zinc-200">
              Default session duration
            </label>
            <select
              id="defaultSessionDuration"
              aria-invalid={Boolean(errors.defaultSessionDuration)}
              aria-describedby={errors.defaultSessionDuration ? "defaultSessionDuration-error" : undefined}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-base text-zinc-50 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/40"
              {...register("defaultSessionDuration")}
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
            </select>
            {errors.defaultSessionDuration ? (
              <p id="defaultSessionDuration-error" role="alert" className="text-sm text-rose-400">
                {errors.defaultSessionDuration.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-zinc-950"
            >
              {isSubmitting ? "Saving..." : "Save settings"}
            </button>

            {isSubmitSuccessful ? (
              <p className="text-sm text-emerald-400" role="status">
                Settings saved.
              </p>
            ) : null}
          </div>
        </form>
      </main>
    </div>
  );
}
