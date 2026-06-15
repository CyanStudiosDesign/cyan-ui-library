import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<ContextMenu>
  <div className="flex w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted">
    Right-click inside this canvas to trigger workspace file metrics.
  </div>

  <ContextMenuContent>
    <ContextMenuItem>View Project Details</ContextMenuItem>
    <ContextMenuItem>Duplicate Configuration</ContextMenuItem>
    <ContextMenuItem separator />
    <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>
    <ContextMenuItem separator />
    <ContextMenuItem className="text-danger hover:bg-danger-subtle">Archive Workspace</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`;

const tableRowExampleCode = `<div className="border border-border rounded-xl overflow-hidden bg-surface shadow-sm">
  <div className="p-4 border-b border-border bg-subtle/40 text-xs font-semibold text-fg">Active Deployments</div>
  <div className="divide-y divide-border">
    {/* Right-click Target Row Instance */}
    <ContextMenu>
      <div className="w-full flex items-center justify-between p-3.5 text-xs text-fg hover:bg-subtle/50 transition-colors cursor-context-menu">
        <span className="font-medium">production-edge-worker</span>
        <span className="px-2 py-0.5 rounded-full bg-success-subtle text-success-strong font-mono scale-90">Live</span>
      </div>

      <ContextMenuContent>
        <ContextMenuItem>View Real-time Logs</ContextMenuItem>
        <ContextMenuItem>Inspect Edge Variables</ContextMenuItem>
        <ContextMenuItem separator />
        <ContextMenuItem>Restart Worker Thread</ContextMenuItem>
        <ContextMenuItem disabled>Rollback Deployment</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  </div>
</div>`;

export const contextMenuDoc: ComponentDoc = {
  slug: "context-menu",
  title: "Context Menu",
  description:
    "A lightweight, mouse-tracked dropdown palette system that intercepts native browser menu layers to float contextual macro action menus at precise pointer click coordinates.",

  installation: {
    command: "cyan add context-menu",
    manual: [
      "Copy the context menu primitive files into your components/ui directory.",
      "Ensure you have mapped your background and text state tokens cleanly inside your global tailwind layers setup.",
    ],
  },

  usage: {
    importCode: `import { 
  ContextMenu, 
  ContextMenuContent, 
  ContextMenuItem 
} from "@/components/ui/context-menu";`,
    exampleCode: defaultExampleCode,
  },
  
  composition: {
  name: "ContextMenu",
  children: [
    {
      name: "ContextMenuContent",
      children: [
        { name: "ContextMenuItem" },
        { name: "ContextMenuItem" },
        { name: "ContextMenuItem" },
      ],
    },
  ],
},
  examples: [
    {
      id: "file-operations",
      title: "Standard Actions Layout",
      description: "A foundational right-click intercept configuration displaying standard trigger boundaries alongside active, disabled, and structural separator rows.",
      previewKey: "context-menu-basic",
      code: defaultExampleCode,
    },
    {
      id: "table-row-integration",
      title: "Interactive List Row Target",
      description: "Demonstrates advanced row integration. Wrapping individual feed rows inside a ContextMenu block enables unique right-click control zones over clean inline dataset streams.",
      previewKey: "context-menu-table",
      code: tableRowExampleCode,
    },
  ],

  props: [
    {
      name: "ContextMenu.children",
      type: "React.ReactNode",
      description: "Accepts compound child primitives, containing both the visible tracking trigger box skin and the nested ContextMenuContent overlay layer.",
    },
    {
      name: "ContextMenuContent.children",
      type: "React.ReactNode",
      description: "The collection array of ContextMenuItem elements or dividers populated within the absolute positioned floating layer container.",
    },
    {
      name: "ContextMenuItem.separator",
      type: "boolean",
      defaultValue: "false",
      description: "When true, changes the element definition visually into a neutral horizontal bounding stroke to cleanly segment operation blocks.",
    },
    {
      name: "ContextMenuItem.disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables button interactions, introduces a dim cursor state, and blocks incoming left-click propagation event stacks.",
    },
  ],
};