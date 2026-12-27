"use client";

import { useState, ReactElement } from "react";
import { cloneElement, isValidElement } from "react";
import { playSound } from "@/lib/sound-engine";

export interface ToggleChipProps {
  ariaLabel: string;
  label?: string; 
  icon?: ReactElement<{ className?: string }>;
  size?: "sm" | "md" | "lg";
  variant?: "secondary" | "no_outline";
  defaultChecked?: boolean;
  disabled?: boolean;
  volume?: number;
  onChange?: (checked: boolean) => void;
}

const SIZE_STYLES = {
  sm: {
    container: "px-3 py-1 text-xs rounded-radius gap-1.5",
    iconOnly: "p-1.5 rounded-radius",
    iconSize: "w-3.5 h-3.5",
  },
  md: {
    container: "px-4 py-2 text-sm font-bold rounded-radius gap-2",
    iconOnly: "p-2 rounded-radius",
    iconSize: "w-4 h-4",
  },
  lg: {
    container: "px-5 py-2.5 text-base rounded-radius gap-2.5",
    iconOnly: "p-2.5 rounded-radius",
    iconSize: "w-5 h-5",
  },
};

const VARIANT_STYLES = {
  secondary: {
    chip: {
      unchecked: "bg-transparent border-border text-fg-muted font-medium scale-100",
      checked: "bg-fg/12 border-fg/30 text-fg font-medium scale-[1.01]",
      disabled: "bg-disabled border-border-disabled text-fg-subtle font-medium",
    },
    icon: {
      unchecked: "text-fg-muted",
      checked: "text-fg",
      disabled: "text-fg-subtle",
    },
  },
  no_outline: {
    chip: {
      unchecked: "bg-transparent border-transparent text-fg-muted font-medium scale-100",
      checked: "bg-fg/12 border-transparent text-fg font-medium scale-[1.01]",
      disabled: "bg-disabled border-transparent text-fg-subtle font-medium",
    },
    icon: {
      unchecked: "text-fg-muted",
      checked: "text-fg",
      disabled: "text-fg-subtle",
    },
  },
};

export default function ToggleChip({
  ariaLabel,
  label,
  icon,
  size = "md",
  variant = "secondary",
  defaultChecked = false,
  disabled = false,
  volume,
  onChange,
}: ToggleChipProps) {
  const [checked, setChecked] = useState(defaultChecked);

  const handleToggle = () => {
    if (disabled) return;
    const newState = !checked;
    setChecked(newState);
    playSound(newState ? "select" : "unselect", { volume });
    onChange?.(newState);
  };

  const isIconOnly = icon && !label;

  return (
    <label
      className={`
        inline-block select-none
        ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={handleToggle}
        disabled={disabled}
        className="peer sr-only"
        aria-label={ariaLabel}
      />

      <div
        className={`
          inline-flex items-center justify-center
          border border-solid
          transition-all duration-[360ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
          active:scale-[0.97]
          peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[var(--ring-offset)]
          peer-focus-visible:outline-[var(--ring)]
          ${isIconOnly ? SIZE_STYLES[size].iconOnly : SIZE_STYLES[size].container}

          ${
            checked
              ? VARIANT_STYLES[variant].chip.checked
              : VARIANT_STYLES[variant].chip.unchecked
          }

          ${disabled ? "bg-disabled text-fg-subtle border-border-disabled opacity-50" : ""}
        `}
      >
        {icon && (
          <span className="flex items-center justify-center shrink-0">
            {isValidElement(icon)
              ? cloneElement(icon, {
                  className: `
                    transition-colors duration-200
                    ${SIZE_STYLES[size].iconSize}
                    ${
                      checked
                        ? VARIANT_STYLES[variant].icon.checked
                        : VARIANT_STYLES[variant].icon.unchecked
                    }
                  `,
                })
              : icon}
          </span>
        )}

        {label && <span>{label}</span>}
      </div>
    </label>
  );
}
