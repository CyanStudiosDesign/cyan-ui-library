import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { Text } from "@/components/ui/typography";

export default function TypographyDemo() {
  return (
    <div className="space-y-4 max-w-xl p-6 bg-surface border border-border rounded-xl shadow-sm mx-auto">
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
    </div>
  );
}`;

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

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "typography-arrangements",
      title: "Typographic Layout Hierarchy",
      description: "Bundled layouts displaying composable structural text blocks pairing overlines, headings, paragraphs, and inline text variations.",
      previewKey: "typography-variants",
      code: `import { Text } from "@/components/ui/typography";

export default function TypographyVariantsGroup() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-xl mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Structural Headings Display */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Heading Scales</span>
        <Text variant="h1">Main Title (h1)</Text>
        <Text variant="h2">Section Header (h2)</Text>
        <Text variant="h3">Sub-Section (h3)</Text>
        <Text variant="h4">Small Component Label (h4)</Text>
      </div>

      {/* Category 2: Inline Text Customizations */}
      <div className="space-y-2 pt-2 border-t border-border">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Inline Elements</span>
        <Text variant="para">
          Use the <Text variant="code">code block</Text> styling or keyboard shortcut <Text variant="kbd">Ctrl + P</Text> highlights embedded right inside standard body paragraphs.
        </Text>
      </div>

      {/* Category 3: Alert & Status Responses */}
      <div className="space-y-1 pt-2 border-t border-border">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Validation Statuses</span>
        <Text variant="success">Task operation finalized successfully.</Text>
        <Text variant="error">Connection parameter check failed.</Text>
      </div>
    </div>
  );
}`,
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