"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const breakpoints = [
  { label: "320", width: 34 },
  { label: "768", width: 54 },
  { label: "1024", width: 76 },
  { label: "4K", width: 100 },
];

export default function Responsive() {
  const [step, setStep] = useState(0);
  const breakpoint = breakpoints[step];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStep((current) => (current + 1) % breakpoints.length);
    }, 2_400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <article className="group relative flex flex-col justify-between bg-canvas p-6 sm:p-7 lg:col-span-1">
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center py-2 sm:py-3">
        <div className="flex h-36 w-full max-w-md items-center justify-center sm:h-40">
          <div
            className="relative h-28 max-w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-lg transition-[width] duration-1000 ease-in-out motion-reduce:transition-none sm:h-32"
            style={{ width: `${breakpoint.width}%` }}
          >
            <div className="absolute inset-x-3 top-4 flex items-center gap-1 sm:inset-x-5 sm:top-5 sm:gap-1.5">
              <span className="size-1.5 shrink-0 rounded-full bg-secondary sm:size-2" />
              <span className="size-1.5 shrink-0 rounded-full bg-fg-subtle sm:size-2" />
              <span className="size-1.5 shrink-0 rounded-full bg-fg-subtle sm:size-2" />
            </div>
            <div className="absolute inset-x-3 top-11 space-y-2.5 sm:inset-x-5 sm:top-14 sm:space-y-3">
              <div className="h-2 w-2/5 rounded-full bg-fg sm:h-2.5" />
              <div className="h-1.5 w-4/5 rounded-full bg-fg-muted sm:h-2" />
              <div className="h-1.5 w-3/5 rounded-full bg-fg-subtle sm:h-2" />
            </div>
          </div>
        </div>

        <div className="mt-2 min-w-24 rounded-xl border border-border bg-surface px-4 py-2 text-center font-mono text-base tabular-nums text-fg shadow-lg">
          {breakpoint.label}
        </div>
      </div>

      <Link
        href="/ui/components"
        className="mt-6 flex items-end justify-between gap-4"
      >
        <p className="flex flex-col text-sm leading-relaxed text-fg-muted">
          <strong className="font-medium text-fg">320px to 4K.</strong>
          Sharp on every screen.
        </p>
        <span className="flex shrink-0 items-center justify-center text-fg-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] -rotate-45 group-hover:-rotate-90 group-hover:text-fg">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M2.5 3.5H5.8L11.2 8.9V3.5H13.5V12.2C13.5 13.05 12.8 13.7 11.95 13.7C11.55 13.7 11.15 13.55 10.85 13.25L2.5 4.9V3.5Z" />
          </svg>
        </span>
      </Link>
    </article>
  );
}
