"use client";

import { useState } from "react";
import { Counter } from "@/components/animate/counter";

const places = [100000, 10000, 1000, 100, 10, 1];

export function CounterExample() {
  const [value, setValue] = useState(128);

  function increment() {
    setValue((currentValue) => Math.min(currentValue + 1, 999999));
  }

  function decrement() {
    setValue((currentValue) => Math.max(currentValue - 1, -999999));
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <Counter
        value={value}
        trigger="in-view"
        viewport={{ once: true, amount: 0.5 }}
        places={places}
        allowNegative
        transition={{ duration: 0.55 }}
        className="text-5xl font-semibold leading-none text-fg"
      />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={decrement}
          className="focus-ring-visible rounded-radius border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-subtle"
        >
          -1
        </button>
        <button
          type="button"
          onClick={increment}
          className="focus-ring-visible rounded-radius border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-fg transition-colors hover:bg-primary-hover"
        >
          +1
        </button>
      </div>
    </div>
  );
}
