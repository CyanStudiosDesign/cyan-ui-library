import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl max-w-sm shadow-sm">
  <div className="space-y-1">
    <h4 className="text-sm font-medium text-fg">Cyan Core Pipeline</h4>
    <p className="text-xs text-fg-muted">An open-source interface rendering kit designed for developers.</p>
  </div>
  
  {/* Horizontal Separator Line */}
  <Separator variant="horizontal" />
  
  <div className="flex h-5 items-center gap-4 text-xs font-mono text-fg-subtle">
    <span>Docs</span>
    <Separator variant="vertical" />
    <span>Source Logs</span>
    <Separator variant="vertical" />
    <span>Sandbox</span>
  </div>
</div>`;

export const separatorDoc: ComponentDoc = {
  slug: "separator",
  title: "Separator",
  description:
    "A minimal, theme-aware layout divider component that visually segregates content groups along a horizontal or vertical axis using sharp sub-pixel borders.",

  installation: {
    command: "cyan add separator",
    manual: [
      "Copy the separator component file into your components/ui directory.",
      "Verify that your global theme variables expose the default bg-border color utility token.",
    ],
  },

  usage: {
    importCode: `import { Separator } from "@/components/ui/separator";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "layout-dividers",
      title: "Horizontal & Vertical Formats",
      description: "Demonstrates both directional orientations—utilizing a horizontal line to segment a block container, and vertical dividers to cleanly decouple inline navigation text anchors.",
      previewKey: "separator-variants",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "Switches the component style properties to apply a full-width 1px hairline horizontal divider, or a full-height 1px vertical layout column divider.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS class strings passed to adjust color intensities, margins, heights, or layout spaces via the cn() utility.",
    },
  ],
};