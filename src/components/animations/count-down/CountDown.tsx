"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export interface CountDownProps {
  /** Total seconds to count down from (ignored if targetDate is set). */
  seconds?: number;
  /** Optional ISO date string or Date to count down to. */
  targetDate?: string | Date;
  /** Show days segment when > 0 or always. */
  showDays?: boolean;
  /** Start automatically on mount. */
  autoStart?: boolean;
  onComplete?: () => void;
  className?: string;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function splitSeconds(total: number): TimeParts {
  const clamped = Math.max(0, Math.floor(total));
  const days = Math.floor(clamped / 86400);
  const hours = Math.floor((clamped % 86400) / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return { days, hours, minutes, seconds };
}

function RollingDigit({ digit }: { digit: number }) {
  return (
    <span className="relative inline-block h-[1.2em] w-[0.68em] overflow-hidden align-top tabular-nums">
      <span
        className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(-${digit * 10}%)` }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span
            key={n}
            className="flex h-[1.2em] items-center justify-center leading-none"
          >
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

function Segment({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  const d1 = Number(padded[0]);
  const d2 = Number(padded[1]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center rounded-xl border border-border bg-surface px-3 py-2 font-mono text-2xl font-semibold text-fg shadow-sm sm:text-3xl">
        <RollingDigit digit={d1} />
        <RollingDigit digit={d2} />
      </div>
      <span className="text-[10px] font-medium uppercase tracking-widest text-fg-muted">
        {label}
      </span>
    </div>
  );
}

export function CountDown({
  seconds = 3665,
  targetDate,
  showDays = false,
  autoStart = true,
  onComplete,
  className,
}: CountDownProps) {
  const getInitialRemaining = () => {
    if (targetDate) {
      const targetMs =
        typeof targetDate === "string"
          ? Date.parse(targetDate)
          : targetDate.getTime();
      return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    }
    return Math.max(0, Math.floor(seconds));
  };

  const [remaining, setRemaining] = useState<number>(getInitialRemaining);

  useEffect(() => {
    setRemaining(getInitialRemaining());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, targetDate]);

  useEffect(() => {
    if (!autoStart || remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [autoStart, remaining > 0, onComplete]);

  const parts = splitSeconds(remaining);

  return (
    <div
      role="timer"
      aria-live="off"
      className={cn("inline-flex flex-wrap items-center gap-2.5", className)}
    >
      {showDays || parts.days > 0 ? (
        <>
          <Segment value={parts.days} label="Days" />
          <span className="pb-5 font-mono text-xl text-fg-muted">:</span>
        </>
      ) : null}
      <Segment value={parts.hours} label="Hours" />
      <span className="pb-5 font-mono text-xl text-fg-muted">:</span>
      <Segment value={parts.minutes} label="Mins" />
      <span className="pb-5 font-mono text-xl text-fg-muted">:</span>
      <Segment value={parts.seconds} label="Secs" />
    </div>
  );
}
