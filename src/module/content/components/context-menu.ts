import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function ContextMenuDemo() {
  return (
    <ContextMenu>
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
    </ContextMenu>
  );
}`;

export const contextMenuDoc: ComponentDoc = {
  slug: "context-menu",
  title: "Context Menu",
  description:
    "A custom right-click menu system that overrides the browser's default menu to show a floating box of actions right where your mouse cursor clicked.",

  installation: {
    command: "cyan add context-menu",
    manual: [
      "Copy the context menu component files directly into your local components/ui directory.",
      "Ensure you have mapped your background and text state tokens cleanly inside your global tailwind layers setup.",
    ],
  },

  usage: {
    importCode: `import { 
  ContextMenu, 
  ContextMenuContent, 
  ContextMenuItem 
} from "@/components/ui/contextmenu/ContextMenu";`,
    exampleCode: defaultExampleCode,
  },
  
  /* COMPOSITION SECTION UNCHANGED */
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
      id: "context-menu-default",
      title: "Canvas Context Menu",
      description: "A standalone workspace testing area that overrides native browser menus across a broad layout surface.",
      previewKey: "context-menu-default",
      code: `import { ContextMenu } from "@/components/ui/contextmenu/ContextMenu";
import { ContextMenuContent } from "@/components/ui/contextmenu/ContextMenuContent";
import { ContextMenuItem } from "@/components/ui/contextmenu/ContextMenuItem";

export default function ContextMenuDefaultDemo() {
  return (
    <div className="max-w-xl mx-auto">
      <ContextMenu>
        <div className="flex p-4 w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted">
          Right-click inside this canvas to trigger workspace file metrics.
        </div>

        <ContextMenuContent>
          <ContextMenuItem>View Project Details</ContextMenuItem>
          <ContextMenuItem>Duplicate Configuration</ContextMenuItem>
          <ContextMenuItem separator />
          <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>
          <ContextMenuItem separator />
          <ContextMenuItem className="text-danger hover:bg-danger-subtle">
            Archive Workspace
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}`,
    },
    {
      id: "context-menu-rows",
      title: "Data Row List Integration",
      description: "Shows context menu interactions bound individually across dynamic repeating feed items.",
      previewKey: "context-menu-rows",
      code: `import { ContextMenu } from "@/components/ui/contextmenu/ContextMenu";
import { ContextMenuContent } from "@/components/ui/contextmenu/ContextMenuContent";
import { ContextMenuItem } from "@/components/ui/contextmenu/ContextMenuItem";

export default function ContextMenuRowsDemo() {
  const deployments = [
    { id: "1", name: "production-edge-worker", status: "Live", variant: "success" },
    { id: "2", name: "staging-api-gateway", status: "Live", variant: "success" },
    { id: "3", name: "auth-service-v2", status: "Idle", variant: "muted" },
  ];

  return (
    <div className="max-w-xl mx-auto">
      <div className="border border-border rounded-xl overflow-hidden bg-surface shadow-sm">
        <div className="p-4 border-b border-border bg-subtle/40 text-xs font-semibold text-fg">
          Active Deployments
        </div>
        <div className="divide-y divide-border">
          {deployments.map((deployment) => (
            <ContextMenu key={deployment.id}>
              <div className="w-full flex items-center justify-between p-3.5 text-xs text-fg hover:bg-subtle/50 transition-colors cursor-context-menu">
                <span className="font-medium">{deployment.name}</span>
                <span 
                  className={\`px-2 py-0.5 rounded-full font-mono scale-90 \${
                    deployment.variant === "success" 
                      ? "bg-success-subtle text-success-strong" 
                      : "bg-subtle text-fg-muted"
                  }\`}
                >
                  {deployment.status}
                </span>
              </div>

              <ContextMenuContent>
                <ContextMenuItem>View Real-time Logs</ContextMenuItem>
                <ContextMenuItem>Inspect Edge Variables</ContextMenuItem>
                <ContextMenuItem separator />
                <ContextMenuItem>Restart Worker Thread</ContextMenuItem>
                <ContextMenuItem disabled>Rollback Deployment</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "ContextMenu.children",
      type: "React.ReactNode",
      description:
        "The element block area (like a canvas or card row) that intercepts right-clicks, wrapping both the clickable target skin and the menu items panel.",
    },
    {
      name: "ContextMenuContent.children",
      type: "React.ReactNode",
      description:
        "The collection list of action choices or separator lines to build and draw inside the floating popover panel.",
    },
    {
      name: "ContextMenuItem.separator",
      type: "boolean",
      defaultValue: "false",
      description:
        "When turned on, changes that item row into a thin horizontal line helper to split action blocks into clean visual categories.",
    },
    {
      name: "ContextMenuItem.disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Locks down the row option, fading it out visually, swapping the cursor symbol, and preventing mouse click triggers from firing.",
    },
  ],
};