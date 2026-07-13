import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { TerminalCode } from "@/components/blocks/terminal-code";

export default function TerminalCodeDemo() {
  return <TerminalCode />;
}`;

export const terminalCodeDoc: ComponentDoc = {
  slug: "terminal-code",
  title: "Terminal Code",
  description:
    "A reusable install command block with package manager selection, copy feedback, custom commands, and keyboard shortcuts.",

  installation: {
    command: "cyan add terminal-code",
    manual: [
      "Copy the terminal-code block folder into your local components/blocks directory.",
      "Ensure your global CSS tokens and focus-ring-visible utility are available.",
    ],
  },

  usage: {
    importCode: `import { TerminalCode } from "@/components/blocks/terminal-code";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
    name: "TerminalCode",
    children: [
      { name: "Command group tabs" },
      { name: "Package manager menu" },
      { name: "Command display" },
      { name: "Copy action" },
      { name: "Keyboard shortcut hints" },
    ],
  },

  examples: [
    {
      id: "default",
      title: "Default Block",
      description:
        "A ready-to-use install/init command panel without page-level copy baked in.",
      previewKey: "terminal-code-default",
      code: defaultExampleCode,
    },
    {
      id: "custom",
      title: "Custom Commands",
      description:
        "Pass your own command groups and package managers to reuse the block across projects.",
      previewKey: "terminal-code-custom",
      code: `import { TerminalCode } from "@/components/blocks/terminal-code";

export default function CustomTerminalCodeDemo() {
  return (
    <TerminalCode
      defaultGroup="add"
      defaultPackageManager="pnpm"
      showShortcuts
      commandGroups={[
        {
          value: "add",
          label: "Add",
          description: "Copy the block into your project.",
          commands: {
            npm: "npx cyan-ui-library add terminal-code",
            pnpm: "pnpm dlx cyan-ui-library add terminal-code",
          },
        },
      ]}
      packageManagers={[
        { value: "npm", label: "npm" },
        { value: "pnpm", label: "pnpm" },
      ]}
    />
  );
}`,
    },
  ],

  props: [
    {
      name: "title",
      type: "ReactNode",
      defaultValue: "undefined",
      description: "Optional heading rendered only when showHeader is true.",
    },
    {
      name: "description",
      type: "ReactNode",
      defaultValue: "undefined",
      description: "Optional helper copy rendered only when showHeader is true.",
    },
    {
      name: "showHeader",
      type: "boolean",
      defaultValue: "false",
      description: "Controls whether the optional title and description render.",
    },
    {
      name: "inverted",
      type: "boolean",
      defaultValue: "false",
      description: "Switches the block to inverse token colors for dark surfaces.",
    },
    {
      name: "commandGroups",
      type: "TerminalCodeCommandGroup[]",
      defaultValue: "default CLI groups",
      description: "Command tab model. Each group maps package manager values to command strings.",
    },
    {
      name: "packageManagers",
      type: "TerminalCodePackageManager[]",
      defaultValue: "npm, yarn, pnpm, bun",
      description: "Package manager options used by the command menu.",
    },
    {
      name: "defaultGroup",
      type: "string",
      defaultValue: "first group",
      description: "Initial selected command group.",
    },
    {
      name: "defaultPackageManager",
      type: "string",
      defaultValue: "first package manager",
      description: "Initial selected package manager.",
    },
    {
      name: "showShortcuts",
      type: "boolean",
      defaultValue: "false",
      description: "Controls whether keyboard shortcut hints are displayed.",
    },
    {
      name: "onCopy",
      type: "(command: string) => void",
      defaultValue: "undefined",
      description: "Called after a command is copied.",
    },
  ],
};

export const getStartedDoc = terminalCodeDoc;
