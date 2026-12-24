import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `<CountUp
  start={0}
  end={12840}
  trigger="in-view"
  transition={{ delay: 0.15, duration: 2 }}
  viewport={{ once: true, amount: 0.5 }}
  separator=","
  className="text-5xl font-semibold text-fg"
/>`;

export const countUpMeta: ComponentMeta = {
  slug: "count-up",
  title: "CountUp",
  category: "text",
  description:
    "Animate numeric values for stats, metrics, and compact data highlights.",
  installation: {
    command: "cyan add count-up",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { CountUp } from "@/components/text/count-up";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "range",
        name: "end",
        label: "Target value",
        defaultValue: 12840,
        min: 100,
        max: 50000,
        step: 100,
      },
      {
        type: "range",
        name: "duration",
        label: "Duration (s)",
        defaultValue: 2,
        min: 0.5,
        max: 5,
        step: 0.5,
      },
      {
        type: "text",
        name: "separator",
        label: "Separator",
        defaultValue: ",",
      },
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<CountUp\n  start={0}\n  end={${values.end ?? "12840"}}\n  duration={${values.duration ?? "2"}}\n  separator="${values.separator ?? ","}"\n  className="text-5xl font-semibold text-fg"\n/>`,
  },
  examples: [
    {
      id: "default",
      title: "Default",
      demo: "DefaultPreview",
      code: defaultExampleCode,
    },
  ],
  props: [
    { name: "start", type: "number", defaultValue: "-", description: "The number shown before the animation starts." },
    { name: "end", type: "number", defaultValue: "-", description: "The number the animation counts toward." },
    { name: "delay", type: "number", defaultValue: "0", description: "Delay before counting begins, in seconds." },
    { name: "duration", type: "number", defaultValue: "1", description: "How long the count animation runs, in seconds." },
    { name: "trigger", type: '"immediate" | "in-view" | "manual"', defaultValue: '"immediate"', description: "Controls when the count starts." },
    { name: "separator", type: "string", defaultValue: '","', description: "Thousands separator used while formatting the number." },
    { name: "className", type: "string", defaultValue: "undefined", description: "Classes forwarded to the root text wrapper." },
  ],
};
