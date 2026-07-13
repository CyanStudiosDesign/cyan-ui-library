import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <TabsContent value="account">Manage account details.</TabsContent>
      <TabsContent value="billing">Review billing settings.</TabsContent>
      <TabsContent value="settings">Tune workspace preferences.</TabsContent>
    </Tabs>
  );
}`;

export const tabsDoc: ComponentDoc = {
  slug: "tabs",
  title: "Tabs",
  description:
    "A keyboard-accessible tab system for switching between related panels without leaving the current page context.",

  installation: {
    command: "cyan add tabs",
    manual: [
      "Copy the tabs folder into your local components/ui directory.",
      "Ensure focus-ring-visible and the global color/radius tokens are available in globals.css.",
    ],
  },

  usage: {
    importCode: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
    name: "Tabs",
    children: [
      {
        name: "TabsList",
        children: [{ name: "TabsTrigger" }, { name: "TabsTrigger" }],
      },
      { name: "TabsContent" },
      { name: "TabsContent" },
    ],
  },

  examples: [
    {
      id: "default",
      title: "Default Tabs",
      description:
        "A horizontal tab group with automatic activation, semantic tab roles, and token-based panel styling.",
      previewKey: "tabs-default",
      code: defaultExampleCode,
    },
    {
      id: "vertical",
      title: "Vertical Tabs",
      description:
        "Use vertical orientation for settings pages, inspectors, and dense control panels.",
      previewKey: "tabs-vertical",
      code: `import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function VerticalTabsDemo() {
  return (
    <Tabs defaultValue="overview" orientation="vertical">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">Overview content.</TabsContent>
      <TabsContent value="analytics">Analytics content.</TabsContent>
      <TabsContent value="notifications">Notification preferences.</TabsContent>
    </Tabs>
  );
}`,
    },
    {
      id: "manual",
      title: "Manual Activation",
      description:
        "In manual mode, arrow keys move focus and Enter or Space activates the focused tab.",
      previewKey: "tabs-manual",
      code: `import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function ManualTabsDemo() {
  return (
    <Tabs defaultValue="preview" activationMode="manual">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
        <TabsTrigger value="api">API</TabsTrigger>
      </TabsList>

      <TabsContent value="preview">Preview panel.</TabsContent>
      <TabsContent value="code">Code panel.</TabsContent>
      <TabsContent value="api">API panel.</TabsContent>
    </Tabs>
  );
}`,
    },
  ],

  props: [
    {
      name: "value",
      type: "string",
      defaultValue: "undefined",
      description:
        "Controlled selected tab value. Pair with onValueChange for external state.",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: "undefined",
      description: "Initial tab value for uncontrolled usage.",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      defaultValue: "undefined",
      description: "Called whenever a trigger activates a new tab value.",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description:
        "Controls layout direction and the arrow keys used for keyboard navigation.",
    },
    {
      name: "activationMode",
      type: '"automatic" | "manual"',
      defaultValue: '"automatic"',
      description:
        "Controls whether focused tabs activate immediately or require Enter/Space.",
    },
    {
      name: "forceMount",
      type: "boolean",
      defaultValue: "false",
      description:
        "TabsContent prop that keeps inactive panels mounted while hidden.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Appends custom classes to each compound component.",
    },
  ],
};
