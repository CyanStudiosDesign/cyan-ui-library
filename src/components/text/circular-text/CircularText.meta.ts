import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `<CircularText
  text="Cyan * Studios * "
  trigger="in-view"
  transition={{ duration: 6 }}
  viewport={{ once: true, amount: 0.6 }}
  radius={120}
  className="text-fg"
/>`;

export const circularTextMeta: ComponentMeta = {
  slug: "circular-text",
  title: "Circular Text",
  category: "text",
  description:
    "Rotating text on a circular path for expressive badges and visual accents.",
  installation: {
    command: "cyan add circular-text",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { CircularText } from "@/components/text/circular-text";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "text",
        name: "text",
        label: "Text",
        defaultValue: "Cyan * Studios * ",
      },
      {
        type: "range",
        name: "radius",
        label: "Radius (px)",
        defaultValue: 120,
        min: 48,
        max: 160,
        step: 4,
      },
      {
        type: "range",
        name: "duration",
        label: "Duration (s)",
        defaultValue: 6,
        min: 2,
        max: 20,
        step: 1,
      },
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<CircularText\n  text="${values.text || "Cyan * Studios * "}"\n  radius={${values.radius ?? "120"}}\n  duration={${values.duration ?? "6"}}\n  className="text-fg"\n/>`,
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
    { name: "text", type: "string", defaultValue: "-", description: "Text rendered around the circular path." },
    { name: "duration", type: "number", defaultValue: "10", description: "Time for one full rotation, in seconds." },
    { name: "radius", type: "number", defaultValue: "72", description: "Radius of the circular path in pixels." },
    { name: "trigger", type: '"immediate" | "in-view" | "manual"', defaultValue: '"immediate"', description: "Controls when circular rotation starts." },
    { name: "transition", type: "{ duration?: number }", defaultValue: "duration prop", description: "Framer-like timing object for one full rotation." },
    { name: "className", type: "string", defaultValue: "undefined", description: "Classes forwarded to the root wrapper." },
  ],
};
