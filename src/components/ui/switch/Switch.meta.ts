import type { ComponentMeta } from "@/registry/types";

export const switchMeta: ComponentMeta = {
  "slug": "switch",
  "title": "Switch",
  "category": "inputs",
  "description": "A self-contained toggle button that flips between on and off selections with a smooth sliding animation, perfect for handling form settings or binary configurations.",
  "installation": {
    "command": "cyan ui switch",
    "manual": [
      "Copy the switch component file directly into your local components/ui directory.",
      "Verify that your layout configuration supports focus-ring-visible utility rules to secure native keyboard accessibility paths."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Switch } from \"@/components/ui/switch\";",
    "exampleCode": "export default function SwitchDemo() {\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center\">\n          System Preferences\n        </span>\n        <Switch switchText=\"Dark Mode Option\" />\n        <Switch switchText=\"Enable Real-Time Logs\" />\n        <Switch switchText=\"Auto-Save Drafts\" />\n      </div>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "text",
        "name": "label",
        "label": "Label",
        "defaultValue": "Tactile sound"
      },
      {
        "type": "range",
        "name": "speed",
        "label": "Speed",
        "defaultValue": 50,
        "min": 10,
        "max": 100,
        "step": 5
      },
      {
        "type": "range",
        "name": "stretch",
        "label": "Stretch",
        "defaultValue": 36,
        "min": 0,
        "max": 60,
        "step": 4
      },
      {
        "type": "boolean",
        "name": "pressAnimation",
        "label": "Squish Physics",
        "defaultValue": true
      },
      {
        "type": "select",
        "name": "sound",
        "label": "Sound",
        "defaultValue": "hush",
        "options": [
          ["hush", "Hush"],
          ["wave", "Wave"],
          ["flux", "Flux"],
          ["none", "None"]
        ]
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
        values.speed !== "50" ? `speed={${values.speed}}` : "",
        values.stretch !== "36" ? `stretch={${values.stretch}}` : "",
        values.pressAnimation === "false" ? "pressAnimation={false}" : "",
        values.sound && values.sound !== "hush" ? `sound="${values.sound}"` : "",
        values.disabled === "true" ? "disabled" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Switch defaultChecked ${props} />`;
    }
  },
  "examples": [
    {
      "id": "switch-default",
      "title": "System Preferences Configuration",
      "description": "Standard layout showcasing group settings parameters tracking core system operational defaults.",
      "demo": "SwitchDefaultPreview",
      "code": "import { Switch } from \"@/components/ui/switch\";\n\nexport default function SwitchDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center\">\n          System Preferences\n        </span>\n\n        <Switch switchText=\"Dark Mode Option\" />\n        <Switch switchText=\"Enable Real-Time Logs\" />\n        <Switch switchText=\"Auto-Save Drafts\" />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "pressAnimation",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enables the thumb stretch, hover squish, and spring on toggle."
    },
    {
      "name": "label",
      "type": "string",
      "description": "Visible label. Also accepts the existing switchText prop."
    },
    {
      "name": "onChange",
      "type": "(checked: boolean) => void",
      "description": "Alias for onCheckedChange."
    },
    {
      "name": "trackColor",
      "type": "string",
      "defaultValue": "Theme subtle",
      "description": "Track color when off."
    },
    {
      "name": "trackOnColor",
      "type": "string",
      "defaultValue": "Theme primary",
      "description": "Track color when on."
    },
    {
      "name": "thumbColor",
      "type": "string",
      "defaultValue": "Theme canvas",
      "description": "Thumb color when off."
    },
    {
      "name": "thumbOnColor",
      "type": "string",
      "defaultValue": "Theme primary foreground",
      "description": "Thumb color when on."
    },
    {
      "name": "width",
      "type": "number",
      "defaultValue": "48",
      "description": "Track width in pixels."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "28",
      "description": "Track height in pixels."
    },
    {
      "name": "radius",
      "type": "number",
      "defaultValue": "Theme pill",
      "description": "Corner radius in pixels."
    },
    {
      "name": "speed",
      "type": "number",
      "defaultValue": "50",
      "description": "Higher values make the thumb settle faster."
    },
    {
      "name": "stretch",
      "type": "number",
      "defaultValue": "36",
      "description": "Extra thumb width on press, as a percentage."
    },
    {
      "name": "hoverScale",
      "type": "number",
      "defaultValue": "1.035",
      "description": "Track scale on hover."
    },
    {
      "name": "colorDuration",
      "type": "number",
      "defaultValue": "200",
      "description": "Color transition time in milliseconds."
    },
    {
      "name": "switchText",
      "type": "string",
      "description": "The description text label displayed immediately to the right of the sliding button switch."
    }
  ]
};
