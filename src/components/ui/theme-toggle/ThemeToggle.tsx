// src/components/ui/ThemeToggle/ThemeToggle.tsx
"use client";

import { useTheme } from "@/components/providers/theme";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";
import { Moon, Sun } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { flushSync } from "react-dom";

export type ThemeToggleProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function ThemeToggle({
  className,
  onClick,
  "aria-label": ariaLabel,
  ...props
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const reduced = useReducedMotion();
  const isDark = theme === "dark";

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    playSound("click", { volume: 0.35 });
    const nextTheme = isDark ? "light" : "dark";

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (typeof doc.startViewTransition !== "function" || reduced) {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document.documentElement.classList.add("theme-transition");
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      document.documentElement.classList.remove("theme-transition");
    });
  };

  return (
    <button
      {...props}
      onClick={handleToggle}
      className={cn(
        "focus-ring-visible relative inline-flex h-9 w-9 items-center justify-center rounded-full text-fg-muted transition-colors duration-200 hover:text-fg active:scale-90 cursor-pointer",
        className,
      )}
      aria-label={
        ariaLabel ?? `Switch to ${isDark ? "light" : "dark"} theme`
      }
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      type="button"
    >
      <Sun
        className={cn(
          "size-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isDark
            ? "scale-100 rotate-0 opacity-100"
            : "pointer-events-none absolute scale-50 -rotate-45 opacity-0",
        )}
        strokeWidth={2}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          "size-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          !isDark
            ? "scale-100 rotate-0 opacity-100"
            : "pointer-events-none absolute scale-50 rotate-45 opacity-0",
        )}
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  );
}
