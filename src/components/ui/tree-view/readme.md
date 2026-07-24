# Tree View

A structural navigation layout list used to map out deeply nested folder arrangements, documentation category indexing systems, or static directory listings.

## Installation

```bash
cyan add tree-view
```

Manual setup:

- Copy the tree-view file primitives folder directly into your local components/ui directory.
- Ensure you copy the companion global connector line component styles into your local main stylesheet config.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { TreeView } from "@/components/ui/tree-view";
```

## Usage

```tsx
import TreeView, { TreeFolder, TreeItem } from "@/components/ui/tree-view";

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
              <TreeItem label="README.md" />
            </TreeFolder>
          </TreeFolder>
        </TreeFolder>
      </TreeFolder>
      <TreeItem label="package.json" />
    </TreeView>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | The primary display title text written beside the topmost parent root node folder. |
| `id` | `string` | — | An optional custom string tracking token passed to anchor branch identities instead of falling back on auto-generated label matches. |
| `defaultOpenIds` | `string[]` | — | An array of specified unique folder key string IDs that should remain expanded automatically when first loaded onto the page. |
| `TreeFolder.label` | `string` | — | The name string rendered next to expandable subdirectory icon paths in the collection tree row. |
| `TreeItem.label` | `string` | — | The text descriptor displayed for non-expandable leaf nodes, such as single files or individual endpoint sheets. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Components: `accordion`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `TreeView.tsx`, `index.ts`

## Examples

- **Directory Layout Configurations:** Bundled layouts displaying nested file hierarchies alongside multi-tier pre-opened categories.

Interactive examples: [Tree View documentation](/docs/component/tree-view).
