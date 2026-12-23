import type { ComponentMeta } from "@/registry/types";

export const searchCommandMeta: ComponentMeta = {
  "slug": "search-command",
  "title": "Search Command",
  "category": "navigation",
  "description": "A reusable keyboard-first search dialog with grouped results, instant filtering, and accessible arrow-key navigation.",
  "installation": {
    "command": "cyan add search-command",
    "manual": [
      "Copy SearchCommand.tsx into your components/ui/search-command directory.",
      "Pass your searchable records and handle selection with navigation or an application action."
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
    "importCode": "import { SearchCommand } from \"@/components/ui/search-command\";",
    "exampleCode": "import { SearchCommand } from \"@/components/ui/search-command\";\n\nconst items = [\n  {\n    id: \"introduction\",\n    label: \"Introduction\",\n    description: \"Learn the core ideas behind the library.\",\n    group: \"Documentation\",\n    href: \"/docs/introduction\",\n    keywords: [\"start\", \"overview\"],\n  },\n  {\n    id: \"button\",\n    label: \"Button\",\n    description: \"Actions, links, and interactive controls.\",\n    group: \"Components\",\n    href: \"/docs/component/button\",\n    keywords: [\"action\", \"control\"],\n  },\n];\n\nexport default function SearchExample() {\n  return (\n    <SearchCommand\n      items={items}\n      shortcut=\"/\"\n      triggerLabel=\"Search documentation\"\n      onSelect={(item) => item.href && window.location.assign(item.href)}\n    />\n  );\n}"
  },
  "examples": [
    {
      "id": "search-command-default",
      "title": "Documentation Search",
      "description": "Open from the trigger, filter grouped records, then select with the mouse or keyboard.",
      "demo": "SearchCommandDefaultPreview",
      "code": "import { SearchCommand } from \"@/components/ui/search-command\";\n\nconst items = [\n  {\n    id: \"introduction\",\n    label: \"Introduction\",\n    description: \"Learn the core ideas behind the library.\",\n    group: \"Documentation\",\n    href: \"/docs/introduction\",\n    keywords: [\"start\", \"overview\"],\n  },\n  {\n    id: \"button\",\n    label: \"Button\",\n    description: \"Actions, links, and interactive controls.\",\n    group: \"Components\",\n    href: \"/docs/component/button\",\n    keywords: [\"action\", \"control\"],\n  },\n];\n\nexport default function SearchExample() {\n  return (\n    <SearchCommand\n      items={items}\n      shortcut=\"/\"\n      triggerLabel=\"Search documentation\"\n      onSelect={(item) => item.href && window.location.assign(item.href)}\n    />\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "jumpItems",
      "type": "SearchCommandItem[]",
      "description": "Optional quick links displayed before a query is entered."
    },
    {
      "name": "items",
      "type": "SearchCommandItem[]",
      "description": "The searchable records displayed inside the result list."
    },
    {
      "name": "onSelect",
      "type": "(item: SearchCommandItem) => void",
      "description": "Runs when a result is selected by click or keyboard."
    },
    {
      "name": "shortcut",
      "type": "string | false",
      "defaultValue": "\"/\"",
      "description": "The global key that opens search, or false to disable it."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "\"Search documentation...\"",
      "description": "Placeholder displayed in the search input."
    },
    {
      "name": "emptyMessage",
      "type": "string",
      "defaultValue": "\"No results found.\"",
      "description": "Message displayed when no records match the query."
    },
    {
      "name": "trigger",
      "type": "ReactNode",
      "description": "Custom content rendered inside the search trigger button."
    },
    {
      "name": "triggerClassName",
      "type": "string",
      "description": "Tailwind classes applied to the trigger button."
    },
    {
      "name": "panelClassName",
      "type": "string",
      "description": "Tailwind classes applied to the dialog panel."
    },
    {
      "name": "overlayClassName",
      "type": "string",
      "description": "Tailwind classes applied to the full-screen overlay."
    }
  ]
};
