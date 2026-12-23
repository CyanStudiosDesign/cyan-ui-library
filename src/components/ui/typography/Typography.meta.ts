import type { ComponentMeta } from "@/registry/types";

export const typographyMeta: ComponentMeta = {
  "slug": "typography",
  "title": "Typography",
  "category": "display",
  "description": "A clean design system text wrapper that matches variant keys to semantic HTML tags and corresponding typography tokens.",
  "installation": {
    "command": "cyan add typography",
    "manual": [
      "Copy the typography primitive component file into your components/ui directory structure.",
      "Verify that your global CSS theme contains mappings for text weights, text sizes, and design system color tokens."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Text } from \"@/components/ui/typography\";",
    "exampleCode": "import { Text } from \"@/components/ui/typography\";\n\nexport default function TypographyDemo() {\n  return (\n    <div className=\"space-y-4 max-w-xl p-6 bg-surface border border-border rounded-xl shadow-sm mx-auto\">\n      <Text variant=\"overline\">Platform Architecture Documentation</Text>\n      <Text variant=\"h1\">Typography Guide Matrix</Text>\n      <Text variant=\"lead\">\n        Configure system text scales using central design tokens to enforce clean line-height and typographic hierarchies across layouts.\n      </Text>\n      <Text variant=\"para\">\n        This standard paragraph supports embedded nodes such as <Text variant=\"code\">cyan add typography</Text> or keyboard layout tags like <Text variant=\"kbd\">⌘ K</Text> seamlessly inline.\n      </Text>\n      <Text variant=\"blockquote\">\n        \"Consistently structured text blocks drastically enhance developer scannability and user text comprehension.\"\n      </Text>\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "typography-arrangements",
      "title": "Typographic Layout Hierarchy",
      "description": "Bundled layouts displaying composable structural text blocks pairing overlines, headings, paragraphs, and inline text variations.",
      "demo": "TypographyVariantsPreview",
      "code": "import { Text } from \"@/components/ui/typography\";\n\nexport default function TypographyVariantsGroup() {\n  return (\n    <div className=\"flex flex-col gap-8 w-full max-w-xl mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* Category 1: Structural Headings Display */}\n      <div className=\"space-y-2\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1\">Heading Scales</span>\n        <Text variant=\"h1\">Main Title (h1)</Text>\n        <Text variant=\"h2\">Section Header (h2)</Text>\n        <Text variant=\"h3\">Sub-Section (h3)</Text>\n        <Text variant=\"h4\">Small Component Label (h4)</Text>\n      </div>\n\n      {/* Category 2: Inline Text Customizations */}\n      <div className=\"space-y-2 pt-2 border-t border-border\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1\">Inline Elements</span>\n        <Text variant=\"para\">\n          Use the <Text variant=\"code\">code block</Text> styling or keyboard shortcut <Text variant=\"kbd\">Ctrl + P</Text> highlights embedded right inside standard body paragraphs.\n        </Text>\n      </div>\n\n      {/* Category 3: Alert & Status Responses */}\n      <div className=\"space-y-1 pt-2 border-t border-border\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1\">Validation Statuses</span>\n        <Text variant=\"success\">Task operation finalized successfully.</Text>\n        <Text variant=\"error\">Connection parameter check failed.</Text>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "variant",
      "type": "\"h1\" | \"h2\" | \"h3\" | \"h4\" | \"lead\" | \"para\" | \"muted\" | \"small\" | \"caption\" | \"label\" | \"overline\" | \"link\" | \"code\" | \"kbd\" | \"strong\" | \"error\" | \"success\" | \"blockquote\"",
      "defaultValue": "\"para\"",
      "description": "Controls the specific HTML tag mapping configuration and applies matching typographic line styles."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom inline class names forwarded to adjust text alignments, responsive sizes, line limits, or color details via the cn() utility tool."
    }
  ]
};
