"use client";

import { useEffect, useState } from "react";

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
    <article className="group relative flex min-h-[27rem] flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-colors duration-300 hover:bg-subtle lg:col-span-5 lg:row-span-2">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,color-mix(in_srgb,var(--color-secondary)_12%,transparent),transparent_42%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center py-2 sm:py-3">
        <div className="flex h-36 w-full max-w-md items-center justify-center sm:h-40">
          <div
            className="relative h-28 max-w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-canvas shadow-lg transition-[width] duration-1000 ease-in-out motion-reduce:transition-none sm:h-32"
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

        <div className="mt-2 min-w-24 rounded-xl border border-border bg-canvas px-4 py-2 text-center font-mono text-base tabular-nums text-fg shadow-lg">
          {breakpoint.label}
        </div>
      </div>

      <div className="relative mt-auto">
        <h3 className="text-lg font-medium tracking-[-0.02em] text-fg sm:text-xl">
          320px to 4K
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-fg-muted sm:text-sm">
          Sharp on every screen.
        </p>
      </div>
    </article>
  );
}
