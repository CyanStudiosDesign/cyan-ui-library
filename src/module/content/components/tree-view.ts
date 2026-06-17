import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import TreeView, { TreeFolder, TreeItem } from "@/components/ui/tree-view";

export default function TreeViewDemo() {
  return (
    <TreeView
      label="my-app-2"
      defaultOpenIds={["my-app-2", "src", "components", "ui"]}
    >
      <TreeFolder label="src">
        <TreeFolder label="components">
          <TreeFolder label="ui">
            <TreeFolder label="tree-view">
              <TreeItem label="TreeView.tsx" />
              <TreeItem label="readme.md" />
            </TreeFolder>
          </TreeFolder>
        </TreeFolder>
      </TreeFolder>
      <TreeItem label="package.json" />
    </TreeView>
  );
}`;

export const treeViewDoc: ComponentDoc = {
  slug: "tree-view",
  title: "Tree View",
  description:
    "A structural navigation layout list used to map out deeply nested folder arrangements, documentation category indexing systems, or static directory listings.",

  installation: {
    command: "cyan add tree-view",
    manual: [
      "Copy the tree-view file primitives folder directly into your local components/ui directory.",
      "Ensure you copy the companion global connector line component styles into your local main stylesheet config.",
    ],
  },

  usage: {
    importCode: `import TreeView, { TreeFolder, TreeItem } from "@/components/ui/tree-view";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "tree-view-arrangements",
      title: "Directory Layout Configurations",
      description: "Bundled layouts displaying nested file hierarchies alongside multi-tier pre-opened categories.",
      previewKey: "tree-view-variants",
      code: `import TreeView, { TreeFolder, TreeItem } from "@/components/ui/tree-view";

export default function TreeViewVariantsGroup() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Minimal Tree Branch Configuration */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Simple Module Layout</span>
        <TreeView label="project-root" defaultOpenIds={["project-root"]}>
          <TreeFolder label="public">
            <TreeItem label="favicon.ico" />
            <TreeItem label="logo.png" />
          </TreeFolder>
          <TreeItem label="tailwind.config.js" />
        </TreeView>
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "label",
      type: "string",
      description: "The primary display title text written beside the topmost parent root node folder.",
    },
    {
      name: "id",
      type: "string",
      description: "An optional custom string tracking token passed to anchor branch identities instead of falling back on auto-generated label matches.",
    },
    {
      name: "defaultOpenIds",
      type: "string[]",
      description: "An array of specified unique folder key string IDs that should remain expanded automatically when first loaded onto the page.",
    },
    {
      name: "TreeFolder.label",
      type: "string",
      description: "The name string rendered next to expandable subdirectory icon paths in the collection tree row.",
    },
    {
      name: "TreeItem.label",
      type: "string",
      description: "The text descriptor displayed for non-expandable leaf nodes, such as single files or individual endpoint sheets.",
    },
  ],
};