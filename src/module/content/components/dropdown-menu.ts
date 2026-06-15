import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Dropdown>
  <DropdownTrigger>Open Menu</DropdownTrigger>
  <DropdownContent>
    <DropdownItem>Profile</DropdownItem>
    <DropdownItem>Settings</DropdownItem>
  </DropdownContent>
</Dropdown>`;

const completeContextExampleCode = `<Dropdown>
  <DropdownTrigger>Account Settings</DropdownTrigger>
  <DropdownContent>
    <DropdownLabel>My Account</DropdownLabel>
    <DropdownItem href="/profile">Profile</DropdownItem>
    <DropdownItem href="/settings">
      Settings
      <DropdownShortcut>⌘S</DropdownShortcut>
    </DropdownItem>
    
    <DropdownSeparator />
    
    <DropdownSub label="Team Matrix">
      <DropdownItem>Members</DropdownItem>
      <DropdownItem>Permissions</DropdownItem>
    </DropdownSub>
    
    <DropdownSeparator />
    
    <DropdownItem className="text-danger hover:bg-danger-subtle">Logout</DropdownItem>
  </DropdownContent>
</Dropdown>`;

export const dropdownMenuDoc: ComponentDoc = {
  slug: "dropdown-menu",
  title: "Dropdown",
  description:
    "A modular, compound dropdown ecosystem managed by context parameters, featuring support for cascading submenus, shortcut overlays, and native Next.js routing integrations.",

  installation: {
    command: "cyan add dropdown-menu",
    manual: [
      "Copy the dropdown primitive sub-files into your components/ui directory.",
      "Ensure lucide-react is installed to support right-facing directional indicators.",
    ],
  },

  usage: {
    importCode: `import { 
  Dropdown, 
  DropdownTrigger, 
  DropdownContent, 
  DropdownLabel, 
  DropdownItem, 
  DropdownShortcut, 
  DropdownSeparator, 
  DropdownSub 
} from "@/components/ui/dropdown";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "Dropdown",
  children: [
    { name: "DropdownTrigger" },
    {
      name: "DropdownContent",
      children: [
        { name: "DropdownLabel" },
        { name: "DropdownSeparator" },
        {
          name: "DropdownItem",
          children: [{ name: "DropdownShortcut" }],
        },
        {
          name: "DropdownSub",
          children: [
            { name: "DropdownItem" },
            { name: "DropdownItem" },
          ],
        },
      ],
    },
  ],
},

  examples: [
    {
      id: "basic-usage",
      title: "Basic Menu Configuration",
      description: "A streamlined out-of-the-box dropdown menu containing structural conditional rendering sheets and standard text elements.",
      previewKey: "dropdown-basic",
      code: defaultExampleCode,
    },
    {
      id: "nested-submenus",
      title: "Cascading Submenus & Shortcuts",
      description: "Demonstrates complex structural compositions. Embeds isolated sub-context cascading trees and typographic shortcut labels inside organized option groups.",
      previewKey: "dropdown-complete",
      code: completeContextExampleCode,
    },
  ],

  props: [
    {
      name: "DropdownItem.href",
      type: "string",
      description: "Passing a routing target automatically renders a Next.js Link component wrapper to process immediate client-side route migrations.",
    },
    {
      name: "DropdownItem.onClick",
      type: "() => void",
      description: "Action click interceptor execution routine fired right before resetting the root menu open parameter to false.",
    },
    {
      name: "DropdownItem.disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Locks component actions, strips pointer styles, and drops standard event propagation bubble trees.",
    },
    {
      name: "DropdownSub.label",
      type: "string",
      description: "The text descriptor populated within the cascading cell item to mark the entrance vector of a sub-navigation frame.",
    },
    {
      name: "DropdownTrigger.disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents dropdown presentation sheet tracking changes and dims button skin prominence.",
    },
  ],
};