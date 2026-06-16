import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { SidebarProvider } from "@/components/ui/sidebar-provider";

export default function SidebarDemo() {
  return (
    <SidebarProvider>
      <div className="flex h-112.5 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
        {/* Left Sidebar Frame Container */}
        <div className="w-64 bg-surface border-r border-border p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-sm font-bold text-fg block px-2">Console Matrix</span>
            <div className="space-y-1">
              <button className="w-full flex items-center justify-between p-2 rounded-lg text-xs text-fg hover:bg-subtle font-medium">
                <span>Playground Hub</span>
                <span className="text-[10px] text-fg-subtle">⌘1</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Active Workspace Viewport */}
        <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
          Central console view tracking provider context indices.
        </div>
      </div>
    </SidebarProvider>
  );
}`;

export const sidebarProviderDoc: ComponentDoc = {
  slug: "sidebar-provider",
  title: "Sidebar Provider",
  description:
    "A global context manager that handles state for collapsible navigation sidebars, sub-menus, settings cards, and documentation panels without passing props manually down every level.",

  installation: {
    command: "cyan add sidebar-provider",
    manual: [
      "Copy the sidebar context provider file directly into your local components/ui directory.",
      "Wrap your main layout or dashboard container inside the SidebarProvider element to let child rows listen to the toggle hooks.",
    ],
  },

  usage: {
    importCode: `import { SidebarProvider, useSidebar } from "@/components/ui/sidebar-provider";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "provider-context",
      title: "Scoped Layout Arrangements",
      description: "Bundled layouts showing a full application dashboard wrapper configuration utilizing shared visibility contexts.",
      previewKey: "sidebar-provider-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "children",
      type: "React.ReactNode",
      description: "The interior layout blocks, sidebars, nav rows, or content viewports placed inside this provider layer.",
    },
    {
      name: "collapsed",
      type: "boolean",
      description: "A state flag broadcasting whether the outer menu should shrink into icons-only mode or expand to show full row labels.",
    },
    {
      name: "playgroundOpen",
      type: "boolean",
      description: "Tracks whether your console testing workspace row drawer is opened or closed.",
    },
    {
      name: "modelsOpen",
      type: "boolean",
      description: "Tracks the display visibility status of internal model configuration and sub-menu listing trees.",
    },
    {
      name: "docsOpen",
      type: "boolean",
      description: "Tracks whether the secondary documentation index link sidebar is slides open on the screen.",
    },
    {
      name: "settingsOpen",
      type: "boolean",
      description: "A boolean switch state variable governing your administrative configuration card overlays.",
    },
  ],
};