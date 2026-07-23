import { CountUp } from "@/components/text/count-up";
import { componentDocs } from "@/registry/components";
import {
  ComponentExplorer,
  type ExplorerItem,
} from "@/site/docs/ComponentExplorer";

const explorerItems: ExplorerItem[] = componentDocs.map((doc) => ({
  title: doc.title,
  slug: doc.slug,
  description: doc.description,
  previewKey: doc.examples[0]?.previewKey ?? "",
}));

const stats = [
  { label: "Components", value: componentDocs.length },
  {
    label: "Live examples",
    value: componentDocs.reduce((total, doc) => total + doc.examples.length, 0),
  },
  { label: "Collections", value: 3 },
];

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-canvas px-4 py-10 text-fg sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <header className="grid gap-8 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
              Cyan UI library
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">
              Find the right component, then see it in action.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-fg-muted">
              Browse the complete library from one focused workspace. Select a
              component to update the preview without leaving this page.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="min-w-24 bg-canvas px-4 py-5 sm:min-w-32 sm:px-6"
              >
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  <CountUp
                    start={0}
                    end={stat.value}
                    trigger="in-view"
                    transition={{ duration: 1.1 }}
                    viewport={{ once: true, amount: 0.5 }}
                  />
                </dd>
                <dt className="mt-1 text-xs leading-5 text-fg-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </header>

        <ComponentExplorer items={explorerItems} />
      </div>
    </main>
  );
}
