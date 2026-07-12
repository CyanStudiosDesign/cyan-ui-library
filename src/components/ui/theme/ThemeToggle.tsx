// src/components/ui/ThemeToggle/ThemeToggle.tsx
"use client";

import { useTheme } from "@/components/providers/ThemeProvider";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="border border-border rounded-radius p-2 text-fg-muted hover:text-fg hover:bg-subtle transition-colors focus-ring-visible"
      aria-label="Toggle theme"
      type="button"
    >
      {isDark ? (
        <Sun className="size-4" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Moon className="size-4" strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
