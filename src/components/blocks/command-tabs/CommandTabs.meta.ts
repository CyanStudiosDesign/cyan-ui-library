import type { ComponentMeta } from "@/registry/types";

export const commandTabsMeta: ComponentMeta = {
  slug: "command-tabs",
  title: "Command Tabs",
  category: "blocks",
  isNew: true,
  gridSpan: "1x2",
  description:
    "Squary spring-animated command switcher with copyable CLI snippets and optional status output lines.",
  installation: {
    command: "cyan ui command-tabs",
    manual: [
      "Copy src/components/blocks/command-tabs into your project.",
      "Ensure lucide-react, clsx, and tailwind-merge are installed.",
    ],
  },
  dependencies: {
    packages: ["lucide-react", "clsx", "tailwind-merge"],
  },
  usage: {
    importCode: 'import { CommandTabs } from "@/components/blocks/command-tabs";',
    exampleCode: `import { CommandTabs } from "@/components/blocks/command-tabs";

export default function CommandTabsDemo() {
  return <CommandTabs />;
}`,
  },
  playground: {
    controls: [
      {
        type: "range",
        name: "smoothness",
        label: "Smoothness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.1,
      },
      {
        type: "range",
        name: "tabRadius",
        label: "Tab Radius (px)",
        defaultValue: 12,
        min: 4,
        max: 20,
        step: 2,
      },
      {
        type: "boolean",
        name: "hoverPreview",
        label: "Hover Preview",
        defaultValue: false,
      },
      {
        type: "boolean",
        name: "showTabs",
        label: "Show Tabs",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "showCopy",
        label: "Show Copy",
        defaultValue: true,
      },
    ],
    code: (values, importCode) => {
      const props = [
        values.smoothness !== "0.5" ? `smoothness={${values.smoothness}}` : "",
        values.tabRadius !== "12" ? `tabRadius={${values.tabRadius}}` : "",
        values.hoverPreview === "true" ? "hoverPreview" : "",
        values.showTabs === "false" ? "showTabs={false}" : "",
        values.showCopy === "false" ? "showCopy={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");

      const jsx = props ? `<CommandTabs ${props} />` : "<CommandTabs />";
      return `${importCode}\n\nexport default function CommandTabsDemo() {\n  return ${jsx};\n}`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Default Command Tabs",
      description:
        "Switch between CLI and MCP targets with a squary wavy spring indicator and copyable command.",
      demo: "CommandTabsDefaultPreview",
      code: `import { CommandTabs } from "@/components/blocks/command-tabs";

export default function CommandTabsDemo() {
  return <CommandTabs />;
}`,
    },
    {
      id: "compact",
      title: "Hover Preview & Compact Radius",
      description:
        "Enable hoverPreview to glide the spring indicator across tabs on hover.",
      demo: "CommandTabsHoverPreview",
      code: `import { CommandTabs } from "@/components/blocks/command-tabs";

export default function HoverCommandTabsDemo() {
  return <CommandTabs hoverPreview tabRadius={8} smoothness={0.35} />;
}`,
    },
  ],
  props: [
    {
      name: "items",
      type: "CommandTabItem[]",
      defaultValue: "DEFAULT_COMMAND_TABS",
      description: "Tab items with label, optional icon, command, and output lines.",
    },
    {
      name: "value",
      type: "string",
      defaultValue: "undefined",
      description: "Controlled active tab value.",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: "first enabled tab",
      description: "Initial active tab value when uncontrolled.",
    },
    {
      name: "onValueChange",
      type: "(value: string, item: CommandTabItem) => void",
      defaultValue: "undefined",
      description: "Callback invoked when the active tab changes.",
    },
    {
      name: "hoverPreview",
      type: "boolean",
      defaultValue: "false",
      description: "Moves the spring pill indicator on hover before clicking.",
    },
    {
      name: "smoothness",
      type: "number",
      defaultValue: "0.5",
      description: "Spring smoothness from 0 (snappy) to 1 (fluid).",
    },
    {
      name: "tabRadius",
      type: "number",
      defaultValue: "12",
      description: "Corner radius in pixels for the squary tab indicator.",
    },
    {
      name: "prompt",
      type: "string",
      defaultValue: '"$"',
      description: "Prompt character displayed before the command.",
    },
    {
      name: "showTabs",
      type: "boolean",
      defaultValue: "true",
      description: "Shows the tab bar above the command panel; set false for a single command line.",
    },
    {
      name: "showCopy",
      type: "boolean",
      defaultValue: "true",
      description: "Displays the copy-to-clipboard button in the command panel.",
    },
    {
      name: "volume",
      type: "number",
      defaultValue: "undefined",
      description: "Sound volume multiplier (0..1) for tab switch and copy clicks.",
    },
  ],
};
