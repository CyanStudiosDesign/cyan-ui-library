import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `export default function DropdownDemo() {
  return (
    <Dropdown>
      <DropdownTrigger>Open Menu</DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Settings</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}`;

export const dropdownMenuDoc: ComponentDoc = {
  slug: "dropdown-menu",
  title: "Dropdown Menu",
  description:
    "An overlay menu list that pops down from a button click. It handles complex layout features like cascading multi-level submenus, keyboard shortcut labels, and native page navigation routing.",

  installation: {
    command: "cyan add dropdown-menu",
    manual: [
      "Copy the dropdown primitive sub-files directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to render the right-facing nested submenu arrow graphics.",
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
} from "@/components/ui/dropdown-menu";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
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
      id: "dropdown-default",
      title: "Default Basic Dropdown",
      description: "A streamlined, lightweight popup overlay built for fast secondary actions.",
      previewKey: "dropdown-default",
      code: `import { 
  Dropdown, 
  DropdownTrigger, 
  DropdownContent, 
  DropdownItem 
} from "@/components/ui/dropdown-menu";

export default function DropdownDefaultDemo() {
  return (
    <div className="w-full max-w-xl flex justify-center mx-auto">
      <Dropdown>
        <DropdownTrigger>Open Menu</DropdownTrigger>
        <DropdownContent>
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
}`,
    },
    {
      id: "dropdown-standard",
      title: "Standard Configured Dropdown",
      description: "An advanced multi-tiered layout containing section text headers, horizontal division boundaries, hotkey shortcut blocks, and cascading side flyouts.",
      previewKey: "dropdown-standard",
      code: `import { 
  Dropdown, 
  DropdownTrigger, 
  DropdownContent, 
  DropdownLabel, 
  DropdownItem, 
  DropdownShortcut, 
  DropdownSeparator, 
  DropdownSub 
} from "@/components/ui/dropdown-menu";

export default function DropdownStandardDemo() {
  return (
    <div className="w-full max-w-xl flex justify-center mx-auto">
      <Dropdown>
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
      </Dropdown>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "DropdownItem.href",
      type: "string",
      description:
        "Passing a URL renders the item through the configured link component.",
    },
    {
      name: "Dropdown.linkComponent",
      type: "React.ElementType",
      defaultValue: '"a"',
      description:
        "Overrides the native anchor with a framework router adapter that accepts href.",
    },
    {
      name: "DropdownItem.onClick",
      type: "() => void",
      description:
        "The operations callback function executed right before the menu closes itself automatically.",
    },
    {
      name: "DropdownItem.disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Locks down the row option selection, turning it translucent visually, changing the cursor look, and filtering out incoming click events.",
    },
    {
      name: "DropdownSub.label",
      type: "string",
      description:
        "The row button text that acts as the entry hover point to pop out an accompanying side cascading submenu panel.",
    },
    {
      name: "DropdownTrigger.disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Deactivates the main launch button, preventing the menu block panel from dropping down or tracking visibility changes.",
    },
  ],
};
