"use client";
import React, { useId, useState } from "react";
import { cn } from "@/lib/cn";

export interface SwitchProps {
  switchText: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  id?: string;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

const Switch = ({
  switchText,
  checked,
  defaultChecked = false,
  disabled = false,
  id,
  onCheckedChange,
  className,
}: SwitchProps) => {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internalChecked;

  const toggleSwitch = () => {
    if (disabled) return;

    const nextChecked = !isOn;
    if (!isControlled) {
      setInternalChecked(nextChecked);
    }
    onCheckedChange?.(nextChecked);
  };

  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <button
        aria-checked={isOn}
        aria-labelledby={`${switchId}-label`}
        disabled={disabled}
        id={switchId}
        onClick={toggleSwitch}
        role="switch"
        type="button"
        className={`h-7 w-12 rounded-full relative transition-colors duration-200 ease-in-out focus-ring-visible disabled:cursor-not-allowed disabled:opacity-50 ${
          isOn
            ? "bg-[var(--color-primary)]"
            : "bg-[var(--color-subtle)] border border-[var(--color-border)]"
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full absolute top-1/2 -translate-y-1/2 transition-all duration-200 ease-in-out ${
            isOn
              ? "bg-[var(--color-primary-fg)] left-6"
              : "bg-[var(--color-canvas)] left-1 shadow-sm"
          }`}
        ></div>
      </button>
      <span id={`${switchId}-label`} className="text-[var(--color-fg)] text-sm">
        {switchText}
      </span>
    </div>
  );
};

export default Switch;
