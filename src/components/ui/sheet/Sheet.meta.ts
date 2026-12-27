import type { ComponentMeta } from "@/registry/types";

export const sheetMeta: ComponentMeta = {
  "slug": "sheet",
  "title": "Sheet",
  "category": "feedback",
  "description": "An overlay slide-out content drawer that emerges from any edge of the viewport screen, built with compound blocks to house secondary workflows, filters, or contextual menu actions.",
  "installation": {
    "command": "cyan ui sheet",
    "manual": [
      "Copy the sheet component file directly into your local components/ui directory.",
      "Ensure your global template variables expose your default z-indices and backdrop opacity rules smoothly."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import {\n  Sheet,\n  SheetTrigger,\n  SheetContent,\n  SheetHeader,\n  SheetTitle,\n  SheetDescription,\n  SheetFooter\n} from \"@/components/ui/sheet\";",
    "exampleCode": "import {\n  Sheet,\n  SheetTrigger,\n  SheetContent,\n  SheetHeader,\n  SheetTitle,\n  SheetDescription,\n} from \"@/components/ui/sheet\";\n\nexport default function SheetDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <Sheet side=\"right\">\n        <SheetTrigger className=\"flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors\">\n          <span>Open Configuration</span>\n        </SheetTrigger>\n        <SheetContent>\n          <SheetHeader>\n            <SheetTitle className=\"text-lg font-bold text-fg\">Filter Configuration</SheetTitle>\n            <SheetDescription className=\"text-xs text-fg-muted mt-1\">\n              Refine and scope the metrics workspace collection parameters currently displayed on your active layout cards.\n            </SheetDescription>\n          </SheetHeader>\n          <div className=\"space-y-3 pt-4\">\n            <div className=\"space-y-1\">\n              <label className=\"text-xs font-medium text-fg block\">Environment Scope</label>\n              <select className=\"w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none\">\n                <option>Production Edge Clusters</option>\n                <option>Staging Core Sandboxes</option>\n              </select>\n            </div>\n          </div>\n        </SheetContent>\n      </Sheet>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "side",
        "label": "Side",
        "defaultValue": "right",
        "options": [
          ["right", "Right"],
          ["left", "Left"],
          ["top", "Top"],
          ["bottom", "Bottom"]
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
        values.side && values.side !== "right" ? `side="${values.side}"` : "",
        values.wavy === "false" ? "wavy={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Sheet${props ? ` ${props}` : ""}>\n  <SheetTrigger>Open Sheet</SheetTrigger>\n  <SheetContent>\n    <SheetHeader>\n      <SheetTitle>Workspace Settings</SheetTitle>\n      <SheetDescription>Configure preferences.</SheetDescription>\n    </SheetHeader>\n  </SheetContent>\n</Sheet>`;
    }
  },
  "composition": {
    "name": "Sheet",
    "children": [
      {
        "name": "SheetTrigger"
      },
      {
        "name": "SheetContent",
        "children": [
          {
            "name": "SheetHeader",
            "children": [
              {
                "name": "SheetTitle"
              },
              {
                "name": "SheetDescription"
              }
            ]
          },
          {
            "name": "SheetFooter"
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "sheet-default",
      "title": "Filter Configuration Layout",
      "description": "Standard configuration side drawer rendering drop-down parameter scopes.",
      "demo": "SheetDefaultPreview",
      "code": "import {\n  Sheet,\n  SheetTrigger,\n  SheetContent,\n  SheetHeader,\n  SheetTitle,\n  SheetDescription,\n} from \"@/components/ui/sheet\";\n\nexport default function SheetDefaultDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <Sheet side=\"right\">\n        <SheetTrigger className=\"flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors\">\n          <span>Open Configuration</span>\n        </SheetTrigger>\n        <SheetContent>\n          <SheetHeader>\n            <SheetTitle className=\"text-lg font-bold text-fg\">\n              Filter Configuration\n            </SheetTitle>\n            <SheetDescription className=\"text-xs text-fg-muted mt-1\">\n              Refine and scope the metrics workspace collection parameters currently displayed on your active layout cards.\n            </SheetDescription>\n          </SheetHeader>\n\n          <div className=\"space-y-3 pt-4\">\n            <div className=\"space-y-1\">\n              <label className=\"text-xs font-medium text-fg block\">\n                Environment Scope\n              </label>\n              <select className=\"w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none\">\n                <option>Production Edge Clusters</option>\n                <option>Staging Core Sandboxes</option>\n              </select>\n            </div>\n          </div>\n        </SheetContent>\n      </Sheet>\n    </div>\n  );\n}"
    },
    {
      "id": "sheet-settings",
      "title": "Workspace Preferences Side Panel",
      "description": "Demonstrates multiple preference selection fields organized cleanly inside a contextual layout drawer.",
      "demo": "SheetSettingsPreview",
      "code": "import {\n  Sheet,\n  SheetTrigger,\n  SheetContent,\n  SheetHeader,\n  SheetTitle,\n  SheetDescription,\n} from \"@/components/ui/sheet\";\n\nexport default function SheetSettingsDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <Sheet>\n        <SheetTrigger className=\"px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium\">\n          Open Settings\n        </SheetTrigger>\n        <SheetContent>\n          <SheetHeader>\n            <SheetTitle className=\"text-lg font-bold text-fg\">\n              Workspace Settings\n            </SheetTitle>\n            <SheetDescription className=\"text-xs text-fg-muted mt-1\">\n              Configure editor behavior and workspace preferences.\n            </SheetDescription>\n          </SheetHeader>\n\n          <div className=\"space-y-3 pt-4\">\n            <div className=\"space-y-1\">\n              <label className=\"text-xs font-medium text-fg block\">Theme</label>\n              <select className=\"w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none\">\n                <option>System</option>\n                <option>Light</option>\n                <option>Dark</option>\n              </select>\n            </div>\n\n            <div className=\"space-y-1\">\n              <label className=\"text-xs font-medium text-fg block\">\n                Font Size\n              </label>\n              <select className=\"w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none\">\n                <option>Small</option>\n                <option>Medium</option>\n                <option>Large</option>\n              </select>\n            </div>\n          </div>\n        </SheetContent>\n      </Sheet>\n    </div>\n  );\n}"
    },
    {
      "id": "sheet-profile",
      "title": "Account Profile Inspector",
      "description": "An isolated workflow drawer mapped to surface core user details and administrative clearance ranks.",
      "demo": "SheetProfilePreview",
      "code": "import {\n  Sheet,\n  SheetTrigger,\n  SheetContent,\n  SheetHeader,\n  SheetTitle,\n  SheetDescription,\n} from \"@/components/ui/sheet\";\n\nexport default function SheetProfileDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <Sheet>\n        <SheetTrigger className=\"px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium\">\n          Open Profile\n        </SheetTrigger>\n        <SheetContent>\n          <SheetHeader>\n            <SheetTitle className=\"text-lg font-bold text-fg\">\n              Account Profile\n            </SheetTitle>\n            <SheetDescription className=\"text-xs text-fg-muted mt-1\">\n              Manage personal information associated with your workspace.\n            </SheetDescription>\n          </SheetHeader>\n\n          <div className=\"space-y-3 pt-4\">\n            <div className=\"space-y-1\">\n              <label className=\"text-xs font-medium text-fg block\">Role</label>\n              <select className=\"w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none\">\n                <option>Administrator</option>\n                <option>Editor</option>\n                <option>Viewer</option>\n              </select>\n            </div>\n          </div>\n        </SheetContent>\n      </Sheet>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Controls whether the sheet is open."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "description": "Receives open and close requests from the trigger, close button, backdrop, and Escape key."
    },
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "defaultValue": "\"right\"",
      "description": "Controls which screen viewport edge boundary line the slide-out box emerges from."
    },
    {
      "name": "wavy",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enables a wavy spring overshoot curve when opening the sheet."
    },
    {
      "name": "children",
      "type": "React.ReactNode",
      "description": "The structural collection array of trigger actions and content drawer components loaded inside this provider tree."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style classes appended directly onto the underlying structural content sheet div layer using the standard cn() utility tool."
    }
  ]
};
