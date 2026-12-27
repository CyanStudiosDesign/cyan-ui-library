import type { ComponentMeta } from "@/registry/types";

export const inputGroupMeta: ComponentMeta = {
  "slug": "input-group",
  "title": "Input",
  "category": "inputs",
  "description": "A customizable text input component that supports floating structural icons, dynamic error states, and responsive scaling sizes.",
  "installation": {
    "command": "cyan ui input-group",
    "manual": [
      "Copy the input component file directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to pass icons into the input structure."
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
    "importCode": "import { Input } from \"@/components/ui/input-group\";",
    "exampleCode": "export default function InputDemo() {\n  return (\n    <div className=\"flex flex-col gap-4 max-w-sm\">\n      <Input placeholder=\"Search active deployments...\" />\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "variant",
        "label": "Variant",
        "defaultValue": "outline",
        "options": [
          ["outline", "Outline"],
          ["filled", "Filled"],
          ["ghost", "Ghost"],
          ["liquid", "Liquid"]
        ]
      },
      {
        "type": "select",
        "name": "inputSize",
        "label": "Size",
        "defaultValue": "md",
        "options": [
          ["sm", "Small"],
          ["md", "Medium"],
          ["lg", "Large"]
        ]
      },
      {
        "type": "boolean",
        "name": "showIcon",
        "label": "Show Icon",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "hasError",
        "label": "Error State",
        "defaultValue": false
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.variant && values.variant !== "outline" ? `variant="${values.variant}"` : "",
        values.inputSize && values.inputSize !== "md" ? `inputSize="${values.inputSize}"` : "",
        values.showIcon !== "false" ? "icon={Search}" : "",
        values.hasError === "true" ? "hasError" : "",
        'placeholder="Enter name"',
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Input ${props} />`;
    }
  },
  "examples": [
    {
      "id": "input-group-default",
      "title": "Default Search Field Input",
      "description": "Standard state-controlled input block configured with a clean floating lookup glass icon indicator.",
      "demo": "InputGroupDefaultPreview",
      "code": "import React, { useState } from \"react\";\nimport { Search } from \"lucide-react\";\nimport { Input } from \"@/components/ui/input-group\";\n\nexport default function InputGroupDefaultDemo() {\n  const [searchValue, setSearchValue] = useState(\"\");\n\n  return (\n    <div className=\"w-full max-w-md p-4 flex items-center justify-center mx-auto\">\n      <Input \n        icon={Search} \n        value={searchValue}\n        onChange={(e) => setSearchValue(e.target.value)}\n        placeholder=\"Search active deployments...\" \n      />\n    </div>\n  );\n}"
    },
    {
      "id": "input-variants",
      "title": "Visual Background Themes",
      "description": "Demonstrates individual theme options covering classic outline profiles, solid backdrop tints, or clear transparent ghost inputs.",
      "demo": "InputVariantsPreview",
      "code": "import { Input } from \"@/components/ui/input-group\";\nimport { Search, Mail, KeyRound } from \"lucide-react\";\n\nexport default function InputVariantsDemo() {\n  return (\n    <div className=\"flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* 1. Outline Variant (Default) */}\n      <div className=\"flex flex-col gap-1.5\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Standard Outline Field</span>\n        <Input variant=\"outline\" icon={Search} placeholder=\"Search repositories...\" />\n      </div>\n\n      {/* 2. Filled Variant */}\n      <div className=\"flex flex-col gap-1.5\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Solid Subdued Fill</span>\n        <Input variant=\"filled\" icon={Mail} placeholder=\"Enter your email address\" />\n      </div>\n\n      {/* 3. Ghost Variant */}\n      <div className=\"flex flex-col gap-1.5\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Minimalist Backgroundless Frame</span>\n        <Input variant=\"ghost\" icon={KeyRound} placeholder=\"Enter configuration key...\" />\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "input-sizes-states",
      "title": "Sizing Frameworks & Error Handling",
      "description": "Displays separate vertical blocks testing compact sizing dimensions alongside validation alerts and disabled layout nodes.",
      "demo": "InputSizesStatesPreview",
      "code": "import { Input } from \"@/components/ui/input-group\";\nimport { User, AlertCircle } from \"lucide-react\";\n\nexport default function InputSizesStatesDemo() {\n  return (\n    <div className=\"flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* Category 1: Height and Padding Scaling */}\n      <div className=\"flex flex-col gap-4\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Available Scaling Dimensions</span>\n        <Input inputSize=\"sm\" icon={User} placeholder=\"Small layout (sm)\" />\n        <Input inputSize=\"md\" icon={User} placeholder=\"Medium layout (md)\" />\n        <Input inputSize=\"lg\" icon={User} placeholder=\"Large layout (lg)\" />\n      </div>\n\n      {/* Category 2: Validation Error Alerts & Locked Inputs */}\n      <div className=\"flex flex-col gap-4\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Validation & Interaction States</span>\n        {/* Error Alert State */}\n        <Input hasError icon={AlertCircle} placeholder=\"Invalid field entries discovered\" />\n        {/* Disabled Deactivated State */}\n        <Input disabled icon={User} placeholder=\"Deactivated field content\" />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "icon",
      "type": "LucideIcon",
      "description": "Accepts a component reference from your icon library to render a clean indicator emblem pinned inside the field track."
    },
    {
      "name": "inputSize",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "\"md\"",
      "description": "Controls overall box padding scales, font dimensions, outer corner tracking adjustments, and icon offsets."
    },
    {
      "name": "variant",
      "type": "\"outline\" | \"filled\" | \"ghost\"",
      "defaultValue": "\"outline\"",
      "description": "Changes background layers and frame parameters, ranging from explicit borders, solid filled grids, or completely transparent backgrounds."
    },
    {
      "name": "hasError",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Swaps standard focus halos for a bold red validation layout color, automatically tinting both icons and background fills."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "\"Search...\"",
      "description": "The light text indicator displayed inside the field path while the value remains empty."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style rules passed directly onto the underlying HTML input tag wrapper using the standard cn() utility tool."
    }
  ]
};
