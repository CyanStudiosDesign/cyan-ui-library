import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Resizable
  className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
  leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Left Panel View</div>}
  rightPanel={<div className="h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Right Panel View</div>}
/>`;

const verticalExampleCode = `<Resizable
  direction="vertical"
  className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
  leftPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Top Panel View</div>}
  rightPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Bottom Panel View</div>}
/>`;

const nestedExampleCode = `<Resizable
  className="h-112.5 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
  leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted w-48">Sidebar Hub</div>}
  rightPanel={
    <Resizable
      direction="vertical"
      leftPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/20 text-xs font-mono text-fg-muted">Code Workspace</div>}
      rightPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/50 text-xs font-mono text-fg-muted">Terminal Output</div>}
    />
  }
/>`;

export const resizableDoc: ComponentDoc = {
  slug: "resizable",
  title: "Resizable",
  description:
    "A fluid, mouse-tracked grid partitioning splitter supporting horizontal and vertical percentage-based layout rendering, strict scaling boundaries, and deep structural nesting capabilities.",

  installation: {
    command: "cyan add resizable",
    manual: [
      "Copy the resizable component primitive file into your components/ui directory.",
      "Ensure you apply layout container constraints (e.g., h-screen, h-96) on parent containers to provide concrete dimensional frames.",
    ],
  },

  usage: {
    importCode: `import Resizable from "@/components/ui/resizable";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "horizontal-split",
      title: "Horizontal Splitting",
      description: "The default layout dividing space along the horizontal axis, providing column resizing indicators when hovering over the dividing boundary stroke.",
      previewKey: "resizable-horizontal",
      code: defaultExampleCode,
    },
    {
      id: "vertical-split",
      title: "Vertical Splitting",
      description: "Re-orients dimensions to split layers stacked along the vertical axis, swapping horizontal metrics out for standard row-resize cursor triggers.",
      previewKey: "resizable-vertical",
      code: verticalExampleCode,
    },
    {
      id: "nested-panes",
      title: "Multi-Pane Layout Nesting",
      description: "Demonstrates composable nesting. Enclosing a secondary vertical Resizable inside a horizontal panel generates a classic three-pane development dashboard layout.",
      previewKey: "resizable-nested",
      code: nestedExampleCode,
    },
  ],

  props: [
    {
      name: "leftPanel",
      type: "React.ReactNode",
      description: "The leading frame template block. Maps cleanly to the left slot in horizontal mode or the top slot when vertical alignments are configured.",
    },
    {
      name: "rightPanel",
      type: "React.ReactNode",
      description: "The trailing frame template block. Maps cleanly to the right slot in horizontal mode or the bottom slot when vertical alignments are configured.",
    },
    {
      name: "direction",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "Dictates the tracking axis coordinate vectors computed during pointer mouse move interactions.",
    },
    {
      name: "defaultLeftWidth",
      type: "number",
      defaultValue: "50",
      description: "The initial scale footprint percentage assigned to the leading panel container element when mounted.",
    },
    {
      name: "minLeftWidth",
      type: "number",
      defaultValue: "2",
      description: "The minimum width restriction percentage below which the divider bounds freeze tracking changes.",
    },
    {
      name: "maxLeftWidth",
      type: "number",
      defaultValue: "98",
      description: "The maximum width restriction percentage above which the divider bounds freeze tracking changes.",
    },
  ],
};