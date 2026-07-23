import { ArrowRight, Box, Component, LayoutTemplate } from "lucide-react";

const layers = [
  {
    label: "Primitive",
    example: "Button",
    icon: Box,
    className: "translate-x-0",
  },
  {
    label: "Component",
    example: "Command menu",
    icon: Component,
    className: "translate-x-4",
  },
  {
    label: "Block",
    example: "Footer",
    icon: LayoutTemplate,
    className: "translate-x-8",
  },
];

export default function CompositionSystem() {
  return (
    <article className="group relative flex min-h-[27rem] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080a0b] p-6 transition-colors duration-300 hover:bg-[#0d1113] sm:p-8 lg:col-span-5 lg:row-span-2">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(0,129,163,0.13),transparent_42%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex min-h-64 flex-1 items-center justify-center py-4">
        <div className="w-full max-w-sm space-y-3">
          {layers.map(({ label, example, icon: Icon, className }, index) => (
            <div
              key={label}
              className={`flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0e1213] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.24)] transition-transform duration-500 group-hover:translate-x-0 ${className}`}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-secondary">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.65rem] font-semibold tracking-[0.13em] text-white/35 uppercase">
                  {label}
                </span>
                <strong className="mt-1 block truncate text-sm font-medium text-white/85">
                  {example}
                </strong>
              </span>
              {index < layers.length - 1 ? (
                <ArrowRight aria-hidden="true" className="size-4 text-white/20" />
              ) : (
                <span className="size-2 rounded-full bg-secondary shadow-[0_0_16px_rgba(0,129,163,0.8)]" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-6">
        <h3 className="text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
          From primitive to product
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-white/55 sm:text-sm">
          Primitives, components, and complete blocks.
        </p>
      </div>
    </article>
  );
}
