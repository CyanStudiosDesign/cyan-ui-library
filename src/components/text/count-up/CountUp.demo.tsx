"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Transition } from "@/lib/animate";
import { playSound } from "@/lib/sound-engine";
import { CountUp } from "./CountUp";

export function Playground({ values }: { values: Record<string, string> }) {
  const end = Number(values.end ?? "12840");
  const duration = Number(values.duration ?? "2");
  const separator = values.separator ?? ",";
  const safeDuration = Number.isFinite(duration) ? duration : 2;
  const [runKey, setRunKey] = useState(0);
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    setShowReset(false);
    const timer = window.setTimeout(() => {
      setShowReset(true);
    }, safeDuration * 1000 + 1000);
    return () => window.clearTimeout(timer);
  }, [end, safeDuration, separator, runKey]);

  return (
    <div className="relative flex flex-col items-center">
      <CountUp
        key={`${end}-${safeDuration}-${separator}-${runKey}`}
        start={0}
        end={Number.isFinite(end) ? end : 12840}
        duration={safeDuration}
        separator={separator}
        className="text-5xl font-semibold leading-none text-fg"
      />

      <Transition
        show={showReset}
        type="fade"
        duration={200}
        className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap"
      >
        <button
          type="button"
          onClick={() => {
            playSound("click");
            setRunKey((k) => k + 1);
          }}
          className="inline-flex items-center gap-1.5 text-xs text-fg-muted transition-colors hover:text-fg"
        >
          <span className="inline-flex size-4 items-center justify-center rounded-full border border-border bg-surface">
            <RotateCcw className="size-2.5" />
          </span>
          <span>Reset</span>
        </button>
      </Transition>
    </div>
  );
}

export function DefaultPreview() {
  return <Playground values={{ end: "12840", duration: "2", separator: "," }} />;
}
