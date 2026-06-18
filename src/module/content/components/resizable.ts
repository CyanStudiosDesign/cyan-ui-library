import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import Resizable from "@/components/ui/resizable";

export default function ResizableDemo() {
  return (
    <Resizable
      className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
      leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Left Panel View</div>}
      rightPanel={<div className="h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Right Panel View</div>}
    />
  );
}`;

const verticalExampleCode = `import Resizable from "@/components/ui/resizable";

export default function VerticalResizableDemo() {
  return (
    <Resizable
      direction="vertical"
      className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
      leftPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Top Panel View</div>}
      rightPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Bottom Panel View</div>}
    />
  );
}`;

const nestedExampleCode = `import Resizable from "@/components/ui/resizable";

export default function NestedResizableDemo() {
  return (
    <Resizable
      className="h-112.5 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
      leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted w-48">Sidebar Hub</div>}
      rightPanel={
        <Resizable
          direction="vertical"
          leftPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/20 text-xs font-mono text-fg-muted">Code Workspace</div>}
          rightPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/50 text-xs font-mono text-fg-muted">Terminal Output</div>}
        />
      }
    />
  );
}`;

export const resizableDoc: ComponentDoc = {
  slug: "resizable",
  title: "Resizable Layout",
  description:
    "A layout splitter component that divides space into adjustable side-by-side or stacked panels. Users can click and drag a central divider line to resize the panels dynamically.",

  installation: {
    command: "cyan add resizable",
    manual: [
      "Copy the resizable component file directly into your local components/ui directory.",
      "Ensure you apply clear height container constraints (such as h-screen or h-96) on the outer parent wrapper to provide an explicit dimensional frame.",
    ],
  },

  usage: {
    importCode: `import Resizable from "@/components/ui/resizable";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "resizable-split-arrangements",
      title: "Resizing Axis Arrangements",
      description: "Bundled layouts showing horizontal left-to-right division bars alongside stacked top-to-bottom configurations.",
      previewKey: "resizable-variants",
      code: `import Resizable from "@/components/ui/resizable";

export default function ResizableVariantsGroup() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
      {/* 1. Horizontal Split Layout */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Column Resizing (Horizontal)</span>
        <Resizable
          className="h-64 border border-border rounded-xl overflow-hidden bg-canvas"
          leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Left</div>}
          rightPanel={<div className="h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Right</div>}
        />
      </div>

      {/* 2. Vertical Split Layout */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Row Resizing (Vertical)</span>
        <Resizable
          direction="vertical"
          className="h-64 border border-border rounded-xl overflow-hidden bg-canvas"
          leftPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Top</div>}
          rightPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Bottom</div>}
        />
      </div>
    </div>
  );
}`,
    },
    {
      id: "nested-panes",
      title: "Multi-Pane Panel Nesting",
      description: "Demonstrates complex panel nesting layout configurations. Placing a secondary vertical Resizable block inside a primary horizontal slot builds a three-pane IDE workspace layout.",
      previewKey: "resizable-nested",
      code: nestedExampleCode,
    },
  ],

  props: [
    {
      name: "leftPanel",
      type: "React.ReactNode",
      description: "The first panel component template content. This renders on the left side in horizontal mode or at the top slot in vertical mode.",
    },
    {
      name: "rightPanel",
      type: "React.ReactNode",
      description: "The second panel component template content. This renders on the right side in horizontal mode or at the bottom slot in vertical mode.",
    },
    {
      name: "direction",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "Controls the split layout orientation vector, altering the mouse drag tracking coordinates to handle rows or columns.",
    },
    {
      name: "defaultLeftWidth",
      type: "number",
      defaultValue: "50",
      description: "The initial sizing percentage allocated to the first panel upon mounting.",
    },
    {
      name: "minLeftWidth",
      type: "number",
      defaultValue: "2",
      description: "The lowest threshold percentage the first panel can compress down to before the divider locks up.",
    },
    {
      name: "maxLeftWidth",
      type: "number",
      defaultValue: "98",
      description: "The maximum threshold percentage the first panel can stretch up to before the divider locks up.",
    },
  ],
};