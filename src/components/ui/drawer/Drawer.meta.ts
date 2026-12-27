import type { ComponentMeta } from "@/registry/types";

export const drawerMeta: ComponentMeta = {
  "slug": "drawer",
  "title": "Drawer",
  "category": "feedback",
  "description": "An overlay slide-out panel that can emerge from any edge of the viewport. Supports natural touch swiping and mouse dragging gestures so users can effortlessly drag them to dismiss.",
  "installation": {
    "command": "cyan ui drawer",
    "manual": [
      "Copy the drawer, context, trigger, and content layout files directly into your components/ui directory.",
      "Verify that your global CSS includes the semantic z-index, radius, color, and shadow tokens used by the drawer."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Drawer, DrawerTrigger, DrawerContent } from \"@/components/ui/drawer\";",
    "exampleCode": "export default function DrawerDemo() {\n  return (\n    <Drawer side=\"bottom\">\n      <DrawerTrigger>\n        <button className=\"rounded-radius px-4 py-2 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible\">\n          Open Drawer\n        </button>\n      </DrawerTrigger>\n      <DrawerContent>\n        <div className=\"space-y-3 py-2\">\n          <h3 className=\"text-lg font-semibold text-fg\">Quick Preferences</h3>\n          <p className=\"text-sm text-fg-muted\">Adjust workspace defaults or drag the handle to dismiss.</p>\n        </div>\n      </DrawerContent>\n    </Drawer>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "side",
        "label": "Side",
        "defaultValue": "bottom",
        "options": [
          ["bottom", "Bottom"],
          ["top", "Top"],
          ["left", "Left"],
          ["right", "Right"]
        ]
      },
      {
        "type": "boolean",
        "name": "wavy",
        "label": "Wavy",
        "defaultValue": true
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.side && values.side !== "bottom" ? `side="${values.side}"` : "",
        values.wavy === "false" ? "wavy={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Drawer${props ? ` ${props}` : ""}>\n  <DrawerTrigger>\n    <button>Open Drawer</button>\n  </DrawerTrigger>\n  <DrawerContent>\n    <p>Drawer content</p>\n  </DrawerContent>\n</Drawer>`;
    }
  },
  "composition": {
    "name": "Drawer",
    "children": [
      {
        "name": "DrawerTrigger"
      },
      {
        "name": "DrawerContent"
      }
    ]
  },
  "examples": [
    {
      "id": "drawer-default",
      "title": "Default Bottom Drawer Metrics View",
      "description": "Standard layout showing structural system profile logs sliding cleanly from the bottom sheet track.",
      "demo": "DrawerDefaultPreview",
      "code": "import { Drawer, DrawerTrigger, DrawerContent } from \"@/components/ui/drawer\";\n\nexport default function DrawerDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-xl justify-center flex mx-auto\">\n      <Drawer>\n        <DrawerTrigger>\n          <button className=\"rounded-radius px-4 py-2.5 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible\">\n            View Application Metrics\n          </button>\n        </DrawerTrigger>\n\n        <DrawerContent>\n          <div className=\"space-y-4\">\n            <div>\n              <h3 className=\"text-lg font-bold text-fg\">Workspace Profile Data</h3>\n              <p className=\"text-xs text-fg-muted mt-1\">Review active environmental endpoints and deployment clusters synced across your regional servers.</p>\n            </div>\n            \n            <div className=\"p-4 rounded-radius bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted\">\n              <div className=\"flex justify-between\"><span>Active Node:</span><span className=\"text-success-strong\">edge-worker-asia</span></div>\n              <div className=\"flex justify-between\"><span>SSL Matrix:</span><span className=\"text-fg font-medium\">TLSv1.3 Certified</span></div>\n              <div className=\"flex justify-between\"><span>Next Sync:</span><span>July 3, 2026</span></div>\n            </div>\n\n            <div className=\"pt-2\">\n              <button className=\"w-full py-2.5 bg-inverse text-fg-inverse text-xs font-semibold rounded-radius hover:opacity-90 transition-opacity focus-ring-visible\">\n                Acknowledge & Dismiss\n              </button>\n            </div>\n          </div>\n        </DrawerContent>\n      </Drawer>\n    </div>\n  );\n}"
    },
    {
      "id": "drawer-sides",
      "title": "Positional Entry Side Options",
      "description": "Demonstrates multiple distinct orientation modes across the screen view boundary, including bottom sheets, left shelves, and right sidebars.",
      "demo": "DrawerSidesPreview",
      "code": "import { Drawer, DrawerTrigger, DrawerContent } from \"@/components/ui/drawer\";\n\nexport default function DrawerSidesDemo() {\n  return (\n    <div className=\"flex flex-wrap gap-4 items-center justify-center w-full max-w-2xl mx-auto\">\n      {/* 1. Top Panel Overlay Layout */}\n      <Drawer side=\"top\">\n        <DrawerTrigger>\n          <button className=\"px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible\">\n            Open Top Drawer\n          </button>\n        </DrawerTrigger>\n        <DrawerContent>\n          <h3 className=\"text-base font-bold text-fg mb-2\">Top Drawer</h3>\n          <p className=\"text-sm text-fg-muted\">Drops down gracefully from the top boundary track. Excellent for temporary global metrics grids.</p>\n        </DrawerContent>\n      </Drawer>\n\n      {/* 2. Mobile-First Bottom Sheet Layout */}\n      <Drawer side=\"bottom\">\n        <DrawerTrigger>\n          <button className=\"px-4 py-2 bg-primary text-fg-inverse rounded-radius text-sm font-medium hover:bg-primary-hover transition-colors focus-ring-visible\">\n            Open Bottom Sheet\n          </button>\n        </DrawerTrigger>\n        <DrawerContent>\n          <h3 className=\"text-base font-bold text-fg mb-2\">Bottom Drawer</h3>\n          <p className=\"text-sm text-fg-muted\">Ideal for mobile dashboards and short settings panels. Swipe down on the handle bar to close.</p>\n        </DrawerContent>\n      </Drawer>\n\n      {/* 3. Right-Side Overlay Sidebar Panel */}\n      <Drawer side=\"right\">\n        <DrawerTrigger>\n          <button className=\"px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible\">\n            Open Right Drawer\n          </button>\n        </DrawerTrigger>\n        <DrawerContent>\n          <h3 className=\"text-base font-bold text-fg mb-2\">Right Sidebar</h3>\n          <p className=\"text-sm text-fg-muted\">Commonly utilized for desktop navigation overlays, filter menus, and file inspections.</p>\n        </DrawerContent>\n      </Drawer>\n\n      {/* 4. Left-Side Navigation Panel */}\n      <Drawer side=\"left\">\n        <DrawerTrigger>\n          <button className=\"px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible\">\n            Open Left Drawer\n          </button>\n        </DrawerTrigger>\n        <DrawerContent>\n          <h3 className=\"text-base font-bold text-fg mb-2\">Left Sidebar Menu</h3>\n          <p className=\"text-sm text-fg-muted\">Perfect configuration rule for supplementary collapsible navigation links or documentation indices.</p>\n        </DrawerContent>\n      </Drawer>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "defaultValue": "\"bottom\"",
      "description": "Controls which side of the screen viewport boundary the sliding panel emerges from (top drops, bottom sheets, left shelves, or right sidebars)."
    },
    {
      "name": "wavy",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enables a spring overshoot bounce when the drawer opens."
    },
    {
      "name": "Drawer.children",
      "type": "React.ReactNode",
      "description": "Accepts your group of drawer trigger and layout content components, injecting the core interaction provider layer."
    },
    {
      "name": "DrawerTrigger.children",
      "type": "React.ReactNode",
      "description": "The clickable button or active wrapper element mapped to open the panel overlay layer."
    },
    {
      "name": "DrawerContent.children",
      "type": "React.ReactNode",
      "description": "The custom inner items, forms, descriptions, or layouts to render inside the slide-locked presentation frame."
    }
  ]
};
