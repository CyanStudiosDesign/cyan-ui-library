import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `<SplitText
  text="Design systems should feel alive"
  splitType="chars"
  trigger="in-view"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, staggerChildren: 0.055 }}
  viewport={{ once: true, amount: 0.35 }}
  className="text-3xl font-semibold text-fg"
/>`;

const wordsCode = `<SplitText
  text="Animate by full words for calmer editorial motion."
  splitType="words"
  trigger="in-view"
  direction="right"
  delay={0.15}
  transition={{ duration: 0.5, staggerChildren: 0.14 }}
  viewport={{ once: true, amount: 0.4 }}
  className="text-xl text-fg-muted"
/>`;

const linesCode = `<SplitText
  text={"Interface motion\\nshould clarify state\\nwithout stealing focus"}
  splitType="lines"
  trigger="in-view"
  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
  transition={{ duration: 0.8, staggerChildren: 0.14 }}
  viewport={{ once: true, amount: 0.45 }}
  className="text-2xl font-medium leading-tight text-fg"
/>`;

export const splitTextMeta: ComponentMeta = {
  slug: "split-text",
  title: "Split Text",
  category: "text",
  gridSpan: "1x2",
  description:
    "Animate headings and editorial text by character, word, or line with shared motion triggers.",
  installation: {
    command: "cyan ui split-text",
  },
  usage: {
    importCode: `import { SplitText } from "@/components/text/split-text";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "splitType",
        label: "Split type",
        defaultValue: "chars",
        options: [
          ["chars", "Characters"],
          ["words", "Words"],
          ["lines", "Lines"],
        ],
      },
      {
        type: "select",
        name: "direction",
        label: "Direction",
        defaultValue: "up",
        options: [
          ["up", "Up"],
          ["down", "Down"],
          ["left", "Left"],
          ["right", "Right"],
          ["none", "None"],
        ],
      },
      {
        type: "text",
        name: "text",
        label: "Text",
        defaultValue: "Design systems should feel alive",
      },
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<SplitText\n  text="${values.text || "Design systems should feel alive"}"\n  splitType="${values.splitType || "chars"}"\n  direction="${values.direction || "up"}"\n  className="text-3xl font-semibold text-fg"\n/>`,
  },
  examples: [
    {
      id: "chars",
      title: "Characters",
      demo: "CharsPreview",
      code: defaultExampleCode,
    },
    {
      id: "words",
      title: "Words",
      demo: "WordsPreview",
      code: wordsCode,
    },
    {
      id: "lines",
      title: "Lines",
      demo: "LinesPreview",
      code: linesCode,
    },
  ],
  props: [
    {
      name: "text",
      type: "string",
      defaultValue: "-",
      description: "The text to split and animate.",
    },
    {
      name: "splitType",
      type: '"chars" | "words" | "lines"',
      defaultValue: '"chars"',
      description:
        "Controls whether characters, words, or newline-delimited lines are animated.",
    },
    {
      name: "characterLayout",
      type: '"words" | "flat"',
      defaultValue: '"words"',
      description:
        'With splitType="chars", flat layout lets a parent flex or grid container position individual characters, including spaces.',
    },
    {
      name: "direction",
      type: '"up" | "down" | "left" | "right" | "none"',
      defaultValue: '"up"',
      description: "Sets the initial movement direction for each animated part.",
    },
    {
      name: "trigger",
      type: '"immediate" | "in-view" | "manual"',
      defaultValue: '"immediate"',
      description:
        "Controls whether animation starts on mount, in view, or through startWhen.",
    },
    {
      name: "transition",
      type: "{ duration?: number; delay?: number; staggerChildren?: number }",
      defaultValue: "duration props",
      description:
        "Framer-like timing controls for duration, delay, and stagger.",
    },
  ],
};
