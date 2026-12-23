import type { ComponentMeta } from "@/registry/types";

export const separatorMeta: ComponentMeta = {
  "slug": "separator",
  "title": "Separator",
  "category": "layout",
  "description": "A minimalist layout divider line used to split content blocks in rows or separate inline links side-by-side inside headers or menus.",
  "installation": {
    "command": "cyan add separator",
    "manual": [
      "Copy the separator component file directly into your local components/ui directory.",
      "Verify that your global theme variables expose the default bg-border color utility token."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Separator } from \"@/components/ui/separator\";",
    "exampleCode": "import { Separator } from \"@/components/ui/separator\";\n\nexport default function SeparatorDemo() {\n  return (\n    <div className=\"flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl max-w-sm shadow-sm mx-auto\">\n      <div className=\"space-y-1\">\n        <h4 className=\"text-sm font-medium text-fg\">Cyan Core Pipeline</h4>\n        <p className=\"text-xs text-fg-muted\">An open-source interface rendering kit designed for developers.</p>\n      </div>\n      \n      {/* Horizontal Separator Line */}\n      <Separator variant=\"horizontal\" />\n      \n      <div className=\"flex h-5 items-center gap-4 text-xs font-mono text-fg-subtle\">\n        <span>Docs</span>\n        <Separator variant=\"vertical\" />\n        <span>Source Logs</span>\n        <Separator variant=\"vertical\" />\n        <span>Sandbox</span>\n      </div>\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "layout-dividers",
      "title": "Display Alignment Orientations",
      "description": "Bundled layouts displaying full-width horizontal division lines alongside small vertical divider pillars designed for navigation chains.",
      "demo": "SeparatorDefaultPreview",
      "code": "import { Separator } from \"@/components/ui/separator\";\n\nexport default function SeparatorVariantsGroup() {\n  return (\n    <div className=\"flex flex-col gap-6 w-full max-w-sm mx-auto\">\n      {/* Category 1: Horizontal Content Splitter */}\n      <div className=\"flex flex-col gap-2 p-4 bg-surface border border-border rounded-xl\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Horizontal Row Divider</span>\n        <div className=\"text-sm py-1\">Top Row Section</div>\n        <Separator variant=\"horizontal\" />\n        <div className=\"text-sm py-1\">Bottom Row Section</div>\n      </div>\n\n      {/* Category 2: Vertical Navigation Item Splitter */}\n      <div className=\"flex flex-col gap-2 p-4 bg-surface border border-border rounded-xl\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Vertical Inline Link Dividers</span>\n        <div className=\"flex h-5 items-center gap-4 text-sm text-fg-muted\">\n          <span>Feed</span>\n          <Separator variant=\"vertical\" />\n          <span>Messages</span>\n          <Separator variant=\"vertical\" />\n          <span>Settings</span>\n        </div>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "variant",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "\"horizontal\"",
      "description": "Controls whether the divider draws a flat 1px horizontal line spanning the container width, or a straight vertical thin column pillar matching the container height."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style definitions passed directly onto the underlying div tag wrapper layer using your cn() utility merge tool."
    }
  ]
};
