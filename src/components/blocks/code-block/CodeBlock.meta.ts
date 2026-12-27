import type { ComponentMeta } from "@/registry/types";

const importCode = `import { CodeBlock } from "@/components/blocks/code-block";`;
const exampleCode = `<CodeBlock language="python" code={code} />`;

export const codeBlockMeta: ComponentMeta = {
  slug: "code-block",
  title: "Code Block",
  category: "display",
  gridSpan: "1x2",
  isNew: true,
  description:
    "Syntax-highlighted code with line numbers, diffs, highlights and copy.",
  dependencies: { packages: ["prism-react-renderer", "lucide-react"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "language",
        label: "Language",
        defaultValue: "react",
        options: [
          ["react", "React"],
          ["python", "Python"],
          ["javascript", "JavaScript"],
          ["html", "HTML"],
        ],
      },
      {
        type: "range",
        name: "startLine",
        label: "Start line",
        defaultValue: 1,
        min: 1,
        max: 500,
        step: 1,
      },
      {
        type: "boolean",
        name: "showLineNumbers",
        label: "Line numbers",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "indentGuides",
        label: "Indent guides",
        defaultValue: false,
      },
    ],
    code: (values, imports) =>
      `${imports}\n\n<CodeBlock\n  language="${values.language}"\n  code={code}\n  startLine={${values.startLine}}\n  showLineNumbers={${values.showLineNumbers}}\n  indentGuides={${values.indentGuides}}\n/>`,
  },
  examples: [
    {
      id: "default",
      title: "Default",
      demo: "DefaultPreview",
      code: exampleCode,
    },
    {
      id: "switcher",
      title: "Language select",
      demo: "SwitcherPreview",
      code: `<CodeBlock variants={variants} />`,
    },
    {
      id: "lines",
      title: "Start line and highlight",
      demo: "LinesPreview",
      code: `<CodeBlock language="python" code={code} startLine={219} highlightedLines={[220]} />`,
    },
    {
      id: "diff",
      title: "Added and removed lines",
      demo: "DiffPreview",
      code: `<CodeBlock code={code} removedLines={[2]} addedLines={[3]} />`,
    },
  ],
  props: [
    {
      name: "code",
      type: "string",
      defaultValue: '""',
      description: "Source to display.",
    },
    {
      name: "language",
      type: "CodeLanguage",
      defaultValue: '"react"',
      description:
        "html, xml, svg, mathml, css, javascript, typescript, react, jsx, tsx, flow, coffeescript, actionscript, python, c, cpp, objectivec, go, rust, swift, kotlin, reason, json, yaml, graphql, sql, markdown, regex, text, plaintext, bash, or terminal.",
    },
    {
      name: "variants",
      type: "CodeVariant[]",
      defaultValue: "-",
      description: "Snippets per language; shows a select.",
    },
    {
      name: "onLanguageChange",
      type: "(language) => void",
      defaultValue: "-",
      description: "Called when the select changes.",
    },
    {
      name: "filename",
      type: "string",
      defaultValue: "-",
      description: "Header title; the language name if omitted.",
    },
    {
      name: "startLine",
      type: "number",
      defaultValue: "1",
      description: "Number of the first line.",
    },
    {
      name: "showLineNumbers",
      type: "boolean",
      defaultValue: "true",
      description: "Shows line numbers.",
    },
    {
      name: "highlightedLines",
      type: "number[]",
      defaultValue: "[]",
      description: "Lines to highlight, by displayed number.",
    },
    {
      name: "addedLines",
      type: "number[]",
      defaultValue: "[]",
      description: "Lines marked as added.",
    },
    {
      name: "removedLines",
      type: "number[]",
      defaultValue: "[]",
      description: "Lines marked as removed; not copied.",
    },
    {
      name: "indentGuides",
      type: "boolean",
      defaultValue: "false",
      description: "Colored indentation guides.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "-",
      description: "Classes for the outer element.",
    },
  ],
};
