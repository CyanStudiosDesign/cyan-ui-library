"use client";

import TreeView, {
  TreeFolder,
  TreeItem,
} from "@/components/ui/tree-view/TreeView";

export function TreeViewDefaultPreview() {
  return (
    <div className="w-full max-w-sm">
      <TreeView
        label="workspace-root"
        defaultOpenIds={["workspace-root", "src", "components"]}
        className="p-4 bg-surface border border-border rounded-xl shadow-sm"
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
      </TreeView>
    </div>
  );
}

export function TreeViewProjectPreview() {
  return (
    <div className="w-full max-w-sm">
      <TreeView
        label="project"
        defaultOpenIds={["project", "app", "pages"]}
        className="p-4 bg-surface border border-border rounded-xl shadow-sm"
      >
        <TreeFolder label="app">
          <TreeFolder label="pages">
            <TreeItem label="Home.tsx" />
            <TreeItem label="About.tsx" />
            <TreeItem label="Contact.tsx" />
          </TreeFolder>

          <TreeFolder label="layouts">
            <TreeItem label="MainLayout.tsx" />
          </TreeFolder>
        </TreeFolder>

        <TreeFolder label="assets">
          <TreeItem label="hero.png" />
          <TreeItem label="favicon.ico" />
        </TreeFolder>

        <TreeItem label="README.md" />
      </TreeView>
    </div>
  );
}

export function TreeViewDocumentationPreview() {
  return (
    <div className="w-full max-w-sm">
      <TreeView
        label="docs"
        defaultOpenIds={["docs", "guides"]}
        className="p-4 bg-surface border border-border rounded-xl shadow-sm"
      >
        <TreeFolder label="guides">
          <TreeItem label="getting-started.mdx" />
          <TreeItem label="installation.mdx" />
        </TreeFolder>

        <TreeFolder label="components">
          <TreeItem label="button.mdx" />
          <TreeItem label="dialog.mdx" />
          <TreeItem label="tooltip.mdx" />
        </TreeFolder>

        <TreeItem label="changelog.mdx" />
      </TreeView>
    </div>
  );
}
