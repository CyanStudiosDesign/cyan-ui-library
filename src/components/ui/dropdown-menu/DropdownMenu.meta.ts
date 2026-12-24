import type { ComponentMeta } from "@/registry/types";

export const dropdownMenuMeta: ComponentMeta = {
  "slug": "dropdown-menu",
  "title": "Dropdown Menu",
  "category": "navigation",
  "description": "An overlay menu list that pops down from a button click. It handles complex layout features like cascading multi-level submenus, keyboard shortcut labels, and native page navigation routing.",
  "installation": {
    "command": "cyan add dropdown-menu",
    "manual": [
      "Copy the dropdown primitive sub-files directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to render the right-facing nested submenu arrow graphics."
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
    "importCode": "import { \n  Dropdown, \n  DropdownTrigger, \n  DropdownContent, \n  DropdownLabel, \n  DropdownItem, \n  DropdownShortcut, \n  DropdownSeparator, \n  DropdownSub \n} from \"@/components/ui/dropdown-menu\";",
    "exampleCode": "export default function DropdownDemo() {\n  return (\n    <Dropdown>\n      <DropdownTrigger>Open Menu</DropdownTrigger>\n      <DropdownContent>\n        <DropdownItem>Profile</DropdownItem>\n        <DropdownItem>Settings</DropdownItem>\n      </DropdownContent>\n    </Dropdown>\n  );\n}"
  },
  "composition": {
    "name": "Dropdown",
    "children": [
      {
        "name": "DropdownTrigger"
      },
      {
        "name": "DropdownContent",
        "children": [
          {
            "name": "DropdownLabel"
          },
          {
            "name": "DropdownSeparator"
          },
          {
            "name": "DropdownItem",
            "children": [
              {
                "name": "DropdownShortcut"
              }
            ]
          },
          {
            "name": "DropdownSub",
            "children": [
              {
                "name": "DropdownItem"
              },
              {
                "name": "DropdownItem"
              }
            ]
          }
        ]
      }
    ]
  },
  "playground": {
    "controls": [
      {
        "type": "boolean",
        "name": "effect",
        "label": "Liquid emerge",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "glass",
        "label": "Glass material",
        "defaultValue": true
      },
      {
        "type": "select",
        "name": "material",
        "label": "Material",
        "defaultValue": "clear",
        "options": [
          ["clear", "Clear"],
          ["tinted", "Tinted"]
        ],
        "when": (values) => values.glass !== "false"
      },
      {
        "type": "select",
        "name": "size",
        "label": "Trigger size",
        "defaultValue": "md",
        "options": [
          ["sm", "Small (sm)"],
          ["md", "Medium (md)"],
          ["lg", "Large (lg)"],
          ["xl", "Extra large (xl)"]
        ],
        "when": (values) => values.glass !== "false"
      },
      {
        "type": "range",
        "name": "tint",
        "label": "Tint",
        "defaultValue": 0.55,
        "min": 0,
        "max": 1,
        "step": 0.05,
        "when": (values) => values.glass !== "false" && values.material !== "tinted"
      },
      {
        "type": "range",
        "name": "frost",
        "label": "Frost",
        "defaultValue": 0.4,
        "min": 0,
        "max": 1,
        "step": 0.05,
        "when": (values) => values.glass !== "false"
      },
      {
        "type": "range",
        "name": "refraction",
        "label": "Refraction",
        "defaultValue": 1,
        "min": 0,
        "max": 2,
        "step": 0.05,
        "when": (values) => values.glass !== "false"
      },
      {
        "type": "range",
        "name": "reflection",
        "label": "Reflection",
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05,
        "when": (values) => values.glass !== "false"
      }
    ],
    "code": (values, importCode) => {
      const glass = values.glass !== "false";
      const effect = values.effect !== "false";
      const props = [
        !effect ? "effect={false}" : "",
        !glass ? "glass={false}" : "",
        glass && values.material && values.material !== "clear"
          ? `material="${values.material}"`
          : "",
        glass && values.tint && values.tint !== "0.55" && values.material !== "tinted"
          ? `tint={${values.tint}}`
          : "",
        glass && values.frost && values.frost !== "0.4"
          ? `frost={${values.frost}}`
          : "",
        glass && values.refraction && values.refraction !== "1"
          ? `refraction={${values.refraction}}`
          : "",
        glass && values.reflection && values.reflection !== "1"
          ? `reflection={${values.reflection}}`
          : "",
      ].filter(Boolean);
      const rootAttrs = props.length ? ` ${props.join(" ")}` : "";
      const triggerAttrs =
        glass && values.size && values.size !== "md" ? ` size="${values.size}"` : "";
      return `${importCode}\n\n<Dropdown${rootAttrs}>\n  <DropdownTrigger${triggerAttrs}>Account Settings</DropdownTrigger>\n  <DropdownContent>\n    <DropdownLabel>My Account</DropdownLabel>\n    <DropdownItem>Profile</DropdownItem>\n    <DropdownItem>\n      Settings\n      <DropdownShortcut>⌘S</DropdownShortcut>\n    </DropdownItem>\n    <DropdownSeparator />\n    <DropdownSub label="Team Matrix">\n      <DropdownItem>Members</DropdownItem>\n      <DropdownItem>Permissions</DropdownItem>\n    </DropdownSub>\n    <DropdownSeparator />\n    <DropdownItem className="text-danger hover:bg-danger-subtle">Logout</DropdownItem>\n  </DropdownContent>\n</Dropdown>`;
    }
  },
  "examples": [
    {
      "id": "dropdown-default",
      "title": "Default Basic Dropdown",
      "description": "A streamlined, lightweight popup overlay built for fast secondary actions.",
      "demo": "DropdownDefaultPreview",
      "code": "import { \n  Dropdown, \n  DropdownTrigger, \n  DropdownContent, \n  DropdownItem \n} from \"@/components/ui/dropdown-menu\";\n\nexport default function DropdownDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-xl flex justify-center mx-auto\">\n      <Dropdown>\n        <DropdownTrigger>Open Menu</DropdownTrigger>\n        <DropdownContent>\n          <DropdownItem>Profile</DropdownItem>\n          <DropdownItem>Settings</DropdownItem>\n        </DropdownContent>\n      </Dropdown>\n    </div>\n  );\n}"
    },
    {
      "id": "dropdown-standard",
      "title": "Standard Configured Dropdown",
      "description": "An advanced multi-tiered layout containing section text headers, horizontal division boundaries, hotkey shortcut blocks, and cascading side flyouts.",
      "demo": "DropdownStandardPreview",
      "code": "import { \n  Dropdown, \n  DropdownTrigger, \n  DropdownContent, \n  DropdownLabel, \n  DropdownItem, \n  DropdownShortcut, \n  DropdownSeparator, \n  DropdownSub \n} from \"@/components/ui/dropdown-menu\";\n\nexport default function DropdownStandardDemo() {\n  return (\n    <div className=\"w-full max-w-xl flex justify-center mx-auto\">\n      <Dropdown>\n        <DropdownTrigger>Account Settings</DropdownTrigger>\n        <DropdownContent>\n          <DropdownLabel>My Account</DropdownLabel>\n          <DropdownItem href=\"/profile\">Profile</DropdownItem>\n          <DropdownItem href=\"/settings\">\n            Settings\n            <DropdownShortcut>⌘S</DropdownShortcut>\n          </DropdownItem>\n          \n          <DropdownSeparator />\n          \n          <DropdownSub label=\"Team Matrix\">\n            <DropdownItem>Members</DropdownItem>\n            <DropdownItem>Permissions</DropdownItem>\n          </DropdownSub>\n          \n          <DropdownSeparator />\n          \n          <DropdownItem className=\"text-danger hover:bg-danger-subtle\">Logout</DropdownItem>\n        </DropdownContent>\n      </Dropdown>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "DropdownItem.href",
      "type": "string",
      "description": "Passing a URL renders the item through the configured link component."
    },
    {
      "name": "Dropdown.linkComponent",
      "type": "React.ElementType",
      "defaultValue": "\"a\"",
      "description": "Overrides the native anchor with a framework router adapter that accepts href."
    },
    {
      "name": "DropdownItem.onClick",
      "type": "() => void",
      "description": "The operations callback function executed right before the menu closes itself automatically."
    },
    {
      "name": "DropdownItem.disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Locks down the row option selection, turning it translucent visually, changing the cursor look, and filtering out incoming click events."
    },
    {
      "name": "DropdownSub.label",
      "type": "string",
      "description": "The row button text that acts as the entry hover point to pop out an accompanying side cascading submenu panel."
    },
    {
      "name": "DropdownTrigger.disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Deactivates the main launch button, preventing the menu block panel from dropping down or tracking visibility changes."
    }
  ]
};
