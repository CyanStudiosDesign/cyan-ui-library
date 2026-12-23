import type { ComponentMeta } from "@/registry/types";

export const treeViewMeta: ComponentMeta = {
  "slug": "tree-view",
  "title": "Tree View",
  "category": "layout",
  "description": "A structural navigation layout list used to map out deeply nested folder arrangements, documentation category indexing systems, or static directory listings.",
  "installation": {
    "command": "cyan add tree-view",
    "manual": [
      "Copy the tree-view file primitives folder directly into your local components/ui directory.",
      "Ensure you copy the companion global connector line component styles into your local main stylesheet config."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import TreeView, { TreeFolder, TreeItem } from \"@/components/ui/tree-view\";",
    "exampleCode": "import TreeView, { TreeFolder, TreeItem } from \"@/components/ui/tree-view\";\n\nexport default function TreeViewDemo() {\n  return (\n    <TreeView\n      label=\"my-app-2\"\n      defaultOpenIds={[\"my-app-2\", \"src\", \"components\", \"ui\"]}\n    >\n      <TreeFolder label=\"src\">\n        <TreeFolder label=\"components\">\n          <TreeFolder label=\"ui\">\n            <TreeFolder label=\"tree-view\">\n              <TreeItem label=\"TreeView.tsx\" />\n              <TreeItem label=\"README.md\" />\n            </TreeFolder>\n          </TreeFolder>\n        </TreeFolder>\n      </TreeFolder>\n      <TreeItem label=\"package.json\" />\n    </TreeView>\n  );\n}"
  },
  "examples": [
    {
      "id": "tree-view-arrangements",
      "title": "Directory Layout Configurations",
      "description": "Bundled layouts displaying nested file hierarchies alongside multi-tier pre-opened categories.",
      "demo": "TreeViewVariantsPreview",
      "code": "import TreeView, { TreeFolder, TreeItem } from \"@/components/ui/tree-view\";\n\nexport default function TreeViewVariantsGroup() {\n  return (\n    <div className=\"flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* Category 1: Minimal Tree Branch Configuration */}\n      <div className=\"space-y-1.5\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1\">Simple Module Layout</span>\n        <TreeView label=\"project-root\" defaultOpenIds={[\"project-root\"]}>\n          <TreeFolder label=\"public\">\n            <TreeItem label=\"favicon.ico\" />\n            <TreeItem label=\"logo.png\" />\n          </TreeFolder>\n          <TreeItem label=\"tailwind.config.js\" />\n        </TreeView>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "label",
      "type": "string",
      "description": "The primary display title text written beside the topmost parent root node folder."
    },
    {
      "name": "id",
      "type": "string",
      "description": "An optional custom string tracking token passed to anchor branch identities instead of falling back on auto-generated label matches."
    },
    {
      "name": "defaultOpenIds",
      "type": "string[]",
      "description": "An array of specified unique folder key string IDs that should remain expanded automatically when first loaded onto the page."
    },
    {
      "name": "TreeFolder.label",
      "type": "string",
      "description": "The name string rendered next to expandable subdirectory icon paths in the collection tree row."
    },
    {
      "name": "TreeItem.label",
      "type": "string",
      "description": "The text descriptor displayed for non-expandable leaf nodes, such as single files or individual endpoint sheets."
    }
  ]
};
