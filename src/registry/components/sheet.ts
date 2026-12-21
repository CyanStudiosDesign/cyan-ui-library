import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export default function SheetDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Sheet side="right">
        <SheetTrigger className="flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
          <span>Open Configuration</span>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">Filter Configuration</SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Refine and scope the metrics workspace collection parameters currently displayed on your active layout cards.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Environment Scope</label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Production Edge Clusters</option>
                <option>Staging Core Sandboxes</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}`;

export const sheetDoc: ComponentDoc = {
  slug: "sheet",
  title: "Sheet",
  description:
    "An overlay slide-out content drawer that emerges from any edge of the viewport screen, built with compound blocks to house secondary workflows, filters, or contextual menu actions.",

  installation: {
    command: "cyan add sheet",
    manual: [
      "Copy the sheet component file directly into your local components/ui directory.",
      "Ensure your global template variables expose your default z-indices and backdrop opacity rules smoothly.",
    ],
  },

  usage: {
    importCode: `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Sheet",
    children: [
      { name: "SheetTrigger" },
      {
        name: "SheetContent",
        children: [
          {
            name: "SheetHeader",
            children: [
              { name: "SheetTitle" },
              { name: "SheetDescription" },
            ],
          },
          { name: "SheetFooter" },
        ],
      },
    ],
  },

  examples: [
    {
      id: "sheet-default",
      title: "Filter Configuration Layout",
      description: "Standard configuration side drawer rendering drop-down parameter scopes.",
      previewKey: "sheet-default",
      code: `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export default function SheetDefaultDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Sheet side="right">
        <SheetTrigger className="flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
          <span>Open Configuration</span>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">
              Filter Configuration
            </SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Refine and scope the metrics workspace collection parameters currently displayed on your active layout cards.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">
                Environment Scope
              </label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Production Edge Clusters</option>
                <option>Staging Core Sandboxes</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}`,
    },
    {
      id: "sheet-settings",
      title: "Workspace Preferences Side Panel",
      description: "Demonstrates multiple preference selection fields organized cleanly inside a contextual layout drawer.",
      previewKey: "sheet-settings",
      code: `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export default function SheetSettingsDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Sheet>
        <SheetTrigger className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium">
          Open Settings
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">
              Workspace Settings
            </SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Configure editor behavior and workspace preferences.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Theme</label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>System</option>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">
                Font Size
              </label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}`,
    },
    {
      id: "sheet-profile",
      title: "Account Profile Inspector",
      description: "An isolated workflow drawer mapped to surface core user details and administrative clearance ranks.",
      previewKey: "sheet-profile",
      code: `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export default function SheetProfileDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Sheet>
        <SheetTrigger className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium">
          Open Profile
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">
              Account Profile
            </SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Manage personal information associated with your workspace.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Role</label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Administrator</option>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}`,
    },
  ],

  props: [
    { name: "open", type: "boolean", description: "Controls whether the sheet is open." },
    { name: "onOpenChange", type: "(open: boolean) => void", description: "Receives open and close requests from the trigger, close button, backdrop, and Escape key." },
    {
      name: "side",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"right"',
      description: "Controls which screen viewport edge boundary line the slide-out box emerges from.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description: "The structural collection array of trigger actions and content drawer components loaded inside this provider tree.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Custom style classes appended directly onto the underlying structural content sheet div layer using the standard cn() utility tool.",
    },
  ],
};
