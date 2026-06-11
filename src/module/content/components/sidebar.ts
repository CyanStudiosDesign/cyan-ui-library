import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex min-h-125 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
  <SidebarProvider>
    <Sidebar />
    <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
      Toggle the header panel anchor or expand the collapsable navigation links to test interactive state interpolation.
    </div>
  </SidebarProvider>
</div>`;

export const sidebarDoc: ComponentDoc = {
  slug: "sidebar",
  title: "Sidebar Navigation",
  description:
    "A presentational dashboard navigation shell supporting multi-tier responsive collapsible link trees, fluid width transition phases, and internal state integration hooks.",

  installation: {
    command: "cyan add sidebar",
    manual: [
      "Copy the presentation sidebar component into your components/ui directory space.",
      "Verify that your layout depends on a valid companion context provider to supply layout status metrics safely.",
    ],
  },

  usage: {
    importCode: `import Sidebar from "@/components/ui/sidebar";\nimport { SidebarProvider } from "@/components/ui/provider/SidebarProvider";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "interactive-panel",
      title: "Collapsible Navigation Shell",
      description: "An operational sidebar column featuring dynamic micro-responsive break widths (`w-16` versus `w-80`) and animated sub-folder tree blocks.",
      previewKey: "sidebar-interactive",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "collapsed",
      type: "boolean",
      description: "State metric that toggles the layout wrapper footprint between expanded dashboard view grids and minimized icon channels.",
    },
    {
      name: "playgroundOpen",
      type: "boolean",
      description: "Controls the expansion and chevron rotation parameters of the developer console playground subdirectory node list.",
    },
    {
      name: "modelsOpen",
      type: "boolean",
      description: "Governs the disclosure visibility of internal fine-tuning sub-menus (Genesis, Explorer, Quantum).",
    },
    {
      name: "docsOpen",
      type: "boolean",
      description: "Manages disclosure visibility criteria for educational core walkthrough items.",
    },
    {
      name: "settingsOpen",
      type: "boolean",
      description: "Toggles internal presentation layers for administrative configuration blocks (General, Billing).",
    },
  ],
};