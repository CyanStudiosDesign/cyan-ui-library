import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Drawer>
  <DrawerTrigger>
    <button className="rounded-lg px-4 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-hover transition-colors shadow-sm">
      View Application Metrics
    </button>
  </DrawerTrigger>

  <DrawerContent>
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-fg">Workspace Profile Data</h3>
        <p className="text-xs text-fg-muted mt-1">Review active environmental endpoints and deployment clusters synced across your regional servers.</p>
      </div>
      
      <div className="p-4 rounded-xl bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted">
        <div className="flex justify-between"><span>Active Node:</span><span className="text-success-strong">edge-worker-asia</span></div>
        <div className="flex justify-between"><span>SSL Matrix:</span><span className="text-fg font-medium">TLSv1.3 Certified</span></div>
        <div className="flex justify-between"><span>Next Sync:</span><span>July 3, 2026</span></div>
      </div>

      <div className="pt-2">
        <button className="w-full py-2.5 bg-inverse text-fg-inverse text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity">
          Acknowledge & Dismiss
        </button>
      </div>
    </div>
  </DrawerContent>
</Drawer>`;

export const drawerDoc: ComponentDoc = {
  slug: "drawer",
  title: "Drawer",
  description:
    "A mobile-first, tactile bottom sheet panel with native mouse and touch gesture interpolation loops, featuring custom threshold tracking for effortless drag-to-dismiss operations.",

  installation: {
    command: "cyan add drawer",
    manual: [
      "Copy the drawer, context, trigger, and content primitives into your components/ui directory.",
      "Verify that your tailwind configuration contains the z-modal layers utility alongside your dynamic theme variables.",
    ],
  },

  usage: {
    importCode: `import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "Drawer",
  children: [
    { name: "DrawerTrigger" },
    { name: "DrawerContent" },
  ],
},

  examples: [
    {
      id: "gesture-bottom-sheet",
      title: "Interactive Bottom Sheet",
      description: "A comprehensive production mobile-first layout. Users can swipe down on the overhead grab handle or click the backdrop blur overlay to collapse the layout view.",
      previewKey: "drawer-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "Drawer.children",
      type: "React.ReactNode",
      description: "Accepts compound structural child instances and initiates the localized state provider context pipeline wrapper.",
    },
    {
      name: "DrawerTrigger.children",
      type: "React.ReactNode",
      description: "The clickable interactive core element mapped to trigger the underlying state change opening handler.",
    },
    {
      name: "DrawerContent.children",
      type: "React.ReactNode",
      description: "The layout items populated inside the scroll-locked sliding drawer container layer sheet.",
    },
  ],
};