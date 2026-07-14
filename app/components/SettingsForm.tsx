"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  applyTheme,
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  type Settings,
  type ThemePreference,
} from "@/lib/settings";

const SESSION_DURATIONS = [5, 10, 15, 30, 45, 60] as const;

export function SettingsForm() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = loadSettings();
    setSettings(stored);
    applyTheme(stored.theme);
  }, []);

  function updateField<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveSettings(settings);
    applyTheme(settings.theme);
    setSaved(true);
  }

  function handleReset() {
    setSettings(DEFAULT_SETTINGS);
    saveSettings(DEFAULT_SETTINGS);
    applyTheme(DEFAULT_SETTINGS.theme);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-8">
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Profile
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Basic information used across the app.
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Display name
          </span>
          <input
            type="text"
            value={settings.displayName}
            onChange={(event) => updateField("displayName", event.target.value)}
            placeholder="Your name"
            className="h-11 rounded-lg border border-zinc-200 bg-white px-3 text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Email
          </span>
          <input
            type="email"
            value={settings.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@example.com"
            className="h-11 rounded-lg border border-zinc-200 bg-white px-3 text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500"
          />
        </label>
      </section>

      <section className="flex flex-col gap-4 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Preferences
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Customize how the app looks and notifies you.
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Theme
          </span>
          <select
            value={settings.theme}
            onChange={(event) =>
              updateField("theme", event.target.value as ThemePreference)
            }
            className="h-11 rounded-lg border border-zinc-200 bg-white px-3 text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500"
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label className="flex items-center justify-between gap-4 rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
          <div>
            <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Email notifications
            </span>
            <span className="block text-sm text-zinc-600 dark:text-zinc-400">
              Receive reminders and session summaries.
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={(event) =>
              updateField("emailNotifications", event.target.checked)
            }
            className="size-4 accent-zinc-900 dark:accent-zinc-100"
          />
        </label>
      </section>

      <section className="flex flex-col gap-4 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Workflow
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Defaults for your drill sessions.
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Default session duration
          </span>
          <select
            value={settings.sessionDurationMinutes}
            onChange={(event) =>
              updateField("sessionDurationMinutes", Number(event.target.value))
            }
            className="h-11 rounded-lg border border-zinc-200 bg-white px-3 text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500"
          >
            {SESSION_DURATIONS.map((minutes) => (
              <option key={minutes} value={minutes}>
                {minutes} minutes
              </option>
            ))}
          </select>
        </label>
      </section>

      <div className="flex flex-col gap-3 border-t border-zinc-200 pt-8 sm:flex-row sm:items-center dark:border-zinc-800">
        <button
          type="submit"
          className="flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
        >
          Save settings
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="flex h-11 items-center justify-center rounded-full border border-zinc-200 px-6 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
        >
          Reset to defaults
        </button>
        {saved && (
          <p className="text-sm text-emerald-600 dark:text-emerald-400">
            Settings saved.
          </p>
        )}
      </div>
    </form>
  );
}
