import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function CommandDemo() {
  return (
    <Command enableGlobalShortcut={true}>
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
    </Command>
  );
}`;

export const commandMenuDoc: ComponentDoc = {
  slug: "command-menu",
  title: "Command Menu",
  description:
    "A smart command search bar popover that opens with a keyboard shortcut. It filters items instantly using extra search words and features cleanly divided shortcut menus.",

  installation: {
    command: "cyan add command-menu",
    manual: [
      "Copy the command component files directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to display the loupe search glass icon.",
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
} from "@/components/ui/command-menu/CommandMenu";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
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

  examples: [
    {
      id: "command-default",
      title: "Master Command Menu",
      description: "A comprehensive control panel organizing quick actions, navigation links, and preference configurations.",
      previewKey: "command-default",
      code: `import {
  Command,
  CommandTrigger,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandEmpty,
  CommandSeparator,
} from "@/components/ui/command-menu/CommandMenu";
import {
  Plus,
  FileText,
  Users,
  Terminal,
  LayoutDashboard,
  User,
  Folder,
  MessageSquare,
  CreditCard,
  Settings,
  Bell,
  Shield,
  Code2,
  Moon,
  Sun,
  Monitor,
  HelpCircle,
  Mail,
  Trash2,
  LogOut
} from "lucide-react";

export default function CommandDefaultDemo() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Command enableGlobalShortcut>
        <CommandTrigger className="flex gap-1">
          <span>Open Palette</span>
        </CommandTrigger>
        <CommandInput placeholder="Type a command or search settings..." />
     
        <CommandList>
          <CommandSeparator alwaysVisible />
          <CommandEmpty>No actions or pages found...</CommandEmpty>

          <CommandGroup heading="Quick Actions">
            <CommandItem keywords={["new", "add", "make", "create"]}>
              <Plus className="h-4 w-4" />
              <span>Create New Project</span>
              <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem keywords={["file", "document", "scratchpad"]}>
              <FileText className="h-4 w-4" />
              <span>Create New File</span>
              <CommandShortcut>⌘T</CommandShortcut>
            </CommandItem>
            <CommandItem keywords={["add", "collaborator", "share"]}>
              <Users className="h-4 w-4" />
              <span>Invite Team Member</span>
              <CommandShortcut>⌘I</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Navigation">
            <CommandItem keywords={["home", "root", "analytics"]}>
              <LayoutDashboard className="h-4 w-4" />
              <span>Go to Dashboard</span>
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
            <CommandItem keywords={["account", "me", "bio"]}>
              <User className="h-4 w-4" />
              <span>Go to Profile</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}`,
    },
    {
      id: "command-actions-hub",
      title: "Productivity Actions Hub",
      description: "An administrative layout centered around utility triggers, database backups, and data stream exports.",
      previewKey: "command-actions-hub",
      code: `import {
  Command,
  CommandTrigger,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandEmpty,
  CommandSeparator,
} from "@/components/ui/command-menu/CommandMenu";
import { Download, Database, Lightbulb, AlertTriangle, Sparkles } from "lucide-react";

export default function CommandActionsHubDemo() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Command>
        <CommandTrigger className="flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>Open Actions Hub</span>
        </CommandTrigger>
        <CommandInput placeholder="Filter productivity pipelines..." />

        <CommandList>
          <CommandSeparator alwaysVisible />
          <CommandEmpty>No analytical automated actions available.</CommandEmpty>
          
          <CommandGroup heading="Data Exports">
            <CommandItem keywords={["export", "csv", "excel"]} onSelect={() => console.log("Exporting CSV...")}>
              <Download className="h-4 w-4" />
              <span>Generate CSV Report</span>
              <CommandShortcut>⌥⇧E</CommandShortcut>
            </CommandItem>
            <CommandItem keywords={["backup", "json", "dump"]} onSelect={() => console.log("Backing up...")}>
              <Database className="h-4 w-4" />
              <span>Backup Database Snapshot</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="AI Automation">
            <CommandItem keywords={["ai", "insights"]} onSelect={() => console.log("Running AI...")}>
              <Lightbulb className="h-4 w-4 text-amber-500" />
              <span>Analyze Workspace Bottlenecks</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}`,
    },
    {
      id: "command-controlled",
      title: "Controlled Override Selector",
      description: "A state-driven layout example demonstrating visibility control using custom outer trigger buttons.",
      previewKey: "command-controlled",
      code: `import * as React from "react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandSeparator,
} from "@/components/ui/command-menu/CommandMenu";
import { Search, Eye, Sliders } from "lucide-react";

export default function CommandControlledDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-4 mx-auto">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
      >
        <Search className="h-4 w-4" />
        Trigger Search Override Panel
      </button>

      <Command open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search developer overrides..." />
        
        <CommandList>
          <CommandSeparator alwaysVisible />
          <CommandEmpty>No advanced toggles discovered.</CommandEmpty>
          
          <CommandGroup heading="Feature Flag Testing Configuration">
            <CommandItem keywords={["toggle", "beta"]} onSelect={() => console.log("Beta Toggled")}>
              <Eye className="h-4 w-4" />
              <span>Enable Experimental UI Blocks</span>
            </CommandItem>
            <CommandItem keywords={["mock", "latency"]} onSelect={() => console.log("Latency Overridden")}>
              <Sliders className="h-4 w-4" />
              <span>Simulate 3G Network Throttling</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "open",
      type: "boolean",
      description:
        "Manually forces the command search modal panel overlay to open or close when tying visibility to custom state triggers.",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      description:
        "A callback event function that signals when the menu wants to close (like clicking outside the popup frame or tapping the Escape key).",
    },
    {
      name: "enableGlobalShortcut",
      type: "boolean",
      defaultValue: "false",
      description:
        "When turned on, activates a global keyboard listener so users can hit Cmd+K or Ctrl+K anywhere on the page to toggle the modal.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Adds custom classes to the command panel so projects can adjust width, surface, or border treatment without editing component internals.",
    },
    {
      name: "overlayClassName",
      type: "string",
      defaultValue: "undefined",
      description:
        "Adds custom classes to the full-screen overlay behind the command panel.",
    },
    {
      name: "CommandItem.keywords",
      type: "string[]",
      defaultValue: "[]",
      description:
        "Extra hidden lookup words associated with an option row. For example, adding 'home' enables typing 'home' to quickly find a row named 'Dashboard'.",
    },
    {
      name: "CommandItem.value",
      type: "string",
      defaultValue: "undefined",
      description:
        "Plain text used for filtering when a command item has rich JSX content.",
    },
    {
      name: "CommandItem.icon",
      type: "React.ReactNode",
      defaultValue: "undefined",
      description:
        "Optional icon rendered in the standard item icon slot.",
    },
    {
      name: "CommandItem.shortcut",
      type: "React.ReactNode",
      defaultValue: "undefined",
      description:
        "Optional shortcut label rendered at the end of the item.",
    },
    {
      name: "CommandItem.onSelect",
      type: "() => void",
      description:
        "The custom operation function that executes immediately when a user clicks or taps that row item.",
    },
    {
      name: "CommandItem.disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Locks down the row button, graying it out visually, turning off hover states, and blocking mouse selection clicks.",
    },
    {
      name: "CommandGroup.heading",
      type: "string",
      description:
        "The category title string text written in small capital letters directly above a block group of choices. It hides automatically while filtering.",
    },
  ],
};
