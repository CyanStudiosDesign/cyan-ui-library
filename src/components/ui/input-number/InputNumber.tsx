"use client";

import React, { useEffect, useRef, useState } from "react";
import { Counter } from "@/components/animate/counter";
import { FluidButton } from "@/components/blocks/glass-button";
import { cn } from "@/lib/cn";

export interface InputNumberProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  negative?: boolean;
  type?: "horizontal" | "vertical" | "compact" | "labeled";
  className?: string;
}

export const InputNumber = ({
  value,
  onChange,
  min,
  max = 10000,
  step = 1,
  negative = true,
  className,
}: InputNumberProps) => {
  const effectiveMin = negative ? (min ?? -10000) : Math.max(0, min ?? 0);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      const len = inputRef.current.value.length;
      inputRef.current.setSelectionRange(len, len);
    }
  }, [isEditing]);

  const commitDraft = () => {
    const parsed = Number(draft.trim());
    if (draft.trim() !== "" && !Number.isNaN(parsed)) {
      onChange(clampNumber(parsed, effectiveMin, max));
    }
    setIsEditing(false);
  };

  const increment = () => {
    onChange(clampNumber(value + step, effectiveMin, max));
  };

  const decrement = () => {
    onChange(clampNumber(value - step, effectiveMin, max));
  };

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      {isEditing ? (
        <div className="relative flex items-center justify-center">
          <input
            ref={inputRef}
            type="text"
            inputMode="decimal"
            aria-label="Number value"
            value={draft}
            onChange={(e) => {
              const next = e.target.value;
              const pattern = negative ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;
              if (pattern.test(next)) {
                setDraft(next);
              }
            }}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                commitDraft();
              } else if (e.key === "Escape") {
                setDraft(String(value));
                setIsEditing(false);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                const next = clampNumber(value + step, effectiveMin, max);
                onChange(next);
                setDraft(String(next));
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const next = clampNumber(value - step, effectiveMin, max);
                onChange(next);
                setDraft(String(next));
              }
            }}
            style={{ width: `${Math.max(draft.length, 2) + 1}ch` }}
            className="border-b-2 border-fg/60 bg-transparent text-center text-4xl font-semibold tabular-nums text-fg caret-fg outline-none"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setDraft(String(value));
            setIsEditing(true);
          }}
          title="Click to edit"
          className="cursor-text rounded-radius px-2 py-0.5 transition-colors hover:bg-subtle/40 focus:outline-none"
        >
          <Counter
            value={value}
            duration={0.45}
            allowNegative={negative}
            className="text-4xl font-semibold text-fg"
          />
        </button>
      )}

      <div className="flex items-center gap-2">
        <FluidButton
          size="sm"
          material="clear"
          disabled={value <= effectiveMin}
          onClick={decrement}
          aria-label="Decrease value"
        >
          -
        </FluidButton>
        <FluidButton
          size="sm"
          material="clear"
          disabled={value >= max}
          onClick={increment}
          aria-label="Increase value"
        >
          +
        </FluidButton>
      </div>
    </div>
  );
};

InputNumber.displayName = "InputNumber";

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}
