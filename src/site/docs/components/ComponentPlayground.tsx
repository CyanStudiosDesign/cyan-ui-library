"use client";

import { RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, type ReactNode } from "react";
import { PreviewCodeTabs } from "./PreviewCodeTabs";

export function usePlaygroundSettings<Name extends string, Control extends { name: Name }>(
  defaults: Record<Name, string>,
  controls: readonly Control[],
  normalize: (control: Control, value: string) => string,
) {
  const query = useSearchParams();
  const settings = { ...defaults };
  for (const control of controls) {
    const value = query.get(control.name);
    if (value !== null) settings[control.name] = normalize(control, value);
  }

  function setSetting(control: Control, value: string) {
    const url = new URL(window.location.href);
    const next = normalize(control, value);
    if (next === defaults[control.name]) url.searchParams.delete(control.name);
    else url.searchParams.set(control.name, next);
    window.history.replaceState(null, "", url);
  }

  function reset() {
    const url = new URL(window.location.href);
    for (const { name } of controls) url.searchParams.delete(name);
    window.history.replaceState(null, "", url);
  }

  return { settings, setSetting, reset, changed: controls.some(({ name }) => query.has(name)) };
}

export function ComponentPlayground({ title, preview, code, reset, changed, description, children }: {
  title: string;
  preview: ReactNode;
  code: string;
  reset: () => void;
  changed: boolean;
  description?: string;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <PreviewCodeTabs
        title={title}
        preview={preview}
        code={code}
        previewClassName="grid min-h-72 place-items-center rounded-radius border border-border bg-transparent p-4 sm:min-h-88 sm:p-8"
      />

      <section id="customize" aria-labelledby={headingId} className="scroll-mt-20 rounded-radius border border-border bg-surface p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 id={headingId} className="text-lg font-semibold text-fg">Customize</h2>
            <p className="text-xs text-fg-muted">
              {description ?? "Changes are saved in the URL."}
            </p>
          </div>
          <button
            type="button"
            disabled={!changed}
            onClick={reset}
            className="focus-ring-visible inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs font-medium text-fg hover:bg-subtle disabled:opacity-45"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset
          </button>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {children}
        </div>
      </section>
    </div>
  );
}
