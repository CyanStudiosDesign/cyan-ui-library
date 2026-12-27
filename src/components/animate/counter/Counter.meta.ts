import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `<Counter
  value={2048}
  trigger="in-view"
  viewport={{ once: true, amount: 0.5 }}
  places={[100000, 10000, 1000, 100, 10, 1]}
  allowNegative
  transition={{ duration: 0.55 }}
  className="text-5xl font-semibold text-fg"
/>`;

export const counterMeta: ComponentMeta = {
  slug: "counter",
  title: "Counter",
  category: "animate",
  description:
    "Odometer-style numeric animation for stats, metrics, and data highlights.",
  installation: {
    command: "cyan ui counter",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { Counter } from "@/components/animate/counter";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "range",
        name: "value",
        label: "Value",
        defaultValue: 2048,
        min: -100,
        max: 9999,
        step: 1,
      },
      {
        type: "range",
        name: "duration",
        label: "Duration (s)",
        defaultValue: 0.55,
        min: 0.1,
        max: 2,
        step: 0.05,
      },
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<Counter\n  value={${values.value ?? "128"}}\n  duration={${values.duration ?? "0.55"}}\n  allowNegative\n  className="text-5xl font-semibold text-fg"\n/>`,
  },
  examples: [
    {
      id: "default",
      title: "Interactive Counter",
      demo: "DefaultPreview",
      code: defaultExampleCode,
    },
  ],
  props: [
    { name: "value", type: "number", defaultValue: "-", description: "The numeric value to display in the counter." },
    { name: "places", type: '(number | ".")[]', defaultValue: "auto", description: 'Defines which digit positions to display. Use "." for the decimal point.' },
    { name: "duration", type: "number", defaultValue: "0.45", description: "Digit reel transition duration, in seconds." },
    { name: "trigger", type: '"immediate" | "in-view" | "manual"', defaultValue: '"immediate"', description: "Controls when the counter begins animating." },
    { name: "allowNegative", type: "boolean", defaultValue: "false", description: "Allows negative values to render with a minus sign." },
    { name: "separator", type: "string", defaultValue: '","', description: "Thousands separator." },
    { name: "className", type: "string", defaultValue: "undefined", description: "Classes forwarded to the root wrapper." },
  ],
};
