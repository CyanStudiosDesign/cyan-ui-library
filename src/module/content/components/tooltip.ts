import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import * as React from "react";
import Tooltip from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <div className="flex justify-center p-12 bg-surface border border-border rounded-xl shadow-sm w-full max-w-sm mx-auto">
      <Tooltip tooltipText="Add to workspace library" position="top" duration={200}>
        <button className="px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
          Hover Over Me
        </button>
      </Tooltip>
    </div>
  );
}`;

export const tooltipDoc: ComponentDoc = {
  slug: "tooltip",
  title: "Tooltip",
  description:
    "A small context information bubble that floats into view when a user hovers over an element, providing a helpful description or shortcut tip.",

  installation: {
    command: "cyan add tooltip",
    manual: [
      "Copy the tooltip component file directly into your local components/ui directory.",
      "Verify that your global CSS configurations declare target z-indices for popover layers seamlessly.",
    ],
  },

  usage: {
    importCode: `import Tooltip from "@/components/ui/tooltip";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "tooltip-arrangements",
      title: "Placement Direction Layouts",
      description: "Bundled layouts displaying tooltips anchored above, below, or to the sides of active button triggers.",
      previewKey: "tooltip-variants",
      code: `import Tooltip from "@/components/ui/tooltip";
import { Heart, Share } from "lucide-react";

export default function TooltipVariantsGroup() {
  return (
    <div className="flex items-center gap-4 p-4 bg-surface border border-border rounded-xl shadow-sm w-fit mx-auto">
      {/* Category 1: Tooltip Popover Oriented Above */}
      <Tooltip tooltipText="Bookmark Item" position="top">
        <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </Tooltip>

      {/* Category 2: Tooltip Popover Oriented Below */}
      <Tooltip tooltipText="Share Resource" position="bottom">
        <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
          <Share className="w-4 h-4" />
        </button>
      </Tooltip>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "tooltipText",
      type: "string",
      description: "The description text message or short tip displayed inside the floating info bubble.",
    },
    {
      name: "position",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"top"',
      description: "Controls which cardinal side of the trigger element the popup bubble emerges from.",
    },
    {
      name: "duration",
      type: "75 | 100 | 150 | 200 | 300 | 500",
      defaultValue: "200",
      description: "The fade transition animation timing framework (measured in milliseconds) applied when toggling visibility.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Custom style classes appended directly onto the popover bubble container layer via your cn() merge utility tool.",
    },
  ],
};