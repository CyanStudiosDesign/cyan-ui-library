import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<SidebarProvider>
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
</SidebarProvider>`;

export const sidebarProviderDoc: ComponentDoc = {
  slug: "sidebar-provider",
  title: "Sidebar Provider",
  description:
    "A global state tracking wrapper built around a centralized React Context slice to broadcast synchronization parameters and panel disclosures to dependent sidebar rows.",

  installation: {
    command: "cyan add sidebar-provider",
    manual: [
      "Copy the sidebar context provider token file into your components/providers or components/ui directory.",
      "Wrap your main layout wrapper nodes within the SidebarProvider layer to allow internal hook subscriptions.",
    ],
  },

  usage: {
    importCode: `import { SidebarProvider, useSidebar } from "@/components/ui/provider/SidebarProvider";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "provider-context",
      title: "Context Broadcast State",
      description: "Demonstrates standard layout scoping. Wraps layout columns to feed boolean parameters down the child rendering tree without prop-drilling.",
      previewKey: "sidebar-provider-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "children",
      type: "React.ReactNode",
      description: "The primary React node application components mapped to receive descending layout state streams.",
    },
    {
      name: "collapsed",
      type: "boolean",
      description: "Global indicator variable broadcasting whether structural sidebar shells should compress or widen container footprints.",
    },
    {
      name: "playgroundOpen",
      type: "boolean",
      description: "Contextual disclosure state tracker managing visibility criteria for sub-console playgrounds.",
    },
    {
      name: "modelsOpen",
      type: "boolean",
      description: "State node value tracking disclosure status parameters for internal fine-tuning sub-menus.",
    },
    {
      name: "docsOpen",
      type: "boolean",
      description: "Boolean parameter handling display status flags for training documentation link panels.",
    },
    {
      name: "settingsOpen",
      type: "boolean",
      description: "Independent toggle state flag governing profile and administrative configuration overlay cards.",
    },
  ],
};
