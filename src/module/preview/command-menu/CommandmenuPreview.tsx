"use client";

import * as React from "react";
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
  LogOut,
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

function Spinner({ size, thickness, color }: { size: string; thickness: string; color: string }) {
  return <div className="animate-spin rounded-full border-2 border-t-transparent border-gray-400 h-4 w-4" />;
}

// --- Variant 1: Default Master Command Menu (No Keyboard Listeners) ---
export function CommandDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Command enableGlobalShortcut>
        <CommandTrigger className="flex gap-1">
          <Spinner size="sm" thickness="lg" color="gray" />
          <span>Click Me</span>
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

            <CommandItem keywords={["add", "collaborator", "share", "add member"]}>
              <Users className="h-4 w-4" />
              <span>Invite Team Member</span>
              <CommandShortcut>⌘I</CommandShortcut>
            </CommandItem>

            <CommandItem keywords={["console", "logs", "developer", "shell"]}>
              <Terminal className="h-4 w-4" />
              <span>Toggle Developer Console</span>
              <CommandShortcut>⌘`</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Navigation">
            <CommandItem keywords={["home", "root", "analytics", "overview"]}>
              <LayoutDashboard className="h-4 w-4" />
              <span>Go to Dashboard</span>
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>

            <CommandItem keywords={["hello", "account", "me", "avatar", "bio"]}>
              <User className="h-4 w-4" />
              <span>Go to Profile</span>
            </CommandItem>

            <CommandItem keywords={["projects", "work", "repositories", "repos"]}>
              <Folder className="h-4 w-4" />
              <span>View All Projects</span>
            </CommandItem>

            <CommandItem keywords={["inbox", "messages", "chat", "dm", "slack"]}>
              <MessageSquare className="h-4 w-4" />
              <span>Open Messages</span>
            </CommandItem>

            <CommandItem keywords={["billing", "invoice", "plans", "pricing", "card"]}>
              <CreditCard className="h-4 w-4" />
              <span>Billing & Subscriptions</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Settings & Configuration">
            <CommandItem keywords={["preferences", "options", "admin", "config"]}>
              <Settings className="h-4 w-4" />
              <span>System Settings</span>
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>

            <CommandItem keywords={["alerts", "mentions", "emails", "pings", "sounds"]}>
              <Bell className="h-4 w-4" />
              <span>Notification Settings</span>
            </CommandItem>

            <CommandItem keywords={["privacy", "password", "auth", "two factor", "2fa"]}>
              <Shield className="h-4 w-4" />
              <span>Security & Privacy</span>
            </CommandItem>

            <CommandItem keywords={["tokens", "webhooks", "dev", "secrets", "credentials"]}>
              <Code2 className="h-4 w-4" />
              <span>Developer API Keys</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Theme Preferences">
            <CommandItem keywords={["dark", "night", "black", "midnight"]}>
              <Moon className="h-4 w-4" />
              <span>Switch to Dark Mode</span>
            </CommandItem>

            <CommandItem keywords={["light", "day", "white", "bright"]}>
              <Sun className="h-4 w-4" />
              <span>Switch to Light Mode</span>
            </CommandItem>

            <CommandItem keywords={["system", "auto", "default", "os", "sync"]}>
              <Monitor className="h-4 w-4" />
              <span>Sync with System Theme</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Support & Account">
            <CommandItem keywords={["docs", "faq", "help", "guide", "tutorial"]}>
              <HelpCircle className="h-4 w-4" />
              <span>Documentation & Help</span>
            </CommandItem>

            <CommandItem keywords={["email", "contact", "ticket", "issue", "bug"]}>
              <Mail className="h-4 w-4" />
              <span>Contact Support Team</span>
            </CommandItem>

            <CommandItem keywords={["cache", "reset", "clear", "wipe", "flush"]}>
              <Trash2 className="h-4 w-4" />
              <span>Clear Application Cache</span>
            </CommandItem>

            <CommandItem keywords={["signout", "exit", "logout", "leave"]}>
              <LogOut className="h-4 w-4 text-destructive" />
              <span className="text-destructive">Log Out Account</span>
              <CommandShortcut>⇧⌘Q</CommandShortcut>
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