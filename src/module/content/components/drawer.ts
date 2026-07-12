import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function DrawerDemo() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger>
        <button className="rounded-radius px-4 py-2.5 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible">
          View Application Metrics
        </button>
      </DrawerTrigger>

      <DrawerContent>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-fg">Workspace Profile Data</h3>
            <p className="text-xs text-fg-muted mt-1">Review active environmental endpoints and deployment clusters synced across your regional servers.</p>
          </div>
          
          <div className="p-4 rounded-radius bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted">
            <div className="flex justify-between"><span>Active Node:</span><span className="text-success-strong">edge-worker-asia</span></div>
            <div className="flex justify-between"><span>SSL Matrix:</span><span className="text-fg font-medium">TLSv1.3 Certified</span></div>
            <div className="flex justify-between"><span>Next Sync:</span><span>July 3, 2026</span></div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}`;

export const drawerDoc: ComponentDoc = {
  slug: "drawer",
  title: "Drawer",
  description:
    "An overlay slide-out panel that can emerge from any edge of the viewport. Supports natural touch swiping and mouse dragging gestures so users can effortlessly drag them to dismiss.",

  installation: {
    command: "cyan add drawer",
    manual: [
      "Copy the drawer, context, trigger, and content layout files directly into your components/ui directory.",
      "Verify that your global CSS includes the semantic z-index, radius, color, and shadow tokens used by the drawer.",
    ],
  },

  usage: {
    importCode: `import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Drawer",
    children: [
      { name: "DrawerTrigger" },
      { name: "DrawerContent" },
    ],
  },

  examples: [
    {
      id: "drawer-default",
      title: "Default Bottom Drawer Metrics View",
      description: "Standard layout showing structural system profile logs sliding cleanly from the bottom sheet track.",
      previewKey: "drawer-default",
      code: `import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer";

export default function DrawerDefaultDemo() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Drawer>
        <DrawerTrigger>
          <button className="rounded-radius px-4 py-2.5 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible">
            View Application Metrics
          </button>
        </DrawerTrigger>

        <DrawerContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-fg">Workspace Profile Data</h3>
              <p className="text-xs text-fg-muted mt-1">Review active environmental endpoints and deployment clusters synced across your regional servers.</p>
            </div>
            
            <div className="p-4 rounded-radius bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted">
              <div className="flex justify-between"><span>Active Node:</span><span className="text-success-strong">edge-worker-asia</span></div>
              <div className="flex justify-between"><span>SSL Matrix:</span><span className="text-fg font-medium">TLSv1.3 Certified</span></div>
              <div className="flex justify-between"><span>Next Sync:</span><span>July 3, 2026</span></div>
            </div>

            <div className="pt-2">
              <button className="w-full py-2.5 bg-inverse text-fg-inverse text-xs font-semibold rounded-radius hover:opacity-90 transition-opacity focus-ring-visible">
                Acknowledge & Dismiss
              </button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}`,
    },
    {
      id: "drawer-sides",
      title: "Positional Entry Side Options",
      description: "Demonstrates multiple distinct orientation modes across the screen view boundary, including bottom sheets, left shelves, and right sidebars.",
      previewKey: "drawer-sides",
      code: `import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer";

export default function DrawerSidesDemo() {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center w-full max-w-2xl mx-auto">
      {/* 1. Top Panel Overlay Layout */}
      <Drawer side="top">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible">
            Open Top Drawer
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Top Drawer</h3>
          <p className="text-sm text-fg-muted">Drops down gracefully from the top boundary track. Excellent for temporary global metrics grids.</p>
        </DrawerContent>
      </Drawer>

      {/* 2. Mobile-First Bottom Sheet Layout */}
      <Drawer side="bottom">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-primary text-fg-inverse rounded-radius text-sm font-medium hover:bg-primary-hover transition-colors focus-ring-visible">
            Open Bottom Sheet
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Bottom Drawer</h3>
          <p className="text-sm text-fg-muted">Ideal for mobile dashboards and short settings panels. Swipe down on the handle bar to close.</p>
        </DrawerContent>
      </Drawer>

      {/* 3. Right-Side Overlay Sidebar Panel */}
      <Drawer side="right">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible">
            Open Right Drawer
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Right Sidebar</h3>
          <p className="text-sm text-fg-muted">Commonly utilized for desktop navigation overlays, filter menus, and file inspections.</p>
        </DrawerContent>
      </Drawer>

      {/* 4. Left-Side Navigation Panel */}
      <Drawer side="left">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible">
            Open Left Drawer
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Left Sidebar Menu</h3>
          <p className="text-sm text-fg-muted">Perfect configuration rule for supplementary collapsible navigation links or documentation indices.</p>
        </DrawerContent>
      </Drawer>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "side",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"bottom"',
      description:
        "Controls which side of the screen viewport boundary the sliding panel emerges from (top drops, bottom sheets, left shelves, or right sidebars).",
    },
    {
      name: "Drawer.children",
      type: "React.ReactNode",
      description:
        "Accepts your group of drawer trigger and layout content components, injecting the core interaction provider layer.",
    },
    {
      name: "DrawerTrigger.children",
      type: "React.ReactNode",
      description:
        "The clickable button or active wrapper element mapped to open the panel overlay layer.",
    },
    {
      name: "DrawerContent.children",
      type: "React.ReactNode",
      description:
        "The custom inner items, forms, descriptions, or layouts to render inside the slide-locked presentation frame.",
    },
  ],
};
