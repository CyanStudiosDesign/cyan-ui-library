import type { ComponentMeta } from "@/registry/types";

export const sidebarMeta: ComponentMeta = {
  "slug": "sidebar",
  "title": "Sidebar Navigation",
  "category": "navigation",
  "gridSpan": "2x2",
  "description": "A full presentational sidebar layout column built for application dashboards. It supports expandable sub-menu links and a global collapse toggle to switch smoothly into icon-only mode.",
  "installation": {
    "command": "cyan ui sidebar",
    "manual": [
      "Copy the presentation sidebar component file directly into your components/ui directory.",
      "Ensure your dashboard layout depends on a valid companion context provider to supply sidebar layout status metrics safely."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "providers": [
      "sidebar-provider"
    ]
  },
  "usage": {
    "importCode": "import { Sidebar } from \"@/components/ui/sidebar\";\nimport { SidebarProvider } from \"@/components/providers/sidebar\";",
    "exampleCode": "import { Sidebar } from \"@/components/ui/sidebar\";\nimport { SidebarProvider } from \"@/components/providers/sidebar\";\n\nexport default function SidebarDemo() {\n  return (\n    <div className=\"flex w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm\">\n      <SidebarProvider>\n        <Sidebar />\n        <div className=\"flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center\">\n          Toggle the header panel anchor or expand the collapsible navigation links to test interactive state interpolation.\n        </div>\n      </SidebarProvider>\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "interactive-shell",
      "title": "Collapsible Shell Interactivity",
      "description": "A complete navigation sidebar example setup showing expandable menu categories, animated sub-menus, and a header collapse trigger button.",
      "demo": "SidebarInteractivePreview",
      "code": "import { Sidebar } from \"@/components/ui/sidebar\";\nimport { SidebarProvider } from \"@/components/providers/sidebar\";\n\nexport default function SidebarDemo() {\n  return (\n    <div className=\"flex w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm\">\n      <SidebarProvider>\n        <Sidebar />\n        <div className=\"flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center\">\n          Toggle the header panel anchor or expand the collapsible navigation links to test interactive state interpolation.\n        </div>\n      </SidebarProvider>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "linkComponent",
      "type": "React.ElementType",
      "defaultValue": "\"a\"",
      "description": "Overrides native anchors with a router adapter that accepts href."
    },
    {
      "name": "collapsed",
      "type": "boolean",
      "description": "A shared visibility metric that shrinks the sidebar track down to a narrow icon channel or expands it to full size."
    },
    {
      "name": "playgroundOpen",
      "type": "boolean",
      "description": "Controls the open status and chevron icon rotation rules for the playground multi-link subdirectory tree."
    },
    {
      "name": "modelsOpen",
      "type": "boolean",
      "description": "Governs whether the nested platform models category (Genesis, Explorer, Quantum) links are visible."
    },
    {
      "name": "docsOpen",
      "type": "boolean",
      "description": "Governs whether the nested documentation category walkthrough items are slides open."
    },
    {
      "name": "settingsOpen",
      "type": "boolean",
      "description": "Governs whether the nested application configuration links (General, Billing) are slides open."
    }
  ]
};
