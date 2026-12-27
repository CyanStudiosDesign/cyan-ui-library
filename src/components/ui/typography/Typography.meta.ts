import type { ComponentMeta } from "@/registry/types";

export const typographyMeta: ComponentMeta = {
  "slug": "typography",
  "title": "Typography",
  "category": "display",
  "description": "A clean design system text wrapper that matches variant keys to semantic HTML tags and corresponding typography tokens.",
  "installation": {
    "command": "cyan ui typography",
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
    "exampleCode": "import { Text } from \"@/components/ui/typography\";\n\nexport default function TypographyDemo() {\n  return (\n    <div className=\"space-y-4 max-w-md mx-auto\">\n      <Text variant=\"h2\">Design System Title</Text>\n      <Text variant=\"kbd\">⌘ K</Text>\n      <Text variant=\"success\">Everything looks good.</Text>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "titleVariant",
        "label": "Title Type",
        "defaultValue": "h2",
        "options": [
          ["h1", "Heading 1 (h1)"],
          ["h2", "Heading 2 (h2)"],
          ["h3", "Heading 3 (h3)"],
          ["h4", "Heading 4 (h4)"]
        ]
      }
    ],
    "code": (values, importCode) => {
      const v = values.titleVariant || "h2";
      return `${importCode}\n\n<div className="space-y-4">\n  <Text variant="${v}">Design System Title</Text>\n  <Text variant="para">Clean typographic scales for headings, body text, and UI feedback.</Text>\n  <Text variant="kbd">⌘ K</Text>\n  <Text variant="success">Everything looks good.</Text>\n</div>`;
    }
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
