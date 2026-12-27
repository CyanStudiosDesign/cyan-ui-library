import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `<span className="text-3xl font-semibold text-fg">
  Build interfaces that feel{" "}
  <RotatingText
    text={["fast", "polished", "reusable"]}
    trigger="in-view"
    stayDuration={0.9}
    transition={{ duration: 0.38, staggerChildren: 0.045 }}
    viewport={{ once: true, amount: 0.45 }}
    className="text-primary"
  />
</span>`;

export const rotatingTextMeta: ComponentMeta = {
  slug: "rotating-text",
  title: "Rotating Text",
  category: "text",
  gridSpan: "1x2",
  description:
    "Cycle through short phrases with a compact rolling text animation.",
  installation: {
    command: "cyan ui rotating-text",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { RotatingText } from "@/components/text/rotating-text";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "range",
        name: "stayDuration",
        label: "Stay duration (s)",
        defaultValue: 0.9,
        min: 0.3,
        max: 3,
        step: 0.1,
      },
      {
        type: "boolean",
        name: "loop",
        label: "Loop",
        defaultValue: true,
      },
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<span className="text-3xl font-semibold text-fg">\n  Build interfaces that feel{" "}\n  <RotatingText\n    text={["fast", "polished", "reusable"]}\n    stayDuration={${values.stayDuration ?? "0.9"}}\n    loop={${values.loop !== "false"}}\n    className="text-primary"\n  />\n</span>`,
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
    { name: "text", type: "string[]", defaultValue: "-", description: "Phrases to rotate through." },
    { name: "stayDuration", type: "number", defaultValue: "1.6", description: "Time each phrase stays visible, in seconds." },
    { name: "rotationDuration", type: "number", defaultValue: "0.42", description: "Enter and exit animation duration for each letter, in seconds." },
    { name: "staggerDelay", type: "number", defaultValue: "0.035", description: "Delay between each letter animation, in seconds." },
    { name: "trigger", type: '"immediate" | "in-view" | "manual"', defaultValue: '"immediate"', description: "Controls when phrase rotation starts." },
    { name: "loop", type: "boolean", defaultValue: "true", description: "Restarts from the first phrase after the last phrase." },
    { name: "className", type: "string", defaultValue: "undefined", description: "Classes forwarded to the root text wrapper." },
  ],
};
