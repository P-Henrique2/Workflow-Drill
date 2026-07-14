export type ThemePreference = "system" | "light" | "dark";

export type Settings = {
  displayName: string;
  email: string;
  theme: ThemePreference;
  emailNotifications: boolean;
  sessionDurationMinutes: number;
};

export const DEFAULT_SETTINGS: Settings = {
  displayName: "",
  email: "",
  theme: "system",
  emailNotifications: true,
  sessionDurationMinutes: 15,
};

const STORAGE_KEY = "workflow-drill-settings";

export function loadSettings(): Settings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return DEFAULT_SETTINGS;
    }

    return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function applyTheme(theme: ThemePreference): void {
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && prefersDark);

  root.classList.toggle("dark", isDark);
  root.dataset.theme = theme;
}
