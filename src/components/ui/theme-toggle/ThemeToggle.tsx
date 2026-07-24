// src/components/ui/ThemeToggle/ThemeToggle.tsx
"use client";

import { useTheme } from "@/components/providers/theme";
import { cn } from "@/lib/cn";
import { Moon, Sun } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

export type ThemeToggleProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function ThemeToggle({
  className,
  onClick,
  "aria-label": ariaLabel,
  ...props
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setTheme(isDark ? "light" : "dark");
        }
      }}
      className={cn(
        "focus-ring-visible rounded-radius border border-border p-2 text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
        className,
      )}
      aria-label={
        ariaLabel ?? `Switch to ${isDark ? "light" : "dark"} theme`
      }
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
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
