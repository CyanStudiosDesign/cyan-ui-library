import type { ComponentMeta } from "@/registry/types";

export const tabsMeta: ComponentMeta = {
  "slug": "tabs",
  "title": "Tabs",
  "category": "navigation",
  "description": "A keyboard-accessible tab system for switching between related panels without leaving the current page context.",
  "installation": {
    "command": "cyan add tabs",
    "manual": [
      "Copy the tabs folder into your local components/ui directory.",
      "Ensure focus-ring-visible and the global color/radius tokens are available in globals.css."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Tabs, TabsContent, TabsList, TabsTrigger } from \"@/components/ui/tabs\";",
    "exampleCode": "import {\n  Tabs,\n  TabsContent,\n  TabsList,\n  TabsTrigger,\n} from \"@/components/ui/tabs\";\n\nexport default function TabsDemo() {\n  return (\n    <Tabs defaultValue=\"account\">\n      <TabsList>\n        <TabsTrigger value=\"account\">Account</TabsTrigger>\n        <TabsTrigger value=\"billing\">Billing</TabsTrigger>\n        <TabsTrigger value=\"settings\">Settings</TabsTrigger>\n      </TabsList>\n\n      <TabsContent value=\"account\">Manage account details.</TabsContent>\n      <TabsContent value=\"billing\">Review billing settings.</TabsContent>\n      <TabsContent value=\"settings\">Tune workspace preferences.</TabsContent>\n    </Tabs>\n  );\n}"
  },
  "composition": {
    "name": "Tabs",
    "children": [
      {
        "name": "TabsList",
        "children": [
          {
            "name": "TabsTrigger"
          },
          {
            "name": "TabsTrigger"
          }
        ]
      },
      {
        "name": "TabsContent"
      },
      {
        "name": "TabsContent"
      }
    ]
  },
  "examples": [
    {
      "id": "default",
      "title": "Default Tabs",
      "description": "A horizontal tab group with automatic activation, semantic tab roles, and token-based panel styling.",
      "demo": "TabsDefaultPreview",
      "code": "import {\n  Tabs,\n  TabsContent,\n  TabsList,\n  TabsTrigger,\n} from \"@/components/ui/tabs\";\n\nexport default function TabsDemo() {\n  return (\n    <Tabs defaultValue=\"account\">\n      <TabsList>\n        <TabsTrigger value=\"account\">Account</TabsTrigger>\n        <TabsTrigger value=\"billing\">Billing</TabsTrigger>\n        <TabsTrigger value=\"settings\">Settings</TabsTrigger>\n      </TabsList>\n\n      <TabsContent value=\"account\">Manage account details.</TabsContent>\n      <TabsContent value=\"billing\">Review billing settings.</TabsContent>\n      <TabsContent value=\"settings\">Tune workspace preferences.</TabsContent>\n    </Tabs>\n  );\n}"
    },
    {
      "id": "vertical",
      "title": "Vertical Tabs",
      "description": "Use vertical orientation for settings pages, inspectors, and dense control panels.",
      "demo": "TabsVerticalPreview",
      "code": "import {\n  Tabs,\n  TabsContent,\n  TabsList,\n  TabsTrigger,\n} from \"@/components/ui/tabs\";\n\nexport default function VerticalTabsDemo() {\n  return (\n    <Tabs defaultValue=\"overview\" orientation=\"vertical\">\n      <TabsList>\n        <TabsTrigger value=\"overview\">Overview</TabsTrigger>\n        <TabsTrigger value=\"analytics\">Analytics</TabsTrigger>\n        <TabsTrigger value=\"notifications\">Notifications</TabsTrigger>\n      </TabsList>\n\n      <TabsContent value=\"overview\">Overview content.</TabsContent>\n      <TabsContent value=\"analytics\">Analytics content.</TabsContent>\n      <TabsContent value=\"notifications\">Notification preferences.</TabsContent>\n    </Tabs>\n  );\n}"
    },
    {
      "id": "manual",
      "title": "Manual Activation",
      "description": "In manual mode, arrow keys move focus and Enter or Space activates the focused tab.",
      "demo": "TabsManualPreview",
      "code": "import {\n  Tabs,\n  TabsContent,\n  TabsList,\n  TabsTrigger,\n} from \"@/components/ui/tabs\";\n\nexport default function ManualTabsDemo() {\n  return (\n    <Tabs defaultValue=\"preview\" activationMode=\"manual\">\n      <TabsList>\n        <TabsTrigger value=\"preview\">Preview</TabsTrigger>\n        <TabsTrigger value=\"code\">Code</TabsTrigger>\n        <TabsTrigger value=\"api\">API</TabsTrigger>\n      </TabsList>\n\n      <TabsContent value=\"preview\">Preview panel.</TabsContent>\n      <TabsContent value=\"code\">Code panel.</TabsContent>\n      <TabsContent value=\"api\">API panel.</TabsContent>\n    </Tabs>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Controlled selected tab value. Pair with onValueChange for external state."
    },
    {
      "name": "defaultValue",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Initial tab value for uncontrolled usage."
    },
    {
      "name": "onValueChange",
      "type": "(value: string) => void",
      "defaultValue": "undefined",
      "description": "Called whenever a trigger activates a new tab value."
    },
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "\"horizontal\"",
      "description": "Controls layout direction and the arrow keys used for keyboard navigation."
    },
    {
      "name": "activationMode",
      "type": "\"automatic\" | \"manual\"",
      "defaultValue": "\"automatic\"",
      "description": "Controls whether focused tabs activate immediately or require Enter/Space."
    },
    {
      "name": "forceMount",
      "type": "boolean",
      "defaultValue": "false",
      "description": "TabsContent prop that keeps inactive panels mounted while hidden."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Appends custom classes to each compound component."
    }
  ]
};
