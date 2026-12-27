import type { ComponentMeta } from "@/registry/types";

export const terminalCodeMeta: ComponentMeta = {
  "slug": "terminal-code",
  "title": "Terminal Code",
  "category": "blocks",
  "gridSpan": "1x2",
  "description": "A reusable install command block with package manager selection, copy feedback, custom commands, and keyboard shortcuts.",
  "installation": {
    "command": "cyan ui terminal-code",
    "manual": [
      "Copy the terminal-code block folder into your local components/blocks directory.",
      "Ensure your global CSS tokens and focus-ring-visible utility are available."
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
    "importCode": "import { TerminalCode } from \"@/components/blocks/terminal-code\";",
    "exampleCode": "import { TerminalCode } from \"@/components/blocks/terminal-code\";\n\nexport default function TerminalCodeDemo() {\n  return <TerminalCode />;\n}"
  },
  "composition": {
    "name": "TerminalCode",
    "children": [
      {
        "name": "Command group tabs"
      },
      {
        "name": "Package manager menu"
      },
      {
        "name": "Command display"
      },
      {
        "name": "Copy action"
      },
      {
        "name": "Keyboard shortcut hints"
      }
    ]
  },
  "examples": [
    {
      "id": "default",
      "title": "Default Block",
      "description": "A ready-to-use install/init command panel without page-level copy baked in.",
      "demo": "TerminalCodeDefaultPreview",
      "code": "import { TerminalCode } from \"@/components/blocks/terminal-code\";\n\nexport default function TerminalCodeDemo() {\n  return <TerminalCode />;\n}"
    },
    {
      "id": "custom",
      "title": "Custom Commands",
      "description": "Pass your own command groups and package managers to reuse the block across projects.",
      "demo": "TerminalCodeCustomPreview",
      "code": "import { TerminalCode } from \"@/components/blocks/terminal-code\";\n\nexport default function CustomTerminalCodeDemo() {\n  return (\n    <TerminalCode\n      defaultGroup=\"add\"\n      defaultPackageManager=\"pnpm\"\n      showShortcuts\n      commandGroups={[\n        {\n          value: \"add\",\n          label: \"Add\",\n          description: \"Copy the block into your project.\",\n          commands: {\n            npm: \"npx cyan-ui-library add terminal-code\",\n            pnpm: \"pnpm dlx cyan-ui-library add terminal-code\",\n          },\n        },\n      ]}\n      packageManagers={[\n        { value: \"npm\", label: \"npm\" },\n        { value: \"pnpm\", label: \"pnpm\" },\n      ]}\n    />\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "ReactNode",
      "defaultValue": "undefined",
      "description": "Optional heading rendered only when showHeader is true."
    },
    {
      "name": "description",
      "type": "ReactNode",
      "defaultValue": "undefined",
      "description": "Optional helper copy rendered only when showHeader is true."
    },
    {
      "name": "showHeader",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Controls whether the optional title and description render."
    },
    {
      "name": "inverted",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Switches the block to inverse token colors for dark surfaces."
    },
    {
      "name": "commandGroups",
      "type": "TerminalCodeCommandGroup[]",
      "defaultValue": "default CLI groups",
      "description": "Command tab model. Each group maps package manager values to command strings."
    },
    {
      "name": "packageManagers",
      "type": "TerminalCodePackageManager[]",
      "defaultValue": "npm, yarn, pnpm, bun",
      "description": "Package manager options used by the command menu."
    },
    {
      "name": "defaultGroup",
      "type": "string",
      "defaultValue": "first group",
      "description": "Initial selected command group."
    },
    {
      "name": "defaultPackageManager",
      "type": "string",
      "defaultValue": "first package manager",
      "description": "Initial selected package manager."
    },
    {
      "name": "showShortcuts",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Controls whether keyboard shortcut hints are displayed."
    },
    {
      "name": "onCopy",
      "type": "(command: string) => void",
      "defaultValue": "undefined",
      "description": "Called after a command is copied."
    }
  ]
};
