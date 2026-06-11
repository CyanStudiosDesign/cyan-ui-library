import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex justify-center p-12 bg-surface border border-border rounded-xl shadow-sm w-full max-w-sm mx-auto">
  <Tooltip tooltipText="Add to workspace library" position="top" duration={200}>
    <button className="px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
      Hover Over Me
    </button>
  </Tooltip>
</div>`;

const toolbarExampleCode = `<div className="flex items-center gap-4 p-4 bg-surface border border-border rounded-xl shadow-sm w-fit mx-auto">
  <Tooltip tooltipText="Bookmark Item" position="top">
    <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
      </svg>
    </button>
  </Tooltip>

  <Tooltip tooltipText="Share Resource" position="bottom">
    <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
      </svg>
    </button>
  </Tooltip>
</div>`;

export const tooltipDoc: ComponentDoc = {
  slug: "tooltip",
  title: "Tooltip",
  description:
    "A contextual popover micro-bubble triggered via anchor pointer boundaries, featuring isolated layout coordinate vectors across four directions.",

  installation: {
    command: "cyan add tooltip",
    manual: [
      "Copy the tooltip component primitive file into your components/ui directory.",
      "Verify that your global CSS configurations declare target z-indices for popover layers seamlessly.",
    ],
  },

  usage: {
    importCode: `import Tooltip from "@/components/ui/tooltip";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "directional-hint",
      title: "Anchored Positioning Hint",
      description: "Demonstrates standard alignment top-clamping behavior. Utilizes structural matrix translations to float labels above the trigger component bounds.",
      previewKey: "tooltip-basic",
      code: defaultExampleCode,
    },
    {
      id: "toolbar-matrix",
      title: "Toolbar Alignment Cluster",
      description: "Groups multiple instances side by side showing alternative top and bottom directional layout assignments in real time.",
      previewKey: "tooltip-toolbar",
      code: toolbarExampleCode,
    },
  ],

  props: [
    {
      name: "tooltipText",
      type: "string",
      description: "The micro-copy instruction string populated inside the visible animated floating info bubble.",
    },
    {
      name: "position",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"top"',
      description: "Determines which cardinal edge plane axis the tooltip anchor matches when tracking container bounds.",
    },
    {
      name: "duration",
      type: "75 | 100 | 150 | 200 | 300 | 500",
      defaultValue: "200",
      description: "Controls the precise CSS transition animation duration metric applied to visibility and scale state modifications.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Custom layout or color override utility strings appended directly onto the popover bubble element layer via the cn() helper.",
    },
  ],
};