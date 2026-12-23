import type { ComponentMeta } from "@/registry/types";

export const contextMenuMeta: ComponentMeta = {
  "slug": "context-menu",
  "title": "Context Menu",
  "category": "layout",
  "description": "A custom right-click menu system that overrides the browser's default menu to show a floating box of actions right where your mouse cursor clicked.",
  "installation": {
    "command": "cyan add context-menu",
    "manual": [
      "Copy the context menu component files directly into your local components/ui directory.",
      "Ensure you have mapped your background and text state tokens cleanly inside your global tailwind layers setup."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { \n  ContextMenu, \n  ContextMenuContent, \n  ContextMenuItem \n} from \"@/components/ui/context-menu\";",
    "exampleCode": "export default function ContextMenuDemo() {\n  return (\n    <ContextMenu>\n      <div className=\"flex w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted\">\n        Right-click inside this canvas to trigger workspace file metrics.\n      </div>\n\n      <ContextMenuContent>\n        <ContextMenuItem>View Project Details</ContextMenuItem>\n        <ContextMenuItem>Duplicate Configuration</ContextMenuItem>\n        <ContextMenuItem separator />\n        <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>\n        <ContextMenuItem separator />\n        <ContextMenuItem className=\"text-danger hover:bg-danger-subtle\">Archive Workspace</ContextMenuItem>\n      </ContextMenuContent>\n    </ContextMenu>\n  );\n}"
  },
  "composition": {
    "name": "ContextMenu",
    "children": [
      {
        "name": "ContextMenuContent",
        "children": [
          {
            "name": "ContextMenuItem"
          },
          {
            "name": "ContextMenuItem"
          },
          {
            "name": "ContextMenuItem"
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "context-menu-default",
      "title": "Canvas Context Menu",
      "description": "A standalone workspace testing area that overrides native browser menus across a broad layout surface.",
      "demo": "ContextMenuDefaultPreview",
      "code": "import { ContextMenu } from \"@/components/ui/context-menu\";\nimport { ContextMenuContent } from \"@/components/ui/context-menu\";\nimport { ContextMenuItem } from \"@/components/ui/context-menu\";\n\nexport default function ContextMenuDefaultDemo() {\n  return (\n    <div className=\"max-w-xl mx-auto\">\n      <ContextMenu>\n        <div className=\"flex p-4 w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted\">\n          Right-click inside this canvas to trigger workspace file metrics.\n        </div>\n\n        <ContextMenuContent>\n          <ContextMenuItem>View Project Details</ContextMenuItem>\n          <ContextMenuItem>Duplicate Configuration</ContextMenuItem>\n          <ContextMenuItem separator />\n          <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>\n          <ContextMenuItem separator />\n          <ContextMenuItem className=\"text-danger hover:bg-danger-subtle\">\n            Archive Workspace\n          </ContextMenuItem>\n        </ContextMenuContent>\n      </ContextMenu>\n    </div>\n  );\n}"
    },
    {
      "id": "context-menu-rows",
      "title": "Data Row List Integration",
      "description": "Shows context menu interactions bound individually across dynamic repeating feed items.",
      "demo": "ContextMenuRowsPreview",
      "code": "import { ContextMenu } from \"@/components/ui/context-menu\";\nimport { ContextMenuContent } from \"@/components/ui/context-menu\";\nimport { ContextMenuItem } from \"@/components/ui/context-menu\";\n\nexport default function ContextMenuRowsDemo() {\n  const deployments = [\n    { id: \"1\", name: \"production-edge-worker\", status: \"Live\", variant: \"success\" },\n    { id: \"2\", name: \"staging-api-gateway\", status: \"Live\", variant: \"success\" },\n    { id: \"3\", name: \"auth-service-v2\", status: \"Idle\", variant: \"muted\" },\n  ];\n\n  return (\n    <div className=\"max-w-xl mx-auto\">\n      <div className=\"border border-border rounded-xl overflow-hidden bg-surface shadow-sm\">\n        <div className=\"p-4 border-b border-border bg-subtle/40 text-xs font-semibold text-fg\">\n          Active Deployments\n        </div>\n        <div className=\"divide-y divide-border\">\n          {deployments.map((deployment) => (\n            <ContextMenu key={deployment.id}>\n              <div className=\"w-full flex items-center justify-between p-3.5 text-xs text-fg hover:bg-subtle/50 transition-colors cursor-context-menu\">\n                <span className=\"font-medium\">{deployment.name}</span>\n                <span \n                  className={`px-2 py-0.5 rounded-full font-mono scale-90 ${\n                    deployment.variant === \"success\" \n                      ? \"bg-success-subtle text-success-strong\" \n                      : \"bg-subtle text-fg-muted\"\n                  }`}\n                >\n                  {deployment.status}\n                </span>\n              </div>\n\n              <ContextMenuContent>\n                <ContextMenuItem>View Real-time Logs</ContextMenuItem>\n                <ContextMenuItem>Inspect Edge Variables</ContextMenuItem>\n                <ContextMenuItem separator />\n                <ContextMenuItem>Restart Worker Thread</ContextMenuItem>\n                <ContextMenuItem disabled>Rollback Deployment</ContextMenuItem>\n              </ContextMenuContent>\n            </ContextMenu>\n          ))}\n        </div>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "ContextMenu.children",
      "type": "React.ReactNode",
      "description": "The element block area (like a canvas or card row) that intercepts right-clicks, wrapping both the clickable target skin and the menu items panel."
    },
    {
      "name": "ContextMenuContent.children",
      "type": "React.ReactNode",
      "description": "The collection list of action choices or separator lines to build and draw inside the floating popover panel."
    },
    {
      "name": "ContextMenuItem.separator",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When turned on, changes that item row into a thin horizontal line helper to split action blocks into clean visual categories."
    },
    {
      "name": "ContextMenuItem.disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Locks down the row option, fading it out visually, swapping the cursor symbol, and preventing mouse click triggers from firing."
    }
  ]
};
