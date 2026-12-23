import type { ComponentMeta } from "@/registry/types";

export const toggleChipMeta: ComponentMeta = {
  "slug": "toggle-chip",
  "title": "Toggle Chip",
  "category": "inputs",
  "description": "A compact button tag that flips between selected and unselected states, ideal for building dashboard filter rows, categories, or tag selection metrics.",
  "installation": {
    "command": "cyan add toggle-chip",
    "manual": [
      "Copy the toggle-chip component file directly into your local components/ui directory.",
      "Verify your Tailwind preset variables map your semantic canvas background and text tokens cleanly."
    ]
  },
  "usage": {
    "importCode": "import { ToggleChip } from \"@/components/ui/toggle-chip\";",
    "exampleCode": "import { ToggleChip } from \"@/components/ui/toggle-chip\";\n\nexport default function ToggleChipDemo() {\n  return (\n    <div className=\"max-w-lg mx-auto\">\n      <div className=\"flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center\">\n        <ToggleChip\n          ariaLabel=\"Filter Technology\"\n          label=\"Technology\"\n          icon={<Cpu className=\"w-4 h-4\" />}\n          defaultChecked\n        />\n      </div>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "variant",
        "label": "Variant",
        "defaultValue": "secondary",
        "options": [
          ["secondary", "Secondary"],
          ["no_outline", "No outline"]
        ]
      },
      {
        "type": "select",
        "name": "size",
        "label": "Size",
        "defaultValue": "md",
        "options": [
          ["sm", "Small (sm)"],
          ["md", "Medium (md)"],
          ["lg", "Large (lg)"]
        ]
      },
      {
        "type": "text",
        "name": "label",
        "label": "Label",
        "defaultValue": "Notifications"
      },
      {
        "type": "boolean",
        "name": "disabled",
        "label": "Disabled",
        "defaultValue": false
      }
    ],
    "code": (values, importCode) => {
      const props = [
        `ariaLabel="${values.label || "Notifications"}"`,
        values.label ? `label="${values.label}"` : "",
        values.variant && values.variant !== "secondary" ? `variant="${values.variant}"` : "",
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.disabled === "true" ? "disabled" : "",
      ].filter(Boolean);
      return `${importCode}\n\n<ToggleChip ${props.join(" ")} />`;
    }
  },
  "examples": [
    {
      "id": "toggle-chip-default",
      "title": "Default Category Selection Filter",
      "description": "Standard category rows testing predefined selections alongside locked disabled choice formats.",
      "demo": "ToggleChipDefaultPreview",
      "code": "import { ToggleChip } from \"@/components/ui/toggle-chip\";\nimport { Cpu, Briefcase, HeartPulse, GraduationCap } from \"lucide-react\";\n\nexport default function ToggleChipDefaultDemo() {\n  return (\n    <div className=\"max-w-lg mx-auto\">\n      <div className=\"flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center\">\n        <ToggleChip\n          ariaLabel=\"Filter Technology\"\n          label=\"Technology\"\n          icon={<Cpu className=\"w-4 h-4\" />}\n          defaultChecked\n        />\n\n        <ToggleChip\n          ariaLabel=\"Filter Finance\"\n          label=\"Finance\"\n          icon={<Briefcase className=\"w-4 h-4\" />}\n        />\n\n        <ToggleChip\n          ariaLabel=\"Filter Healthcare\"\n          label=\"Healthcare\"\n          icon={<HeartPulse className=\"w-4 h-4\" />}\n          disabled\n        />\n\n        <ToggleChip\n          ariaLabel=\"Filter Education\"\n          label=\"Education\"\n          icon={<GraduationCap className=\"w-4 h-4\" />}\n        />\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "toggle-chip-controlled",
      "title": "State-Driven Active Categories",
      "description": "A completely controlled array matrix binding selection pipelines to shared state-handling hook rules.",
      "demo": "ToggleChipControlledPreview",
      "code": "import * as React from \"react\";\nimport { ToggleChip } from \"@/components/ui/toggle-chip\";\nimport { Cpu, Palette, Megaphone } from \"lucide-react\";\n\nexport default function ToggleChipControlledDemo() {\n  const [selectedFilters, setSelectedFilters] = React.useState<string[]>([\"tech\"]);\n\n  const handleChipChange = (id: string, isChecked: boolean) => {\n    setSelectedFilters((prev) =>\n      isChecked ? [...prev, id] : prev.filter((item) => item !== id),\n    );\n  };\n\n  return (\n    <div className=\"max-w-md mx-auto\">\n      <div className=\"flex flex-col gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm items-center\">\n        <span className=\"text-xs text-center font-semibold text-fg-muted uppercase tracking-wider\">\n          Active Categories\n        </span>\n\n        <div className=\"flex flex-wrap gap-2 justify-center\">\n          <ToggleChip\n            ariaLabel=\"Technology Filter\"\n            icon={<Cpu className=\"w-4 h-4\" />}\n            defaultChecked={selectedFilters.includes(\"tech\")}\n            onChange={(checked) => handleChipChange(\"tech\", checked)}\n          />\n\n          <ToggleChip\n            ariaLabel=\"Design Filter\"\n            icon={<Palette className=\"w-4 h-4\" />}\n            defaultChecked={selectedFilters.includes(\"design\")}\n            onChange={(checked) => handleChipChange(\"design\", checked)}\n          />\n\n          <ToggleChip\n            ariaLabel=\"Marketing Filter\"\n            icon={<Megaphone className=\"w-4 h-4\" />}\n            defaultChecked={selectedFilters.includes(\"marketing\")}\n            onChange={(checked) => handleChipChange(\"marketing\", checked)}\n          />\n        </div>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "ariaLabel",
      "type": "string",
      "description": "The accessibility label announced by screen reader programs describing the choice target."
    },
    {
      "name": "label",
      "type": "string",
      "description": "The descriptive text string shown inside the chip boundary layer."
    },
    {
      "name": "icon",
      "type": "ReactElement",
      "description": "An optional vector icon element passed into the chip layout, automatically tinted and scaled according to selection state."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "\"md\"",
      "description": "Controls the structural padding size, font scales, and inside icon dimensions of the chip element."
    },
    {
      "name": "variant",
      "type": "\"secondary\" | \"no_outline\"",
      "defaultValue": "\"secondary\"",
      "description": "Alters the border design rules, switching between a distinct structural frame outline or a modern flat look."
    },
    {
      "name": "defaultChecked",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Determines whether the pill or chip starts out pre-selected when initialized on the page."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Locks out toggle clicks, turns down opacity weight, and drops background layout visibility to highlight inactive choices."
    },
    {
      "name": "onChange",
      "type": "(checked: boolean) => void",
      "description": "A callback execution function triggered immediately when a user toggles the selection state, returning the updated boolean flag."
    }
  ]
};
