import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<TreeView
  label="workspace-root"
  defaultOpenIds={["workspace-root", "src", "components"]}
  className="w-full max-w-sm p-4 bg-surface border border-border rounded-xl shadow-sm mx-auto"
>
  <TreeFolder label="src">
    <TreeFolder label="components">
      <TreeItem label="Button.tsx" />
      <TreeItem label="Dialog.tsx" />
    </TreeFolder>
    <TreeFolder label="hooks">
      <TreeItem label="useAuth.ts" />
    </TreeFolder>
  </TreeFolder>
  <TreeFolder label="public">
    <TreeItem label="logo.svg" />
  </TreeFolder>
  <TreeItem label="package.json" />
  <TreeItem label="tsconfig.json" />
</TreeView>`;

export const treeViewDoc: ComponentDoc = {
  slug: "tree-view",
  title: "Tree View",
  description:
    "A cascading JSX-composable workspace file directory tree that dynamically computes padding indentation offsets and links nested nodes via absolute graphic branch connectors.",

  installation: {
    command: "cyan add tree-view",
    manual: [
      "Copy the tree-view component file into your components/ui directory space.",
      "Ensure your design system accordion components are fully accessible to handle collapsible sub-folders natively under the hood.",
    ],
  },

  usage: {
    importCode: `import TreeView, { TreeFolder, TreeItem } from "@/components/ui/tree-view";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "TreeView",
  children: [
    {
      name: "TreeFolder",
      children: [
        { name: "TreeFolder" },
        { name: "TreeItem" },
      ],
    },
    { name: "TreeItem" },
  ],
},

  examples: [
    {
      id: "file-system-nesting",
      title: "Nested File Architecture",
      description: "Demonstrates deep declarative layout mapping. Implements a low-fidelity simulation of an application repository with continuous track lines indicating structural depths.",
      previewKey: "tree-view-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "TreeView.label",
      type: "string",
      description: "An optional root parent folder descriptor label wrapping the top level of the configuration node tree hierarchy.",
    },
    {
      name: "TreeView.defaultOpenIds",
      type: "string[]",
      defaultValue: "[]",
      description: "An array of text string slug identifiers used to force specific expandable folder lines to mount in an open state automatically.",
    },
    {
      name: "TreeFolder.label",
      type: "string",
      description: "The interactive sub-directory title copy displayed directly alongside folder indicators within disclosure tracks.",
    },
    {
      name: "TreeFolder.id",
      type: "string",
      description: "A unique identifier key string used to map state matches. Generates a clean URL-safe slug from the text label if left unassigned.",
    },
    {
      name: "TreeItem.label",
      type: "string",
      description: "The leaf node identifier text string used to symbolize standalone records or system document endpoints.",
    },
  ],
};