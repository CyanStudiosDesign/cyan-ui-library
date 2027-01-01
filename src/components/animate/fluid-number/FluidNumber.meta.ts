import type { ComponentMeta } from "@/registry/types";

const importCode = `import { FluidNumber } from "@/components/animate/fluid-number";`;

const exampleCode = `<FluidNumber
  value={1299.99}
  format={{ style: "currency", currency: "USD" }}
  className="text-5xl font-semibold text-fg"
/>`;

export const fluidNumberMeta: ComponentMeta = {
  slug: "fluid-number",
  title: "Fluid Number",
  category: "animate",
  isNew: true,
  gridSpan: "2x1",
  description:
    "Locale-aware animated numeric display with independently rolling digit reels for currencies, percentages, decimals, and compact metrics.",
  installation: {
    command: "cyan ui fluid-number",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode,
    exampleCode,
  },
  playground: {
    controls: [
      {
        type: "range",
        name: "value",
        label: "Value",
        defaultValue: 1299.99,
        min: -500,
        max: 9999,
        step: 0.01,
      },
      {
        type: "select",
        name: "formatStyle",
        label: "Format Style",
        defaultValue: "decimal",
        options: [
          ["decimal", "Decimal"],
          ["currency", "Currency (USD)"],
          ["percent", "Percent"],
          ["compact", "Compact"],
        ],
      },
      {
        type: "text",
        name: "prefix",
        label: "Prefix",
        defaultValue: "",
      },
      {
        type: "text",
        name: "suffix",
        label: "Suffix",
        defaultValue: "",
      },
      {
        type: "boolean",
        name: "animated",
        label: "Animated",
        defaultValue: true,
      },
    ],
    code: (values, imports) => {
      const formatMap: Record<string, string> = {
        decimal: "{ minimumFractionDigits: 2, maximumFractionDigits: 2 }",
        currency: '{ style: "currency", currency: "USD" }',
        percent: '{ style: "percent", maximumFractionDigits: 1 }',
        compact: '{ notation: "compact", maximumFractionDigits: 1 }',
      };
      const style = values.formatStyle || "decimal";
      const lines = [
        `value={${values.value ?? "1299.99"}}`,
        `format={${formatMap[style] ?? formatMap.decimal}}`,
      ];
      if (values.prefix) lines.push(`prefix="${values.prefix}"`);
      if (values.suffix) lines.push(`suffix="${values.suffix}"`);
      if (values.animated === "false") lines.push("animated={false}");
      lines.push('className="text-5xl font-semibold text-fg"');
      return `${imports}\n\n<FluidNumber\n  ${lines.join("\n  ")}\n/>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Interactive Number Transitions",
      demo: "DefaultPreview",
      code: exampleCode,
    },
    {
      id: "formats",
      title: "Currency, Compact, Percent & Signed Metrics",
      description:
        "Locale-aware Intl.NumberFormat layouts with independent per-digit reels and reduced-motion support.",
      demo: "FormatShowcase",
      code: `<div className="grid grid-cols-2 gap-3">
  <FluidNumber value={14250.25} format={{ style: "currency", currency: "USD" }} />
  <FluidNumber value={12500} format={{ notation: "compact", maximumFractionDigits: 1 }} />
  <FluidNumber value={0.428} format={{ style: "percent", maximumFractionDigits: 1 }} />
  <FluidNumber value={-47.25} format={{ minimumFractionDigits: 2 }} suffix=" ms" />
</div>`,
    },
  ],
  props: [
    { name: "value", type: "number", defaultValue: "-", description: "Numeric value formatted and animated via Intl.NumberFormat." },
    { name: "locales", type: "Intl.LocalesArgument", defaultValue: "undefined", description: "BCP 47 locale tag or array passed to Intl.NumberFormat." },
    { name: "format", type: "Intl.NumberFormatOptions", defaultValue: "undefined", description: "Number formatting options (currency, percent, compact, precision)." },
    { name: "prefix", type: "string", defaultValue: '""', description: "Static string prepended before formatted parts." },
    { name: "suffix", type: "string", defaultValue: '""', description: "Static string appended after formatted parts." },
    { name: "animated", type: "boolean", defaultValue: "true", description: "Enables CSS reel transition between numeric changes." },
    { name: "respectMotionPreference", type: "boolean", defaultValue: "true", description: "Disables reel transitions when prefers-reduced-motion is enabled." },
    { name: "trend", type: "number | ((prev: number, next: number) => number)", defaultValue: "auto", description: "Direction indicator (`up`, `down`, `neutral`) exposed via `data-direction`." },
    { name: "transformTiming", type: "number | string", defaultValue: '"560ms cubic-bezier(.2,.75,.2,1)"', description: "Default CSS timing value for digit reel transforms." },
    { name: "className", type: "string", defaultValue: "undefined", description: "Custom classes applied to the root wrapper." },
  ],
};
