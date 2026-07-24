import React from "react";

export interface InputNumberButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  compact?: boolean;
}

export const InputNumberButton = ({
  children,
  onClick,
  disabled,
  compact = false,
}: InputNumberButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`focus-ring-visible flex items-center justify-center rounded-radius border border-border text-fg disabled:opacity-50 ${
        compact ? "h-6 w-6" : "h-8 w-8"
      }`}
    >
      {children}
    </button>
  );
};

export interface InputNumberFieldProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  compact?: boolean;
}

export const InputNumberField = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  compact = false,
}: InputNumberFieldProps) => {
  const commitValue = (nextValue: number) => {
    if (Number.isNaN(nextValue)) return;
    const minValue = min ?? Number.NEGATIVE_INFINITY;
    const maxValue = max ?? Number.POSITIVE_INFINITY;
    onChange(Math.min(Math.max(nextValue, minValue), maxValue));
  };

  return (
    <input
      type="number"
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => commitValue(e.target.valueAsNumber)}
      onKeyDown={(event) => {
        if (event.key === "ArrowUp") {
          event.preventDefault();
          commitValue(value + step);
        }

        if (event.key === "ArrowDown") {
          event.preventDefault();
          commitValue(value - step);
        }
      }}
      className={`no-number-stepper focus-ring-visible rounded-radius border border-border bg-canvas text-center text-fg ${
        compact ? "w-14 px-1 py-1 text-sm" : "w-20 px-2 py-1"
      }`}
    />
  );
};

InputNumberButton.displayName = "InputNumberButton";
InputNumberField.displayName = "InputNumberField";
