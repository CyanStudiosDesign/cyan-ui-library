"use client";

import * as React from "react";
import {
  Plus,
  Blocks,
  Box,
  Globe2,
  Sparkles,
  Search,
  Download,
  AlertTriangle,
  Lightbulb,
  Eye,
  Sliders,
  Database
} from "lucide-react";
import {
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

function Spinner() {
  return <div className="animate-spin rounded-full border-2 border-t-transparent border-gray-400 h-4 w-4" />;
}

// --- Variant 1: Default Master Command Menu (No Keyboard Listeners) ---
export function CommandDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Command enableGlobalShortcut>
        <CommandTrigger className="flex gap-1">
          <Spinner />
          <span>Click Me</span>
        </CommandTrigger>
        <CommandInput placeholder="Search..." />
     
        <CommandList>
          <CommandSeparator alwaysVisible />

          <CommandEmpty>No actions or pages found...</CommandEmpty>

          <CommandGroup heading="Plugins">
            <CommandItem keywords={["browse", "all", "plugins"]}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-info text-fg-inverse">
                <Sparkles className="h-4 w-4" />
              </span>
              <span>Browse All...</span>
            </CommandItem>

            <CommandItem
              className="bg-subtle text-fg"
              keywords={["workshop", "launch"]}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-inverse text-fg-inverse">
                <Box className="h-4 w-4" />
              </span>
              <span>Workshop</span>
              <CommandShortcut>↩ to Launch</CommandShortcut>
            </CommandItem>

            <CommandItem keywords={["google", "sheets", "spreadsheet"]}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-success text-fg-inverse">
                <Database className="h-4 w-4" />
              </span>
              <span>Google Sheets</span>
            </CommandItem>

            <CommandItem keywords={["dither", "image", "pattern"]}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-warning text-fg-inverse">
                <Blocks className="h-4 w-4" />
              </span>
              <span>Dither</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Project">
            <CommandItem keywords={["create", "web", "page"]}>
              <Plus className="text-fg-subtle" />
              <span>Create Web Page...</span>
            </CommandItem>

            <CommandItem keywords={["create", "component"]}>
              <Plus className="text-fg-subtle" />
              <span>Create Component...</span>
            </CommandItem>

            <CommandItem keywords={["publish", "website", "deploy"]}>
              <Globe2 className="text-fg-subtle" />
              <span>Publish Website</span>
              <CommandShortcut>⌘ ⇧ P</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

// --- Variant 2: Productivity Actions Hub Menu (No Keyboard Listeners) ---
export function CommandActionsHubPreview() {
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
            <CommandItem keywords={["export", "csv", "excel", "download"]} onSelect={() => console.log("Exporting CSV...")}>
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
            <CommandItem keywords={["ai", "insights", "copilot", "suggest"]} onSelect={() => console.log("Running AI...")}>
              <Lightbulb className="h-4 w-4 text-amber-500" />
              <span>Analyze Workspace Bottlenecks</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Danger Zone Operations">
            <CommandItem disabled keywords={["delete", "purge", "destroy", "wipe"]}>
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span>Hard Reset Clusters</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

// --- Variant 3: Controlled Feature Override Selector (No Keyboard Listeners) ---
export function CommandControlledPreview() {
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
            <CommandItem keywords={["toggle", "beta", "experimental"]} onSelect={() => console.log("Beta Toggled")}>
              <Eye className="h-4 w-4" />
              <span>Enable Experimental UI Blocks</span>
            </CommandItem>
            <CommandItem keywords={["mock", "latency", "slow", "network"]} onSelect={() => console.log("Latency Overridden")}>
              <Sliders className="h-4 w-4" />
              <span>Simulate 3G Network Throttling</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function CommandLayoutsActionsPreview() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Global Search Box</span>
        <Command enableGlobalShortcut={true}>
          <CommandTrigger>Search Menu... (⌘K)</CommandTrigger>
          <CommandInput placeholder="Type to filter rows..." />
          <CommandList>
            <CommandGroup heading="Quick Access">
              <CommandItem keywords={["home", "main"]} onSelect={() => console.log("Home")}>
                Go to Dashboard
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandEmpty>No matching answers found.</CommandEmpty>
          </CommandList>
        </Command>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Organized Action Categories</span>
        <Command>
          <CommandTrigger>Open Actions Hub</CommandTrigger>
          <CommandInput placeholder="Filter productivity actions..." />
          <CommandList>
            <CommandGroup heading="System Commands">
              <CommandItem keywords={["new", "create"]} onSelect={() => console.log("Create")}>
                Create New Project
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Danger Zone">
              <CommandItem disabled keywords={["delete", "purge"]}>
                Purge Entire Workspace
              </CommandItem>
            </CommandGroup>
            <CommandEmpty>No actions discovered.</CommandEmpty>
          </CommandList>
        </Command>
      </div>
    </div>
  );
}
