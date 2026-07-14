"use client";

import { useEffect } from "react";
import { applyTheme, loadSettings } from "@/lib/settings";

export function ThemeProvider() {
  useEffect(() => {
    applyTheme(loadSettings().theme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const theme = loadSettings().theme;
      if (theme === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return null;
}
