import type { ComponentDoc } from "@/registry/types";

const exampleCode = `import { SearchCommand } from "@/components/ui/search-command";

const items = [
  {
    id: "introduction",
    label: "Introduction",
    description: "Learn the core ideas behind the library.",
    group: "Documentation",
    href: "/docs/introduction",
    keywords: ["start", "overview"],
  },
  {
    id: "button",
    label: "Button",
    description: "Actions, links, and interactive controls.",
    group: "Components",
    href: "/docs/component/button",
    keywords: ["action", "control"],
  },
];

export default function SearchExample() {
  return (
    <SearchCommand
      items={items}
      shortcut="/"
      triggerLabel="Search documentation"
      onSelect={(item) => item.href && window.location.assign(item.href)}
    />
  );
}`;

export const searchCommandDoc: ComponentDoc = {
  slug: "search-command",
  title: "Search Command",
  description:
    "A reusable keyboard-first search dialog with grouped results, instant filtering, and accessible arrow-key navigation.",
  installation: {
    command: "cyan add search-command",
    manual: [
      "Copy SearchCommand.tsx into your components/ui/search-command directory.",
      "Pass your searchable records and handle selection with navigation or an application action.",
    ],
  },
  usage: {
    importCode: `import { SearchCommand } from "@/components/ui/search-command";`,
    exampleCode,
  },
  examples: [
    {
      id: "search-command-default",
      title: "Documentation Search",
      description:
        "Open from the trigger, filter grouped records, then select with the mouse or keyboard.",
      previewKey: "search-command-default",
      code: exampleCode,
    },
  ],
  props: [
    { name: "jumpItems", type: "SearchCommandItem[]", description: "Optional quick links displayed before a query is entered." },
    {
      name: "items",
      type: "SearchCommandItem[]",
      description: "The searchable records displayed inside the result list.",
    },
    {
      name: "onSelect",
      type: "(item: SearchCommandItem) => void",
      description: "Runs when a result is selected by click or keyboard.",
    },
    {
      name: "shortcut",
      type: "string | false",
      defaultValue: '"/"',
      description: "The global key that opens search, or false to disable it.",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Search documentation..."',
      description: "Placeholder displayed in the search input.",
    },
    {
      name: "emptyMessage",
      type: "string",
      defaultValue: '"No results found."',
      description: "Message displayed when no records match the query.",
    },
    {
      name: "trigger",
      type: "ReactNode",
      description: "Custom content rendered inside the search trigger button.",
    },
    {
      name: "triggerClassName",
      type: "string",
      description: "Tailwind classes applied to the trigger button.",
    },
    {
      name: "panelClassName",
      type: "string",
      description: "Tailwind classes applied to the dialog panel.",
    },
    {
      name: "overlayClassName",
      type: "string",
      description: "Tailwind classes applied to the full-screen overlay.",
    },
  ],
};
