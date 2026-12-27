import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { TextType } from "@/components/text/text-type";

export default function TextTypeDemo() {
  return (
    <TextType
      text={["Fluid motion.", "Soft sound.", "Tactile feedback."]}
      className="text-2xl font-semibold tracking-tight text-fg"
    />
  );
}`;

export const textTypeMeta: ComponentMeta = {
  slug: "text-type",
  title: "Text Type",
  category: "text",
  description:
    "Typewriter text animation that cycles through phrases with configurable typing speed, deleting speed, pause duration, and blinking cursor.",
  installation: {
    command: "cyan ui text-type",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { TextType } from "@/components/text/text-type";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "text", name: "text", label: "Phrases (comma-separated)", defaultValue: "Fluid motion.,Soft sound.,Tactile feedback." },
      { type: "range", name: "typingSpeed", label: "Typing Speed (ms)", defaultValue: 65, min: 20, max: 160, step: 5 },
      { type: "range", name: "deletingSpeed", label: "Deleting Speed (ms)", defaultValue: 35, min: 15, max: 100, step: 5 },
      { type: "range", name: "pauseDuration", label: "Pause (ms)", defaultValue: 1600, min: 400, max: 4000, step: 200 },
      { type: "boolean", name: "showCursor", label: "Show Cursor", defaultValue: true },
      { type: "text", name: "cursorCharacter", label: "Cursor", defaultValue: "|" },
    ],
    code: (values, importCode) => {
      const phrases = (values.text || "Fluid motion.,Soft sound.,Tactile feedback.")
        .split(",")
        .map((s) => `"${s.trim()}"`)
        .join(", ");
      const props = [
        `text={[${phrases}]}`,
        values.typingSpeed && values.typingSpeed !== "65" ? `typingSpeed={${values.typingSpeed}}` : "",
        values.deletingSpeed && values.deletingSpeed !== "35" ? `deletingSpeed={${values.deletingSpeed}}` : "",
        values.pauseDuration && values.pauseDuration !== "1600" ? `pauseDuration={${values.pauseDuration}}` : "",
        values.showCursor === "false" ? "showCursor={false}" : "",
        values.cursorCharacter && values.cursorCharacter !== "|" ? `cursorCharacter="${values.cursorCharacter}"` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<TextType ${props} className="text-2xl font-semibold text-fg" />`;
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
    { name: "text", type: "string | string[]", description: "Single string or array of phrases to type and cycle through." },
    { name: "typingSpeed", type: "number", defaultValue: "65", description: "Milliseconds per character when typing." },
    { name: "deletingSpeed", type: "number", defaultValue: "35", description: "Milliseconds per character when deleting." },
    { name: "pauseDuration", type: "number", defaultValue: "1600", description: "Delay before deleting a completed phrase." },
    { name: "loop", type: "boolean", defaultValue: "true", description: "Continuously cycles through phrases when true." },
    { name: "showCursor", type: "boolean", defaultValue: "true", description: "Displays a blinking cursor after the text." },
    { name: "cursorCharacter", type: "string", defaultValue: '"|"', description: "Character rendered as the typing cursor." },
  ],
};
