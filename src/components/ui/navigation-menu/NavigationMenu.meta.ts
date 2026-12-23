import type { ComponentMeta } from "@/registry/types";

export const navigationMenuMeta: ComponentMeta = {
  "slug": "navigation-menu",
  "title": "Navigation Menu",
  "category": "navigation",
  "description": "A hover-activated compound navigation bar that reads multi-tier structure layouts to present detailed item groupings, descriptive links, and real-time active routing metrics.",
  "installation": {
    "command": "cyan add navigation-menu",
    "manual": [
      "Copy the navigation-menu layout and companion data tracking files into your components/ui directory.",
      "Ensure you have mapped your standard background canvas and surface overlay design variables inside your global tailwind styles."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { NavigationMenu } from \"@/components/ui/navigation-menu\";",
    "exampleCode": "<div className=\"w-full bg-canvas p-4 rounded-xl border border-border\">\n  <NavigationMenu />\n</div>"
  },
  "examples": [
    {
      "id": "flyout-navbar",
      "title": "Hover Flyout Navbar",
      "description": "A comprehensive out-of-the-box global header layout tracking multi-tier record categories seamlessly through unified state contexts.",
      "demo": "NavigationMenuBasicPreview",
      "code": "<div className=\"w-full bg-canvas p-4 rounded-xl border border-border\">\n  <NavigationMenu />\n</div>"
    }
  ],
  "props": [
    {
      "name": "menuItems",
      "type": "Record<MenuName, MenuItem[]>",
      "description": "A centralized key-value repository map dictionary housing the structural labels, route endpoints, and detailed descriptions for nested flyout links."
    },
    {
      "name": "menus",
      "type": "{ label: string; value: MenuName }[]",
      "description": "The top-level root string anchor array used by the tracking logic to map out navigation triggers across the horizontal navigation flex row."
    },
    {
      "name": "activeHref",
      "type": "string",
      "description": "Marks the matching destination as active without coupling the menu to a router."
    },
    {
      "name": "linkComponent",
      "type": "React.ElementType",
      "defaultValue": "\"a\"",
      "description": "Overrides native anchors with a router adapter that accepts href."
    },
    {
      "name": "MenuItem.href",
      "type": "string",
      "description": "The destination passed to the configured link component."
    }
  ]
};
