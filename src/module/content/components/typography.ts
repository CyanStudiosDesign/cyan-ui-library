import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="space-y-4 max-w-xl p-6 bg-surface border border-border rounded-xl shadow-sm mx-auto">
  <Text variant="overline">Platform Architecture Documentation</Text>
  <Text variant="h1">Typography Guide Matrix</Text>
  <Text variant="lead">
    Configure system text scales using central design tokens to enforce clean line-height and typographic hierarchies across layouts.
  </Text>
  <Text variant="para">
    This standard paragraph supports embedded nodes such as <Text variant="code">cyan add typography</Text> or keyboard layout tags like <Text variant="kbd">⌘ K</Text> seamlessly inline.
  </Text>
  <Text variant="blockquote">
    "Consistently structured text blocks drastically enhance developer scannability and user text comprehension."
  </Text>
</div>`;

export const typographyDoc: ComponentDoc = {
  slug: "typography",
  title: "Typography",
  description:
    "A clean design system text wrapper that matches variant keys to semantic HTML tags and corresponding typography tokens.",

  installation: {
    command: "cyan add typography",
    manual: [
      "Copy the typography primitive component file into your components/ui directory structure.",
      "Verify that your global CSS theme contains mappings for text weights, text sizes, and design system color tokens.",
    ],
  },

  usage: {
    importCode: `import { Text } from "@/components/ui/typography";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "text-hierarchy",
      title: "Typographic Layout Hierarchy",
      description: "Demonstrates composable structural layout blocks pairing overlines, core h1 page headings, leading copy paragraphs, and inline text modifications natively.",
      previewKey: "typography-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"h1" | "h2" | "h3" | "h4" | "lead" | "para" | "muted" | "small" | "caption" | "label" | "overline" | "link" | "code" | "kbd" | "strong" | "error" | "success" | "blockquote"',
      defaultValue: '"para"',
      description: "Controls the specific HTML tag mapping configuration and applies matching typographic line styles.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Custom inline class names forwarded to adjust text alignments, responsive sizes, line limits, or color details via the cn() utility tool.",
    },
  ],
};