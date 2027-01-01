"use client";

import { ColorPicker } from "@/components/ui/color-picker";

export function normalizePlaygroundColor(value: string, fallback: string) {
  return /^#[\da-f]{6}$/i.test(value) ? value.toLowerCase() : fallback;
}

export function PlaygroundColorInput({
  id,
  label,
  value,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
      <label htmlFor={id} className="text-xs font-medium text-fg-muted">
        {label}
      </label>
      <ColorPicker
        id={id}
        size="sm"
        variant="popover"
        value={value}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  );
}
