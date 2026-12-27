import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { FoldText } from "@/components/text/fold-text";

export default function FoldTextDemo() {
  return (
    <FoldText
      text="Fold Into View"
      className="text-3xl font-bold tracking-tight text-fg"
    />
  );
}`;

export const foldTextMeta: ComponentMeta = {
  slug: "fold-text",
  title: "Fold Text",
  category: "text",
  gridSpan: "1x2",
  description:
    "Staggered 3D perspective fold animation that hinges characters or words along the X-axis on hover, click, or mount.",
  installation: {
    command: "cyan ui fold-text",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { FoldText } from "@/components/text/fold-text";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "text", name: "text", label: "Text", defaultValue: "Fold Into View" },
      {
        type: "select",
        name: "trigger",
        label: "Trigger",
        defaultValue: "hover",
        options: [
          ["hover", "Hover"],
          ["click", "Click"],
          ["mount", "Mount"],
        ],
      },
      {
        type: "select",
        name: "splitBy",
        label: "Split By",
        defaultValue: "chars",
        options: [
          ["chars", "Characters"],
          ["words", "Words"],
        ],
      },
      { type: "range", name: "foldAngle", label: "Fold Angle (deg)", defaultValue: 78, min: 30, max: 90, step: 6 },
      { type: "range", name: "stagger", label: "Stagger (ms)", defaultValue: 28, min: 10, max: 80, step: 4 },
    ],
    code: (values, importCode) => {
      const props = [
        `text="${values.text || "Fold Into View"}"`,
        values.trigger && values.trigger !== "hover" ? `trigger="${values.trigger}"` : "",
        values.splitBy && values.splitBy !== "chars" ? `splitBy="${values.splitBy}"` : "",
        values.foldAngle && values.foldAngle !== "78" ? `foldAngle={${values.foldAngle}}` : "",
        values.stagger && values.stagger !== "28" ? `stagger={${values.stagger}}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<FoldText ${props} className="text-3xl font-bold text-fg" />`;
    },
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
    { name: "text", type: "string", description: "Text string to fold and unfold." },
    { name: "foldAngle", type: "number", defaultValue: "78", description: "Rotation angle around X-axis in degrees." },
    { name: "duration", type: "number", defaultValue: "520", description: "Transition duration in milliseconds." },
    { name: "stagger", type: "number", defaultValue: "28", description: "Delay between consecutive tokens in milliseconds." },
    { name: "splitBy", type: '"chars" | "words"', defaultValue: '"chars"', description: "Animates individual characters or whole words." },
    { name: "trigger", type: '"hover" | "click" | "mount"', defaultValue: '"hover"', description: "Interaction or lifecycle event that triggers the fold." },
  ],
};
