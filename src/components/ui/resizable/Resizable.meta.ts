import type { ComponentMeta } from "@/registry/types";

export const resizableMeta: ComponentMeta = {
  "slug": "resizable",
  "title": "Resizable Layout",
  "category": "layout",
  "description": "A layout splitter component that divides space into adjustable side-by-side or stacked panels. Users can click and drag a central divider line to resize the panels dynamically.",
  "installation": {
    "command": "cyan add resizable",
    "manual": [
      "Copy the resizable component file directly into your local components/ui directory.",
      "Ensure you apply clear height container constraints (such as h-screen or h-96) on the outer parent wrapper to provide an explicit dimensional frame."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Resizable } from \"@/components/ui/resizable\";",
    "exampleCode": "import { Resizable } from \"@/components/ui/resizable\";\n\nexport default function ResizableDemo() {\n  return (\n    <Resizable\n      className=\"h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas\"\n      leftPanel={<div className=\"h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted\">Left Panel View</div>}\n      rightPanel={<div className=\"h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted\">Right Panel View</div>}\n    />\n  );\n}"
  },
  "examples": [
    {
      "id": "resizable-split-arrangements",
      "title": "Resizing Axis Arrangements",
      "description": "Bundled layouts showing horizontal left-to-right division bars alongside stacked top-to-bottom configurations.",
      "demo": "ResizableVariantsPreview",
      "code": "import { Resizable } from \"@/components/ui/resizable\";\n\nexport default function ResizableVariantsGroup() {\n  return (\n    <div className=\"grid grid-cols-1 md:grid-cols-2 gap-8 w-full\">\n      {/* 1. Horizontal Split Layout */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Column Resizing (Horizontal)</span>\n        <Resizable\n          className=\"h-64 border border-border rounded-xl overflow-hidden bg-canvas\"\n          leftPanel={<div className=\"h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted\">Left</div>}\n          rightPanel={<div className=\"h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted\">Right</div>}\n        />\n      </div>\n\n      {/* 2. Vertical Split Layout */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Row Resizing (Vertical)</span>\n        <Resizable\n          direction=\"vertical\"\n          className=\"h-64 border border-border rounded-xl overflow-hidden bg-canvas\"\n          leftPanel={<div className=\"w-full h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted\">Top</div>}\n          rightPanel={<div className=\"w-full h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted\">Bottom</div>}\n        />\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "nested-panes",
      "title": "Multi-Pane Panel Nesting",
      "description": "Demonstrates complex panel nesting layout configurations. Placing a secondary vertical Resizable block inside a primary horizontal slot builds a three-pane IDE workspace layout.",
      "demo": "ResizableNestedPreview",
      "code": "import { Resizable } from \"@/components/ui/resizable\";\n\nexport default function NestedResizableDemo() {\n  return (\n    <Resizable\n      className=\"h-112.5 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas\"\n      leftPanel={<div className=\"h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted w-48\">Sidebar Hub</div>}\n      rightPanel={\n        <Resizable\n          direction=\"vertical\"\n          leftPanel={<div className=\"w-full h-full p-4 flex items-center justify-center bg-subtle/20 text-xs font-mono text-fg-muted\">Code Workspace</div>}\n          rightPanel={<div className=\"w-full h-full p-4 flex items-center justify-center bg-subtle/50 text-xs font-mono text-fg-muted\">Terminal Output</div>}\n        />\n      }\n    />\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "leftPanel",
      "type": "React.ReactNode",
      "description": "The first panel component template content. This renders on the left side in horizontal mode or at the top slot in vertical mode."
    },
    {
      "name": "rightPanel",
      "type": "React.ReactNode",
      "description": "The second panel component template content. This renders on the right side in horizontal mode or at the bottom slot in vertical mode."
    },
    {
      "name": "direction",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "\"horizontal\"",
      "description": "Controls the split layout orientation vector, altering the mouse drag tracking coordinates to handle rows or columns."
    },
    {
      "name": "defaultLeftWidth",
      "type": "number",
      "defaultValue": "50",
      "description": "The initial sizing percentage allocated to the first panel upon mounting."
    },
    {
      "name": "minLeftWidth",
      "type": "number",
      "defaultValue": "2",
      "description": "The lowest threshold percentage the first panel can compress down to before the divider locks up."
    },
    {
      "name": "maxLeftWidth",
      "type": "number",
      "defaultValue": "98",
      "description": "The maximum threshold percentage the first panel can stretch up to before the divider locks up."
    }
  ]
};
