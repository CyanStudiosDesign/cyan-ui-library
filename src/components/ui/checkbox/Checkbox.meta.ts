import type { ComponentMeta } from "@/registry/types";

export const checkboxMeta: ComponentMeta = {
  "slug": "checkbox",
  "title": "Checkbox",
  "category": "inputs",
  "description": "A form selection control that allows users to toggle binary options on or off, standalone or paired with structural descriptive labels.",
  "installation": {
    "command": "cyan ui checkbox",
    "manual": [
      "Copy the checkbox component file into your local components/ui directory.",
      "Ensure you have matching interactive focus-visible utilities configured in your global stylesheet layout."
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
    "importCode": "import { Checkbox } from \"@/components/ui/checkbox\";",
    "exampleCode": "export default function CheckboxDemo() {\n  return (\n    <div className=\"flex items-center gap-2\">\n      <Checkbox id=\"terms\" />\n      <label htmlFor=\"terms\" className=\"text-sm font-medium\">\n        Accept terms and conditions\n      </label>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "text",
        "name": "label",
        "label": "Label",
        "defaultValue": "Enable Notifications"
      },
      {
        "type": "boolean",
        "name": "defaultChecked",
        "label": "Checked",
        "defaultValue": true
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
        values.label ? `label="${values.label}"` : "",
        values.defaultChecked === "true" ? "defaultChecked" : "",
        values.disabled === "true" ? "disabled" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Checkbox ${props} />`;
    }
  },
  "examples": [
    {
      "id": "checkbox-card-default",
      "title": "Card Style Selector",
      "description": "An enclosed interactive card wrapper containing an aligned checkbox control block.",
      "demo": "CheckboxWithDescriptionPreview",
      "code": "import { Checkbox } from \"@/components/ui/checkbox\";\n\nexport default function CheckboxCardDefaultDemo() {\n  return (\n    <label className=\"flex items-center gap-3 p-4 max-w-sm bg-surface border border-border rounded-lg cursor-pointer select-none hover:bg-subtle/50 transition-colors duration-200\">\n      <Checkbox id=\"card-default\" />\n      <span className=\"text-base font-medium text-fg\">Default Action</span>\n    </label>\n  );\n}"
    },
    {
      "id": "checkbox-disabled",
      "title": "Disabled Option State",
      "description": "Demonstrates a deactivated non-interactive checked layout utilizing cursor feedback constraints.",
      "demo": "CheckboxDisabledPreview",
      "code": "import { Checkbox } from \"@/components/ui/checkbox\";\n\nexport default function CheckboxDisabledDemo() {\n  return (\n    <div className=\"max-w-md\">\n      <label className=\"flex items-center gap-3 cursor-not-allowed select-none opacity-60\">\n        <Checkbox id=\"disabled-state\" disabled defaultChecked />\n        <span className=\"text-sm font-medium text-fg\">Disabled option state</span>\n      </label>\n    </div>\n  );\n}"
    },
    {
      "id": "checkbox-with-description",
      "title": "Standard Layout with Description",
      "description": "A dual-layer typography block matching secondary helper labels neatly alongside a checkbox control target.",
      "demo": "CheckboxCardDefaultPreview",
      "code": "import { Checkbox } from \"@/components/ui/checkbox\";\n\nexport default function CheckboxWithDescriptionDemo() {\n  return (\n    <div className=\"max-w-md\">\n      <div className=\"flex items-start gap-3\">\n        <Checkbox id=\"with-desc\" />\n        \n        <label \n          htmlFor=\"with-desc\" \n          className=\"flex flex-col gap-1 cursor-pointer select-none\"\n        >\n          <span className=\"text-base font-medium text-fg leading-none\">Enable Notifications</span>\n          <span className=\"text-sm text-fg-muted font-normal\">\n            Receive real-time push alerts regarding automated software updates and system infrastructure events.\n          </span>\n        </label>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "label",
      "type": "string",
      "description": "Optional text label beside the box."
    },
    {
      "name": "color",
      "type": "string",
      "description": "Label and resting outline color."
    },
    {
      "name": "fillColor",
      "type": "string",
      "description": "Checked box fill."
    },
    {
      "name": "checkColor",
      "type": "string",
      "description": "Color of the checkmark."
    },
    {
      "name": "boxSize",
      "type": "number",
      "defaultValue": "20",
      "description": "Box size in pixels."
    },
    {
      "name": "boxRadius",
      "type": "number",
      "defaultValue": "Theme radius",
      "description": "Corner radius in pixels."
    },
    {
      "name": "fontSize",
      "type": "number",
      "description": "Optional label size in pixels."
    },
    {
      "name": "bounce",
      "type": "number",
      "defaultValue": "0.2",
      "description": "Amount of overshoot on the checkmark spring."
    },
    {
      "name": "strikeLag",
      "type": "number",
      "defaultValue": "0.12",
      "description": "Delay before the strike, in seconds."
    },
    {
      "name": "doneOpacity",
      "type": "number",
      "defaultValue": "0.55",
      "description": "Checked label opacity when it has a strike."
    },
    {
      "name": "strike",
      "type": "\"left\" | \"right\" | \"center\" | \"none\"",
      "defaultValue": "\"none\"",
      "description": "Direction of the optional label strike."
    },
    {
      "name": "id",
      "type": "string",
      "description": "A unique text reference matching associated accessible HTML layout labels."
    },
    {
      "name": "checked",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Controls the active visual toggled state of the internal check indicator icon."
    },
    {
      "name": "onChange",
      "type": "(checked: boolean) => void",
      "defaultValue": "undefined",
      "description": "Callback function fired when value updates, tracking changes to check parameters."
    },
    {
      "name": "defaultChecked",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Sets the underlying default value parameter upon base initialization."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Blocks user click streams, updating visual parameters to match deactivated layout states."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom styling token targets injected onto the container box outline wrapper."
    }
  ]
};
