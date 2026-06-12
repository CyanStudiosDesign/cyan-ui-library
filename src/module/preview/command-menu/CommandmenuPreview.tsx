"use client";

import * as React from "react";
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

// --- Variant 1: Default Navigation Preview ---
export function CommandDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex">
      <Command>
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
    </div>
  );
}

// --- Variant 2: Actions Hub with Separator and Disabled Items ---
export function CommandActionsHubPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex">
      <Command>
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
      </Command>
    </div>
  );
}

// --- Variant 3: Controlled Modal Palette ---
export function CommandControlledPreview() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-4">
      <button 
        onClick={() => setOpen(true)} 
        className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
      >
        Trigger Search Override
      </button>
      <Command open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search system overrides..." />
        <CommandList>
          <CommandGroup heading="Overrides">
            <CommandItem keywords={["toggle", "dark", "theme"]} onSelect={() => console.log("Toggle Theme")}>
              Toggle Dark Mode
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}