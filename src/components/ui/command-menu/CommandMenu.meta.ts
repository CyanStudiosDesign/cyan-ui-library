import type { ComponentMeta } from "@/registry/types";

export const commandMenuMeta: ComponentMeta = {
  "slug": "command-menu",
  "title": "Command Menu",
  "category": "navigation",
  "description": "A smart command search bar popover that opens with a keyboard shortcut. It filters items instantly using extra search words and features cleanly divided shortcut menus.",
  "installation": {
    "command": "cyan add command-menu",
    "manual": [
      "Copy the command component files directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to display the loupe search glass icon."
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
    "importCode": "import {\n  Command,\n  CommandTrigger,\n  CommandInput,\n  CommandList,\n  CommandGroup,\n  CommandItem,\n  CommandEmpty,\n  CommandShortcut,\n  CommandSeparator,\n} from \"@/components/ui/command-menu\";",
    "exampleCode": "export default function CommandDemo() {\n  return (\n    <Command enableGlobalShortcut={true}>\n      <CommandTrigger>Search Dashboard... (⌘K)</CommandTrigger>\n      <CommandInput placeholder=\"Type a command or search...\" />\n      <CommandList>\n        <CommandGroup heading=\"Quick Access\">\n          <CommandItem keywords={[\"home\", \"main\"]} onSelect={() => window.location.href = \"/dashboard\"}>\n            Go to Dashboard\n            <CommandShortcut>⌘D</CommandShortcut>\n          </CommandItem>\n          <CommandItem keywords={[\"account\", \"billing\"]} onSelect={() => window.location.href = \"/settings\"}>\n            Manage Profile\n            <CommandShortcut>⌘P</CommandShortcut>\n          </CommandItem>\n        </CommandGroup>\n        <CommandEmpty>No workspace commands match your criteria.</CommandEmpty>\n      </CommandList>\n    </Command>\n  );\n}"
  },
  "composition": {
    "name": "Command",
    "children": [
      {
        "name": "CommandTrigger"
      },
      {
        "name": "CommandInput"
      },
      {
        "name": "CommandSeparator"
      },
      {
        "name": "CommandList",
        "children": [
          {
            "name": "CommandEmpty"
          },
          {
            "name": "CommandGroup",
            "children": [
              {
                "name": "CommandItem",
                "children": [
                  {
                    "name": "CommandShortcut"
                  }
                ]
              },
              {
                "name": "CommandItem"
              }
            ]
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "command-default",
      "title": "Master Command Menu",
      "description": "A comprehensive control panel organizing quick actions, navigation links, and preference configurations.",
      "demo": "CommandDefaultPreview",
      "code": "import {\n  Command,\n  CommandTrigger,\n  CommandInput,\n  CommandList,\n  CommandGroup,\n  CommandItem,\n  CommandShortcut,\n  CommandEmpty,\n  CommandSeparator,\n} from \"@/components/ui/command-menu\";\nimport {\n  Plus,\n  FileText,\n  Users,\n  Terminal,\n  LayoutDashboard,\n  User,\n  Folder,\n  MessageSquare,\n  CreditCard,\n  Settings,\n  Bell,\n  Shield,\n  Code2,\n  Moon,\n  Sun,\n  Monitor,\n  HelpCircle,\n  Mail,\n  Trash2,\n  LogOut\n} from \"lucide-react\";\n\nexport default function CommandDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-xl justify-center flex mx-auto\">\n      <Command enableGlobalShortcut>\n        <CommandTrigger className=\"flex gap-1\">\n          <span>Open Palette</span>\n        </CommandTrigger>\n        <CommandInput placeholder=\"Type a command or search settings...\" />\n     \n        <CommandList>\n          <CommandSeparator alwaysVisible />\n          <CommandEmpty>No actions or pages found...</CommandEmpty>\n\n          <CommandGroup heading=\"Quick Actions\">\n            <CommandItem keywords={[\"new\", \"add\", \"make\", \"create\"]}>\n              <Plus className=\"h-4 w-4\" />\n              <span>Create New Project</span>\n              <CommandShortcut>⌘N</CommandShortcut>\n            </CommandItem>\n            <CommandItem keywords={[\"file\", \"document\", \"scratchpad\"]}>\n              <FileText className=\"h-4 w-4\" />\n              <span>Create New File</span>\n              <CommandShortcut>⌘T</CommandShortcut>\n            </CommandItem>\n            <CommandItem keywords={[\"add\", \"collaborator\", \"share\"]}>\n              <Users className=\"h-4 w-4\" />\n              <span>Invite Team Member</span>\n              <CommandShortcut>⌘I</CommandShortcut>\n            </CommandItem>\n          </CommandGroup>\n\n          <CommandSeparator />\n\n          <CommandGroup heading=\"Navigation\">\n            <CommandItem keywords={[\"home\", \"root\", \"analytics\"]}>\n              <LayoutDashboard className=\"h-4 w-4\" />\n              <span>Go to Dashboard</span>\n              <CommandShortcut>⌘D</CommandShortcut>\n            </CommandItem>\n            <CommandItem keywords={[\"account\", \"me\", \"bio\"]}>\n              <User className=\"h-4 w-4\" />\n              <span>Go to Profile</span>\n            </CommandItem>\n          </CommandGroup>\n        </CommandList>\n      </Command>\n    </div>\n  );\n}"
    },
    {
      "id": "command-actions-hub",
      "title": "Productivity Actions Hub",
      "description": "An administrative layout centered around utility triggers, database backups, and data stream exports.",
      "demo": "CommandActionsHubPreview",
      "code": "import {\n  Command,\n  CommandTrigger,\n  CommandInput,\n  CommandList,\n  CommandGroup,\n  CommandItem,\n  CommandShortcut,\n  CommandEmpty,\n  CommandSeparator,\n} from \"@/components/ui/command-menu\";\nimport { Download, Database, Lightbulb, AlertTriangle, Sparkles } from \"lucide-react\";\n\nexport default function CommandActionsHubDemo() {\n  return (\n    <div className=\"w-full max-w-xl justify-center flex mx-auto\">\n      <Command>\n        <CommandTrigger className=\"flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors\">\n          <Sparkles className=\"h-4 w-4 text-primary\" />\n          <span>Open Actions Hub</span>\n        </CommandTrigger>\n        <CommandInput placeholder=\"Filter productivity pipelines...\" />\n\n        <CommandList>\n          <CommandSeparator alwaysVisible />\n          <CommandEmpty>No analytical automated actions available.</CommandEmpty>\n          \n          <CommandGroup heading=\"Data Exports\">\n            <CommandItem keywords={[\"export\", \"csv\", \"excel\"]} onSelect={() => console.log(\"Exporting CSV...\")}>\n              <Download className=\"h-4 w-4\" />\n              <span>Generate CSV Report</span>\n              <CommandShortcut>⌥⇧E</CommandShortcut>\n            </CommandItem>\n            <CommandItem keywords={[\"backup\", \"json\", \"dump\"]} onSelect={() => console.log(\"Backing up...\")}>\n              <Database className=\"h-4 w-4\" />\n              <span>Backup Database Snapshot</span>\n            </CommandItem>\n          </CommandGroup>\n\n          <CommandSeparator />\n\n          <CommandGroup heading=\"AI Automation\">\n            <CommandItem keywords={[\"ai\", \"insights\"]} onSelect={() => console.log(\"Running AI...\")}>\n              <Lightbulb className=\"h-4 w-4 text-amber-500\" />\n              <span>Analyze Workspace Bottlenecks</span>\n            </CommandItem>\n          </CommandGroup>\n        </CommandList>\n      </Command>\n    </div>\n  );\n}"
    },
    {
      "id": "command-controlled",
      "title": "Controlled Override Selector",
      "description": "A state-driven layout example demonstrating visibility control using custom outer trigger buttons.",
      "demo": "CommandControlledPreview",
      "code": "import * as React from \"react\";\nimport {\n  Command,\n  CommandInput,\n  CommandList,\n  CommandGroup,\n  CommandItem,\n  CommandEmpty,\n  CommandSeparator,\n} from \"@/components/ui/command-menu\";\nimport { Search, Eye, Sliders } from \"lucide-react\";\n\nexport default function CommandControlledDemo() {\n  const [open, setOpen] = React.useState(false);\n\n  return (\n    <div className=\"w-full max-w-xl flex flex-col items-center gap-4 mx-auto\">\n      <button\n        onClick={() => setOpen(true)}\n        className=\"px-4 py-2 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2\"\n      >\n        <Search className=\"h-4 w-4\" />\n        Trigger Search Override Panel\n      </button>\n\n      <Command open={open} onOpenChange={setOpen}>\n        <CommandInput placeholder=\"Search developer overrides...\" />\n        \n        <CommandList>\n          <CommandSeparator alwaysVisible />\n          <CommandEmpty>No advanced toggles discovered.</CommandEmpty>\n          \n          <CommandGroup heading=\"Feature Flag Testing Configuration\">\n            <CommandItem keywords={[\"toggle\", \"beta\"]} onSelect={() => console.log(\"Beta Toggled\")}>\n              <Eye className=\"h-4 w-4\" />\n              <span>Enable Experimental UI Blocks</span>\n            </CommandItem>\n            <CommandItem keywords={[\"mock\", \"latency\"]} onSelect={() => console.log(\"Latency Overridden\")}>\n              <Sliders className=\"h-4 w-4\" />\n              <span>Simulate 3G Network Throttling</span>\n            </CommandItem>\n          </CommandGroup>\n        </CommandList>\n      </Command>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Manually forces the command search modal panel overlay to open or close when tying visibility to custom state triggers."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "description": "A callback event function that signals when the menu wants to close (like clicking outside the popup frame or tapping the Escape key)."
    },
    {
      "name": "enableGlobalShortcut",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When turned on, activates a global keyboard listener so users can hit Cmd+K or Ctrl+K anywhere on the page to toggle the modal."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Adds custom classes to the command panel so projects can adjust width, surface, or border treatment without editing component internals."
    },
    {
      "name": "overlayClassName",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Adds custom classes to the full-screen overlay behind the command panel."
    },
    {
      "name": "CommandItem.keywords",
      "type": "string[]",
      "defaultValue": "[]",
      "description": "Extra hidden lookup words associated with an option row. For example, adding 'home' enables typing 'home' to quickly find a row named 'Dashboard'."
    },
    {
      "name": "CommandItem.value",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Plain text used for filtering when a command item has rich JSX content."
    },
    {
      "name": "CommandItem.icon",
      "type": "React.ReactNode",
      "defaultValue": "undefined",
      "description": "Optional icon rendered in the standard item icon slot."
    },
    {
      "name": "CommandItem.shortcut",
      "type": "React.ReactNode",
      "defaultValue": "undefined",
      "description": "Optional shortcut label rendered at the end of the item."
    },
    {
      "name": "CommandItem.onSelect",
      "type": "() => void",
      "description": "The custom operation function that executes immediately when a user clicks or taps that row item."
    },
    {
      "name": "CommandItem.disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Locks down the row button, graying it out visually, turning off hover states, and blocking mouse selection clicks."
    },
    {
      "name": "CommandGroup.heading",
      "type": "string",
      "description": "The category title string text written in small capital letters directly above a block group of choices. It hides automatically while filtering."
    }
  ]
};
