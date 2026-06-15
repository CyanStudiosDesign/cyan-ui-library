import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Command>
  <CommandTrigger>Search Dashboard... (⌘K)</CommandTrigger>
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandGroup heading="Quick Access">
      <CommandItem keywords={["home", "main"]} onSelect={() => window.location.href = "/dashboard"}>
        Go to Dashboard
        <CommandShortcut>⌘D</CommandShortcut>
      </CommandItem>
      <CommandItem keywords={["account", "billing"]} onSelect={() => window.location.href = "/settings"}>
        Manage Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandEmpty>No workspace commands match your criteria.</CommandEmpty>
  </CommandList>
</Command>`;

const groupedActionsExampleCode = `<Command>
  <CommandTrigger>Open Actions Hub</CommandTrigger>
  <CommandInput placeholder="Filter productivity actions..." />
  <CommandList>
    <CommandGroup heading="System Commands">
      <CommandItem keywords={["new", "project", "create"]} onSelect={() => console.log("Creating project...")}>
        Create New Project
        <CommandShortcut>⌘N</CommandShortcut>
      </CommandItem>
      <CommandItem keywords={["export", "csv", "download"]} onSelect={() => console.log("Exporting logs...")}>
        Export Analytics Logs
        <CommandShortcut>⇧⌘E</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Danger Zone">
      <CommandItem disabled keywords={["delete", "destroy", "workspace"]}>
        Purge Entire Workspace
      </CommandItem>
    </CommandGroup>
    <CommandEmpty>No actions discovered.</CommandEmpty>
  </CommandList>
</Command>`;

const controlledBridgeExampleCode = `const ControlledPalette = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)} className="px-4 py-2 bg-primary text-white rounded-lg">
        Trigger Search Override
      </button>
      <Command open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search system overrides..." />
        <CommandList>
          <CommandItem keywords={["toggle", "dark", "theme"]} onSelect={() => console.log("Toggle Theme")}>
            Toggle Dark Mode
          </CommandItem>
        </CommandList>
      </Command>
    </div>
  );
};`;

export const commandMenuDoc: ComponentDoc = {
  slug: "command-menu",
  title: "Command",
  description:
    "A keyboard-first, highly responsive compound command palette modal layout with integrated keyword-filtering and instant global shortcut accessibility.",

  installation: {
    command: "cyan add command-menu",
    manual: [
      "Copy the command tracking files into your components/ui directory.",
      "Ensure lucide-react is configured in your project dependencies to supply standard search glass assets.",
    ],
  },

  usage: {
    importCode: `import {
  Command,
  CommandTrigger,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandShortcut,
  CommandSeparator,
} from "@/components/ui/command";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "uncontrolled-search",
      title: "Global Search Configuration",
      description: "An isolated out-of-the-box instance that configures its own tracking parameters and global (⌘K / Ctrl+K) keystroke listeners automatically.",
      previewKey: "command-uncontrolled",
      code: defaultExampleCode,
    },
    {
      id: "grouped-actions",
      title: "Organized Action Menus",
      description: "Demonstrates compound item categorization using CommandGroup wrappers and responsive hidden separators that clear themselves during query filtering.",
      previewKey: "command-actions",
      code: groupedActionsExampleCode,
    },
    {
      id: "controlled-bridge",
      title: "Programmatic Controlled Mode",
      description: "Bridges the modal state parameters to a external state hooks loop, useful for driving interaction boxes via general navbar links or layout blocks.",
      previewKey: "command-controlled",
      code: controlledBridgeExampleCode,
    },
  ],

  composition: {
  name: "Command",
  children: [
    { name: "CommandTrigger" },
    { name: "CommandInput" },
    { name: "CommandSeparator" },
    {
      name: "CommandList",
      children: [
        { name: "CommandEmpty" },
        {
          name: "CommandGroup",
          children: [
            {
              name: "CommandItem",
              children: [{ name: "CommandShortcut" }],
            },
            { name: "CommandItem" },
          ],
        },
      ],
    },
  ],
},

  props: [
    {
      name: "open",
      type: "boolean",
      description: "Toggles the central overlay system open state when linking interactions in explicit controlled execution structures.",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      description: "State change interceptor hook fired when click outside detections, esc criteria, or shortcut handlers execute changes.",
    },
    {
      name: "CommandItem.keywords",
      type: "string[]",
      defaultValue: "[]",
      description: "An array of secondary string terms integrated into the active evaluation string pool during user search executions.",
    },
    {
      name: "CommandItem.onSelect",
      type: "() => void",
      description: "Triggered execution logic block fired upon a valid row click, immediately resetting the context open loop afterward.",
    },
    {
      name: "CommandItem.disabled",
      type: "boolean",
      defaultValue: "false",
      description: "When active, drops pointer capture metrics, fades visibility targets, and blocks conditional click handlers.",
    },
    {
      name: "CommandGroup.heading",
      type: "string",
      description: "Optional descriptive section title copy. Hidden automatically whenever search criteria change filters are actively computed.",
    },
  ],
};