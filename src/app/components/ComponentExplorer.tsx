"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import OptionWheel from "@/module/react-bits/wheel";
import { ComponentPreview } from "@/module/component-doc/ComponentPreview";

export type ExplorerItem = {
  title: string;
  slug: string;
  description: string;
  previewKey: string;
};

type ComponentExplorerProps = {
  items: ExplorerItem[];
};

export function ComponentExplorer({ items }: ComponentExplorerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = items[selectedIndex] ?? items[0];

  if (!selected) return null;

  return (
    <section className="grid overflow-hidden rounded-3xl border border-border bg-surface shadow-sm lg:min-h-[42rem] lg:grid-cols-[minmax(17rem,0.34fr)_minmax(0,1fr)]">
      <aside className="relative min-h-[32rem] overflow-hidden border-b border-border bg-canvas lg:min-h-full lg:border-r lg:border-b-0">
        <div className="pointer-events-none absolute top-7 left-7 z-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-secondary uppercase">
            Components
          </p>
          <p className="mt-2 max-w-44 text-sm leading-6 text-fg-muted">
            Scroll, drag, or use the arrow keys.
          </p>
        </div>

        <OptionWheel
          items={items.map((item) => item.title)}
          defaultSelected={0}
          textColor="var(--color-fg-muted)"
          activeColor="var(--color-fg)"
          side="left"
          fontSize={2.5}
          spacing={1.45}
          curve={1}
          tilt={6}
          blur={1.5}
          fade={0.24}
          minOpacity={0}
          smoothing={200}
          inset={32}
          loop={false}
          draggable
          className="focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-inset"
          onChange={(index) => setSelectedIndex(index)}
        />
      </aside>

      <div className="flex min-w-0 flex-col p-5 sm:p-7 lg:p-9">
        <header className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.14em] text-secondary uppercase">
              Live preview
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg">
              {selected.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-fg-muted">
              {selected.description}
            </p>
          </div>

          <Link
            href={`/docs/component/${selected.slug}`}
            className="focus-ring-visible inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-canvas transition-opacity hover:opacity-80"
          >
            View component
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </header>

        <div className="flex min-h-0 flex-1 items-center py-6">
          <ComponentPreview
            key={selected.slug}
            previewKey={selected.previewKey}
            className="min-h-[28rem] w-full overflow-hidden rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
