// src/preview/registry.tsx
// ─────────────────────────────────────────────────────────────
// To add a new component to the preview:
// 1. Import it below
// 2. Add an entry to the `registry` array
// That's it.
// ─────────────────────────────────────────────────────────────

import React from "react";
import { Resizable } from "@/components/ui/resizable";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ReactNode } from "react";
import ScrollArea from "@/components/ui/scrollArea/ScrollArea";
import Tooltip from "@/components/ui/tooltip/tooltip";
import { Separator } from "@/components/ui/separator/Separator";

import { Text } from "@/components/ui/typography/Typography";

import { Select, SelectGroup, SelectItem } from "@/components/ui/select";
import DialogUi from "@/components/ui/dialog/DialogUi";
import AvatarProfile from "@/components/ui/avatar/AvatarProfile";
import ToastVisibility from "@/components/ui/toast/ToastVisibility";
import Container from "../components/ui/input-otp/Container";

import Spinner from "@/components/ui/spinner/Spinner";
import {
  Loader2,
  RefreshCw,
  RotateCw,
  Compass,
  Disc,
  Loader,
  Settings,
  Sun,
  HelpCircle,
  CircleDot,
  Link,
} from "lucide-react";

// Drop Down Menu
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownShortcut,
  DropdownSub,
  DropdownTrigger,
} from "@/components/ui/dropdown-menu/DropDownMenu";

import { FolderIcon, HomeIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  BreadcrumbPage,
} from "@/components/ui/breadcrumbs/BreadCrumbs";

// Command-Menu
import {
  Command,
  CommandTrigger,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandShortcut,
  CommandSeparator,
} from "@/components/ui/command-menu/CommandMenu";

// Card Component
import {
  Card,
  CardHeader,
  CardTitle,
  CardMedia,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card/Card";
import { Calendar } from "@/components/ui/calendar/Calendar";

// Chart Component
import {
  ChartContainer,
  BarChart,
  Bar,
  ChartTooltip,
} from "@/components/ui/chart/Chart";

// Chart Data
const chartData = [
  { label: "January", desktop: 186, mobile: 80 },
  { label: "February", desktop: 305, mobile: 200 },
  { label: "March", desktop: 237, mobile: 120 },
  { label: "April", desktop: 73, mobile: 190 },
  { label: "May", desktop: 209, mobile: 130 },
];

const chart1Data = [
  { label: "Jan", sales: 4500 },
  { label: "Feb", sales: 5900 },
  { label: "Mar", sales: 7100 },
  { label: "Apr", sales: 3200 },
  { label: "May", sales: 8400 },
  { label: "May", sales: 3000 },
  { label: "May", sales: 9000 },
  { label: "May", sales: 7800 },
  { label: "May", sales: 7100 },
  { label: "May", sales: 5500 },
];

import {
  User,
  Plus,
  Monitor,
  Moon,
  LayoutDashboard,
  Folder,
  FileText,
  CreditCard,
  Bell,
  Shield,
  LogOut,
  Mail,
  MessageSquare,
  Users,
  Terminal,
  Code2,
  Trash2,
} from "lucide-react";

// Carousel Component
import { Carousel } from "@/components/ui/carousel/Carousel";

// Carousel Data
const profiles = [
  {
    name: "Adeel Mohammed",
    role: "Lead QA Architect",
    init: "AM",
    quote: "Saved our modular sprint cycles over two weeks cleanly.",
  },
  {
    name: "Sarah Jenkins",
    role: "Product Designer",
    init: "SJ",
    quote: "The absolute clean layout speeded up our asset prototyping.",
  },
  {
    name: "Chen Wei",
    role: "Fullstack Engineer",
    init: "CW",
    quote: "Zero dependencies means our bundle size dropped significantly.",
  },
  {
    name: "Elena Rostova",
    role: "DevOps Engineer",
    init: "ER",
    quote: "Hydration matches and client side transitions are rock solid.",
  },
  {
    name: "Marcus Vance",
    role: "UI/UX Consultant",
    init: "MV",
    quote: "The LERP spring physics feels incredibly premium on mobile.",
  },
  {
    name: "Aisha Rahman",
    role: "Frontend Developer",
    init: "AR",
    quote: "Custom stride configuration solved our grid scroll roadblocks.",
  },
  {
    name: "Liam O'Connor",
    role: "Engineering VP",
    init: "LO",
    quote: "Drastically simplified our internal dashboard components library.",
  },
  {
    name: "Clara Tanaka",
    role: "Scrum Master",
    init: "CT",
    quote: "Sprint velocities spiked once we componentized this layout.",
  },
  {
    name: "David Miller",
    role: "Security Engineer",
    init: "DM",
    quote:
      "Clean internal props architecture with completely zero vulnerabilities.",
  },
  {
    name: "Sofia Bianchi",
    role: "Creative Director",
    init: "SB",
    quote: "Adapts beautiful padding controls to fit asymmetrical designs.",
  },
];

const dummySlides = profiles.map((user, index) => (
  <Card
    key={index}
    size="md"
    variant="ghost"
    className="bg-linear-to-b from-slate-50 to-slate-100/50 border border-slate-200/60 shadow-sm rounded-2xl h-full flex flex-col justify-between"
  >
    <CardHeader className="pb-2">
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center text-xs border border-slate-200 shadow-sm shrink-0">
          {user.init}
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-slate-900 truncate leading-tight">
            {user.name}
          </h4>
          <p className="text-[11px] text-slate-500 truncate">{user.role}</p>
        </div>
      </div>
    </CardHeader>

    <CardContent className="pt-1">
      <blockquote className="text-xs text-slate-700 italic font-medium leading-relaxed before:content-['“'] after:content-['”'] before:text-slate-300 before:font-serif">
        {user.quote}
      </blockquote>
    </CardContent>
  </Card>
));

// Range Slider Component
import {
  RangeSlider,
  RangeSliderContent,
  RangeSliderThumb,
} from "@/components/ui/range-slider/RangeSlider";

// Badge Component
import Badge from "@/components/ui/badge/Badge";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  Sparkles,
  Flame,
  Heart,
  Lock,
  Clock,
} from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox/CheckBox";

import { Textarea } from "@/components/ui/text-area/Textarea";
import { Input } from "@/components/ui/input-group/Inputgroup";
import { FieldLabel } from "@/components/ui/field-label/Fieldlabel";
import Sidebar from "@/components/ui/sidebar/Sidebar";
import { SidebarProvider } from "@/components/ui/provider/SidebarProvider";
import { ProgressDemo } from "@/components/ui/progress/ProgressDemo";
import TableDemo from "@/components/blocks/table/TableDemo";

import { AspectRatio } from "@/components/ui/aspect-ratio/AspectRatio";
import { Rating } from "@/components/ui/rating";
import { InputNumber } from "@/components/ui/input-number/InputNumber";

// ── Import your components here ──
// import { Button } from "@/components/ui/Button/Button"
// import { Badge }  from "@/components/ui/Badge/Badge"
// import { Alert }  from "@/components/ui/Alert/Alert"

const fruits = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Grapes",
  "Watermelon",
];
import Alert, {
  AlertAction,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert/Alert";
import { Skeleton } from "@/components/ui/skeleton/skeleton";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet/sheet";
import TabsDemo from "@/components/blocks/tabs/TabsDemo";
import Pagination from "@/components/ui/pagination/Pagination";
import PaginationDemo from "@/components/ui/pagination/PaginationDemo";
import Timeline from "@/components/ui/timeline/Timeline";
import TimelineItem from "@/components/ui/timeline/TimelineItem";
import { Button } from "@/components/ui/buttons/Buttons";
import NavigationMenu from "@/components/ui/navigationMenu/NavigationMenu";
import Marquee from "@/components/ui/marquee/Marquee";
import TreeView, {
  TreeFolder,
  TreeItem,
} from "@/components/ui/tree-view/TreeView";
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuContent,
} from "@/components/ui/contextmenu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible/Collapsible";

export interface ComponentEntry {
  id: string; // unique slug, used in URL
  name: string; // display name in sidebar
  category: string; // groups components in sidebar
  preview: ReactNode; // what renders in the main area
}

import Toggle from "@/components/ui/toggle/Toggle";
import { Bookmark, Star, Circle, Apple } from "lucide-react";
import Switch from "@/components/ui/switch/Switch";
import Password from "@/components/ui/password/Password";
import { cn } from "@/lib/utils";
import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer";

export const registry: ComponentEntry[] = [
  // ── UI ──────────────────────────────────────────────────────

  //----------------------------Accordion-----------------------------
  {
    id: "accordion",
    name: "Accordion",
    category: "UI",
    preview: (
      <div className="max-w-xl flex gap-2 flex-col">
        <Accordion defaultValue="shipping" type="single">
          <AccordionItem value="shipping">
            <AccordionTrigger>How does shipping work?</AccordionTrigger>
            <AccordionContent>
              Orders are packed within 24 hours and include tracking once they
              leave the warehouse.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="returns">
            <AccordionTrigger>Can I return an item?</AccordionTrigger>
            <AccordionContent>
              Yes. Unused items can be returned within 30 days with the original
              receipt.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="support">
            <AccordionTrigger>Where can I get support?</AccordionTrigger>
            <AccordionContent>
              Contact the support team from your account page and we will help
              you out.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Accordion type="multiple" defaultValue="shipping">
          <AccordionItem value="shipping">
            <AccordionTrigger>How does shipping work?</AccordionTrigger>
            <AccordionContent>
              Orders are packed within 24 hours and include tracking once they
              leave the warehouse.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="returns">
            <AccordionTrigger>Can I return an item?</AccordionTrigger>
            <AccordionContent>
              Yes. Unused items can be returned within 30 days with the original
              receipt.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="support">
            <AccordionTrigger>Where can I get support?</AccordionTrigger>
            <AccordionContent>
              Contact the support team from your account page and we will help
              you out.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
  },

  //-------------------------------Button-------------------------------
  {
    id: "button",
    name: "Button",
    category: "UI",
    preview: (
      <div className="flex max-w-3xl flex-col gap-6">
        <div className="space-y-2">
          <h2 className="text-lg font-medium leading-tight text-fg">
            Button Variants
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="subtle">Subtle</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="info">Info</Button>
            <Button variant="success">Success</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-medium leading-tight text-fg">
            Button Sizes
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="icon">+</Button>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-medium leading-tight text-fg">
            Disabled
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Button disabled>Primary</Button>
            <Button variant="outline" disabled>
              Outline
            </Button>
            <Button variant="danger" disabled>
              Danger
            </Button>
          </div>
        </div>
      </div>
    ),
  },

  //-------------------------------Tree View-------------------------------
  {
    id: "tree-view",
    name: "Tree View",
    category: "UI",
    preview: (
      <div className="max-w-xl">
        <TreeView label="my-app-2" defaultOpenIds={["my-app-2"]}>
          <TreeFolder label="src">
            <TreeFolder label="app">
              <TreeItem label="layout.tsx" />
              <TreeItem label="page.tsx" />
              <TreeItem label="globals.css" />

              <TreeFolder label="dev">
                <TreeFolder label="sandbox">
                  <TreeItem label="page.tsx" />
                </TreeFolder>

                <TreeFolder label="preview">
                  <TreeItem label="page.tsx" />
                </TreeFolder>

                <TreeFolder label="docs">
                  <TreeItem label="page.tsx" />
                  <TreeItem label="docs.css" />
                </TreeFolder>
              </TreeFolder>
            </TreeFolder>

            <TreeFolder label="components">
              <TreeFolder label="ui">
                <TreeFolder label="tree-view">
                  <TreeItem label="TreeView.tsx" />
                </TreeFolder>

                <TreeFolder label="accordion">
                  <TreeItem label="Accordion.tsx" />
                  <TreeItem label="AccordionItem.tsx" />
                  <TreeItem label="AccordionTrigger.tsx" />
                  <TreeItem label="AccordionContent.tsx" />
                </TreeFolder>

                <TreeFolder label="buttons">
                  <TreeItem label="Buttons.tsx" />
                  <TreeItem label="readme.md" />
                </TreeFolder>
              </TreeFolder>

              <TreeFolder label="blocks">
                <TreeFolder label="tabs">
                  <TreeItem label="Tabs.tsx" />
                  <TreeItem label="TabsList.tsx" />
                  <TreeItem label="TabsTrigger.tsx" />
                  <TreeItem label="TabsContent.tsx" />
                </TreeFolder>

                <TreeFolder label="table">
                  <TreeItem label="Table.tsx" />
                  <TreeItem label="TableRow.tsx" />
                  <TreeItem label="TableCell.tsx" />
                </TreeFolder>
              </TreeFolder>
            </TreeFolder>

            <TreeFolder label="lib">
              <TreeItem label="utils.ts" />
            </TreeFolder>

            <TreeFolder label="preview">
              <TreeItem label="registry.tsx" />
            </TreeFolder>
          </TreeFolder>

          <TreeFolder label="public">
            <TreeItem label="studio.jpg" />
            <TreeFolder label="testimonial-images">
              <TreeItem label="Woman1.jpg" />
              <TreeItem label="Woman2.jpg" />
              <TreeItem label="Woman3.jpeg" />
            </TreeFolder>
          </TreeFolder>

          <TreeItem label="package.json" />
          <TreeItem label="next.config.ts" />
          <TreeItem label="tsconfig.json" />
          <TreeItem label="README.md" />
        </TreeView>
      </div>
    ),
  },

  //----------------------------Progress-----------------------------
  {
    id: "progress",
    name: "Progress",
    category: "ui",
    preview: <ProgressDemo />,
  },

  {
    id: "breadcrumbs",
    name: "BreadCrumbs",
    category: "ui",
    preview: (
      <Breadcrumb>
        <BreadcrumbList>
          {/* 1. Root link with a custom icon layout */}
          <BreadcrumbItem>
            <BreadcrumbLink asChild className="flex items-center gap-1">
              <span>Dashboard</span>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {/* Automatically drops in the Chevron icon */}
          <BreadcrumbSeparator />

          {/* 2. Ellipsis to hide deeply nested historical routes cleanly */}
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          {/* 3. A middle tier sub-category folder */}
          <BreadcrumbItem>
            <BreadcrumbLink asChild className="flex items-center gap-1">
              <span>Projects</span>
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          {/* 4. Active Current Page (No link, styled as current) */}
          <BreadcrumbItem>
            <BreadcrumbPage className="font-semibold text-neutral-950 dark:text-white">
              Analytics_Final_Q3.csv
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },

  //----------------------------Resizable-----------------------------
  {
    id: "resizable",
    name: "Resizable",
    category: "UI",
    preview: (
      <div className="h-[calc(100vh-8rem)] w-full overflow-hidden rounded-md border border-border">
        <Resizable
          leftPanel={<div className="h-full bg-red-200" />}
          rightPanel={
            <Resizable
              leftPanel={<div className="h-full bg-orange-200" />}
              rightPanel={
                <Resizable
                  direction="vertical"
                  leftPanel={<div className="h-full bg-green-200" />}
                  rightPanel={
                    <Resizable
                      direction="vertical"
                      leftPanel={<div className="h-full bg-teal-200" />}
                      rightPanel={
                        <Resizable
                          direction="horizontal"
                          leftPanel={<div className="h-full bg-cyan-200" />}
                          rightPanel={
                            <Resizable
                              direction="vertical"
                              leftPanel={<div className="h-full bg-blue-200" />}
                              rightPanel={
                                <Resizable
                                  direction="horizontal"
                                  leftPanel={
                                    <div className="h-full bg-indigo-200" />
                                  }
                                  rightPanel={
                                    <Resizable
                                      direction="vertical"
                                      leftPanel={
                                        <div className="h-full bg-purple-200" />
                                      }
                                      rightPanel={
                                        <div className="h-full bg-pink-200" />
                                      }
                                    />
                                  }
                                />
                              }
                            />
                          }
                        />
                      }
                    />
                  }
                />
              }
            />
          }
        />
      </div>
    ),
  },
  //----------------------------Tooltip-----------------------------
  {
    id: "Tooltip",
    name: "Tooltip",
    category: "UI",
    preview: (
      <div className="flex pt-5 justify-center">
        <div className="flex gap-10">
          <Tooltip tooltipText="Tooltip on Left" position="left">
            <button className="rounded bg-purple-500 px-4 py-2 text-white">
              Left
            </button>
          </Tooltip>

          <Tooltip tooltipText="Tooltip on Top" position="top">
            <button className="rounded bg-blue-500 px-4 py-2 text-white">
              Top
            </button>
          </Tooltip>

          <Tooltip tooltipText="Tooltip on Bottom" position="bottom">
            <button className="rounded bg-green-500 px-4 py-2 text-white">
              Bottom
            </button>
          </Tooltip>

          <Tooltip tooltipText="Tooltip on Right" position="right">
            <button className="rounded bg-red-500 px-4 py-2 text-white">
              Right
            </button>
          </Tooltip>
        </div>
      </div>
    ),
  },
  //-------------------------------Scroll Area-------------------------------
  {
    id: "scroll-area",
    name: "Scroll Area",
    category: "UI",
    preview: (
      <div className="flex items-center justify-center">
        <ScrollArea title="Fruits" items={fruits} height="320px" />
      </div>
    ),
  },

  //-------------------------------Navigation Menu-------------------------------
  {
    id: "navigation-menu",
    name: "Navigation Menu",
    category: "UI",
    preview: (
      <div className="min-h-56 max-w-3xl">
        <NavigationMenu />
      </div>
    ),
  },

  //-------------------------------Command Menu------------------------
  {
    id: "Command Menu",
    name: "Command Menu",
    category: "UI",
    preview: (
      <>
        <Command>
          <CommandTrigger className="flex gap-1">
            <Spinner size="sm" thickness="lg" color="gray" />
            <span>Click Me</span>
          </CommandTrigger>
          <CommandInput placeholder="Type a command or search settings..." />

          <CommandList>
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

              <CommandItem
                keywords={["add", "collaborator", "share", "add member"]}
              >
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

              <CommandItem
                keywords={["hello", "account", "me", "avatar", "bio"]}
              >
                <User className="h-4 w-4" />
                <span>Go to Profile</span>
              </CommandItem>

              <CommandItem
                keywords={["projects", "work", "repositories", "repos"]}
              >
                <Folder className="h-4 w-4" />
                <span>View All Projects</span>
              </CommandItem>

              <CommandItem
                keywords={["inbox", "messages", "chat", "dm", "slack"]}
              >
                <MessageSquare className="h-4 w-4" />
                <span>Open Messages</span>
              </CommandItem>

              <CommandItem
                keywords={["billing", "invoice", "plans", "pricing", "card"]}
              >
                <CreditCard className="h-4 w-4" />
                <span>Billing & Subscriptions</span>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Settings & Configuration">
              <CommandItem
                keywords={["preferences", "options", "admin", "config"]}
              >
                <Settings className="h-4 w-4" />
                <span>System Settings</span>
                <CommandShortcut>⌘,</CommandShortcut>
              </CommandItem>

              <CommandItem
                keywords={["alerts", "mentions", "emails", "pings", "sounds"]}
              >
                <Bell className="h-4 w-4" />
                <span>Notification Settings</span>
              </CommandItem>

              <CommandItem
                keywords={["privacy", "password", "auth", "two factor", "2fa"]}
              >
                <Shield className="h-4 w-4" />
                <span>Security & Privacy</span>
              </CommandItem>

              <CommandItem
                keywords={[
                  "tokens",
                  "webhooks",
                  "dev",
                  "secrets",
                  "credentials",
                ]}
              >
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

              <CommandItem
                keywords={["system", "auto", "default", "os", "sync"]}
              >
                <Monitor className="h-4 w-4" />
                <span>Sync with System Theme</span>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Support & Account">
              <CommandItem
                keywords={["docs", "faq", "help", "guide", "tutorial"]}
              >
                <HelpCircle className="h-4 w-4" />
                <span>Documentation & Help</span>
              </CommandItem>

              <CommandItem
                keywords={["email", "contact", "ticket", "issue", "bug"]}
              >
                <Mail className="h-4 w-4" />
                <span>Contact Support Team</span>
              </CommandItem>

              <CommandItem
                keywords={["cache", "reset", "clear", "wipe", "flush"]}
              >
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
      </>
    ),
  },

  //-------------------------------Card--------------------------------
  {
    id: "Card",
    name: "Card",
    category: "UI",
    preview: (
      <div className="grid grid-cols-2 gap-2 items-center justify-items-start">
        <Card
          size="md"
          hoverEffect="lift"
          className="shadow-md w-sm hover:shadow-xl"
        >
          <CardMedia
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
            aspectRatio="video"
            className="rounded-none"
          />
          <CardHeader>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Development
            </span>
            <CardTitle className="mt-1 line-clamp-2">
              Mastering React Server Components in 2026
            </CardTitle>
            <CardDescription>Published 3 days ago • 5 min read</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 line-clamp-3">
              Dive deep into architecture paradigms mapping optimal data
              fetching setups, streaming milestones, and client-side hydration
              optimizations.
            </p>
          </CardContent>
          <CardFooter className="justify-between border-t border-slate-100 pt-4">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-full bg-slate-200 font-bold text-xs flex items-center justify-center text-slate-700">
                BP
              </div>
              <span className="text-xs font-medium text-slate-700">
                B. Panda
              </span>
            </div>
            <CardAction className="h-8 text-xs px-3 bg-indigo-600 border-indigo-600 hover:bg-indigo-700">
              Read Article
            </CardAction>
          </CardFooter>
        </Card>

        <Card
          disabled
          layout="horizontal"
          size="md"
          variant="bordered"
          className="max-w-xl bg-slate-50 border-0 text-black"
        >
          <CardMedia
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
            aspectRatio="square"
            className="w-45"
          />
          <div className="flex flex-col flex-1 min-w-0">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="truncate">Headphones</CardTitle>
                <span className="text-xl font-bold text-slate-900">$299</span>
              </div>
              <CardDescription className="text-black">
                Active Noise Cancelling • Studio Quality
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-4">
              <p className="text-sm text-slate-600 line-clamp-2">
                Experience hybrid ambient transparency processing paired with
                high-fidelity custom acoustics engineering drivers.
              </p>
            </CardContent>
            <CardFooter className="justify-end gap-2 border-t border-slate-200/60 pt-3">
              <button className="text-xs font-semibold px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors">
                Details
              </button>
              <CardAction className="bg-emerald-600 border-emerald-600 hover:bg-emerald-700 text-xs h-9">
                Add to Bag
              </CardAction>
            </CardFooter>
          </div>
        </Card>

        <Card
          size="sm"
          variant="bordered"
          isPressable={true}
          className="max-w-xs rounded-lg hover:border-slate-400 bg-white group transition-colors"
        >
          <CardHeader className="flex-row items-start space-x-3 space-y-0 p-3">
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600 font-bold text-lg border border-amber-200 group-hover:bg-amber-100 transition-colors">
              📁
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-sm truncate">
                System_Architecture_v2.pdf
              </CardTitle>
              <CardDescription className="text-[11px]">
                Updated 2 hours ago • 14.2 MB
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="px-3 pb-3">
            <div className="flex gap-1.5 flex-wrap">
              <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                Design
              </span>
              <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                RAG-AI
              </span>
            </div>
          </CardContent>
        </Card>

        <Card
          size="md"
          variant="ghost"
          className="max-w-md bg-linear-to-b from-slate-50 to-slate-100/50 border border-slate-200/60 shadow-sm rounded-2xl"
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center border-2 border-white shadow-sm">
                  AM
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    Adeel Mohammed
                  </h4>
                  <p className="text-xs text-slate-500">Lead QA Architect</p>
                </div>
              </div>
              <span className="text-amber-500 text-sm font-bold tracking-tight">
                ⭐⭐⭐⭐⭐
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <blockquote className="text-slate-700 italic font-medium leading-relaxed before:content-['“'] after:content-['”'] before:text-slate-300 before:text-2xl before:font-serif before:leading-none">
              The code reusability pattern on these layout variations saved our
              frontend core modular sprint cycles over two weeks cleanly.
              Absolute lifesaver.
            </blockquote>
          </CardContent>
        </Card>

        <Card
          size="md"
          hoverEffect="lift"
          className="max-w-xs rounded-lg border-slate-200 bg-white"
        >
          <CardHeader>
            <div className="flex justify-between items-center">
              <span className="text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full">
                Module 4
              </span>
              <span className="text-xs text-slate-500 font-medium">
                85% Completed
              </span>
            </div>
            <CardTitle className="pt-2">
              Compiler Grammars & LL(1) Parsers
            </CardTitle>
            <CardDescription>Advanced Theory & Automata</CardDescription>
          </CardHeader>
          <CardContent className="pb-3">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full w-[85%] rounded-full transition-all duration-500" />
            </div>
          </CardContent>
          <CardMedia
            src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3"
            aspectRatio="video"
            className="mt-2 rounded-none"
          />
        </Card>

        <Card
          layout="horizontal"
          size="sm"
          className="max-w-md rounded-lg bg-white border border-slate-200 shadow-sm hover:border-slate-300"
        >
          <CardMedia
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
            aspectRatio="square"
            className="w-24 h-24 rounded-lg"
          />
          <div className="flex flex-col flex-1 min-w-0 pr-2">
            <CardHeader className="p-2 pb-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
                Global Tech Network
              </span>
              <CardTitle className="text-sm font-bold truncate mt-0.5 text-slate-900">
                Quantum Processing Reaches Layer 3 Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 pt-0 pb-1">
              <p className="text-xs text-slate-500 line-clamp-1">
                Engineers achieve physical packet verification layers securely
                over ambient temperature constraints natively.
              </p>
            </CardContent>
            <CardFooter className="p-2 pt-0 justify-between items-center">
              <span className="text-[10px] text-slate-400 font-medium">
                10m ago
              </span>
              <button className="text-[11px] font-semibold text-slate-900 hover:text-slate-700 transition-colors">
                Read →
              </button>
            </CardFooter>
          </div>
        </Card>
      </div>
    ),
  },

  //------------------------------Carousel-----------------------------
  {
    id: "Carousel",
    name: "Carousel",
    category: "UI",
    preview: (
      <div className="max-w-2xl mx-auto">
        <div className="w-full">
          <Carousel
            slides={dummySlides}
            perView={3}
            scrollBy={3}
            gap={16}
            navStyle="outside"
            indicator="dots"
            interval={3000}
            className="text-sm"
          />
        </div>
      </div>
    ),
  },
  //------------------------------Calendar-----------------------------
  {
    id: "Calendar",
    name: "Calendar",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4 text-center">
          <Calendar
            mode="single"
            weekStartsOn={1}
            className="w-2xs shadow-2xl border border-border/80 bg-surface rounded-3xl"
          />
          <span className="bg-surface text-fg rounded-xl p-4">
            Default mode: <code>mode=&quot;single&quot;</code> <br />
            Users can select one date at a time.
          </span>
        </div>

        <div className="flex items-center gap-4 text-center">
          <Calendar
            mode="range"
            weekStartsOn={1}
            className="w-2xs shadow-2xl border border-border/80 bg-surface rounded-3xl"
          />
          <span className="bg-surface text-fg rounded-xl p-4">
            Range Mode: <code>mode=&quot;range&quot;</code> <br />
            Users can select: Start Date → End Date
          </span>
        </div>

        <div className="flex items-center gap-4 text-center">
          <Calendar
            mode="multiple"
            weekStartsOn={1}
            className="w-2xs shadow-2xl border border-border/80 bg-surface rounded-3xl"
          />
          <span className="bg-surface text-fg rounded-xl p-4">
            Multiple Mode: <code>mode=&quot;multiple&quot;</code>
            <br />
            Users can select multiple dates.
          </span>
        </div>
      </div>
    ),
  },

  //-------------------------------Chart-------------------------------
  {
    id: "Chart",
    name: "Chart",
    category: "UI",
    preview: (
      <div className="w-lg flex flex-col gap-4">
        <ChartContainer data={chartData}>
          <BarChart>
            <Bar dataKey="desktop" color="fill-blue-600" />
            <Bar dataKey="mobile" color="fill-blue-400" />
            <ChartTooltip position="right" />
          </BarChart>
        </ChartContainer>

        <ChartContainer data={chart1Data}>
          <BarChart>
            <Bar dataKey="sales" color="fill-blue-600" />
            <ChartTooltip position="right" />
          </BarChart>
        </ChartContainer>
      </div>
    ),
  },

  //-------------------------------Badge-------------------------------

  {
    id: "Badge",
    name: "Badge",
    category: "UI",
    preview: (
      <div className="flex flex-col items-start gap-4">
        <Badge
          variant="success"
          size="md"
          icon={
            <CheckCircle2 size={14} className="text-success stroke-[2.5]" />
          }
          className="backdrop-blur-md bg-success-subtle/40 dark:bg-success-subtle/20 text-success-strong border-success/20"
        >
          Task Completed
        </Badge>

        <Badge
          variant="success"
          size="md"
          icon={<CheckCircle2 size={14} className="text-success-subtle" />}
          className="bg-linear-to-br from-success to-emerald-700 text-fg-inverse border-none font-bold shadow-sm shadow-success/10 tracking-wide"
        >
          Verified Author
        </Badge>

        <Badge
          variant="warning"
          size="md"
          icon={
            <AlertTriangle size={14} className="text-warning animate-bounce" />
          }
          className="backdrop-blur-md bg-warning-subtle/50 dark:bg-warning-subtle/20 text-warning-strong border-warning/30 font-semibold shadow-sm"
        >
          Attention Required
        </Badge>

        <Badge
          variant="error"
          disabled
          size="md"
          icon={<XCircle size={14} className="text-danger-subtle" />}
          className="bg-linear-to-r from-danger to-red-700 text-fg-inverse border-none font-bold shadow-md shadow-danger/10"
        >
          Payment Failed
        </Badge>

        <Badge
          variant="info"
          size="md"
          icon={<Info size={14} className="text-info" />}
          iconPosition="right"
          className="backdrop-blur-md bg-info-subtle/50 text-info-strong border-info/30 font-semibold"
        >
          Feature Update
        </Badge>

        <Badge
          variant="neutral"
          size="md"
          icon={
            <Sparkles
              size={14}
              fill="currentColor"
              className="text-amber-300 drop-shadow-[0_0_4px_rgba(245,158,11,0.6)]"
            />
          }
          className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-none font-bold animate-pulse shadow-lg shadow-purple-500/20 tracking-wide"
        >
          AI Generated
        </Badge>

        <Badge
          size="lg"
          icon={
            <Flame size={14} fill="currentColor" className="text-orange-200" />
          }
          className="bg-linear-to-r from-orange-500 to-amber-500 text-white border-none font-bold shadow-md shadow-orange-500/20"
        >
          Trending Now
        </Badge>

        <Badge
          variant="neutral"
          size="md"
          icon={<Lock size={12} className="text-fg-subtle" />}
          className="bg-subtle/80 backdrop-blur-sm text-fg-muted border-border uppercase tracking-widest shadow-none"
        >
          Private Beta
        </Badge>

        <Badge
          disabled
          variant="neutral"
          size="md"
          icon={
            <Heart size={14} fill="currentColor" className="text-pink-500" />
          }
          className="backdrop-blur-xl bg-pink-500/10 dark:bg-pink-500/20 text-pink-600 dark:text-pink-300 border-pink-400/30 font-bold tracking-wide"
        >
          Favorites
        </Badge>

        <Badge
          variant="warning"
          size="md"
          icon={<Spinner size="md" thickness="lg" color="#f97316" />}
          className="bg-warning-subtle dark:bg-warning-subtle/30 text-warning-strong border border-warning/20 font-semibold shadow-sm"
        >
          In Review
        </Badge>
      </div>
    ),
  },
  //-------------------------------Input-------------------------------

  {
    id: "input",
    name: "Input",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4 max-w-sm">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-fg-muted uppercase tracking-wide">
            Default
          </label>
          <input
            className="border border-border rounded-md px-3 py-2 text-sm text-fg bg-canvas focus-ring-visible outline-none"
            placeholder="Enter your email"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-fg-muted uppercase tracking-wide">
            Error state
          </label>
          <input
            className="border border-danger rounded-md px-3 py-2 text-sm text-fg bg-canvas focus-ring-visible outline-none"
            defaultValue="bad-email"
          />
          <span className="text-xs text-danger-strong">
            Enter a valid email address.
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-fg-subtle uppercase tracking-wide">
            Disabled
          </label>
          <input
            disabled
            className="border border-border-disabled rounded-md px-3 py-2 text-sm text-fg-subtle bg-disabled cursor-not-allowed"
            placeholder="Not available"
          />
        </div>
      </div>
    ),
  },
  //-------------------------------Skeleton-------------------------------
  {
    id: "skeleton",
    name: "Skeleton",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-40 rounded-md" />
        <Skeleton className="h-4 w-32 rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
      </div>
    ),
  },

  //-------------------------------Seperator-------------------------------

  {
    id: "separator",
    name: "Separator",
    category: "UI",
    preview: (
      <div className="flex items-center gap-4 text-sm text-fg">
        <span>Dashboard</span>

        <Separator variant="vertical" className="h-6" />

        <span>Analytics</span>

        <Separator variant="vertical" className="h-6" />

        <span>Settings</span>
      </div>
    ),
  },

  //-------------------------------Sheet-------------------------------
  {
    id: "sheet",
    name: "Sheet",
    category: "UI",
    preview: (
      <div className="flex gap-4">
        {/* Bottom Sheet */}
        <Sheet side="bottom">
          <SheetTrigger>Open Bottom</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Component</SheetTitle>
              <SheetDescription>Sheet Content Displayed here.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>

        {/* Right Sheet */}
        <Sheet side="right">
          <SheetTrigger>Open Right</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Component</SheetTitle>
              <SheetDescription>Sheet Content Displayed here.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>

        {/* Top Sheet */}
        <Sheet side="top">
          <SheetTrigger>Open Top</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Component</SheetTitle>
              <SheetDescription>Sheet Content Displayed here.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>

        {/* Left Sheet */}
        <Sheet side="left">
          <SheetTrigger>Open Left</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Component</SheetTitle>
              <SheetDescription>Sheet Content Displayed here.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    ),
  },
  //----------------------------Select-----------------------------
  {
    id: "select",
    name: "Select",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4 max-w-sm">
        <Select title="Select an option">
          <SelectGroup title="Fruits">
            <SelectItem>Apple</SelectItem>
            <SelectItem>Banana</SelectItem>
            <SelectItem>Orange</SelectItem>
            <SelectItem>Blueberry</SelectItem>
            <SelectItem>Strawberry</SelectItem>
            <SelectItem>Grapes</SelectItem>
            <SelectItem>Pineapple</SelectItem>
          </SelectGroup>

          <SelectGroup title="Vegetables">
            <SelectItem>Carrot</SelectItem>
            <SelectItem>Broccoli</SelectItem>
            <SelectItem>Spinach</SelectItem>
            <SelectItem>Tomato</SelectItem>
            <SelectItem>Cucumber</SelectItem>
            <SelectItem>Bell Pepper</SelectItem>
            <SelectItem>Onion</SelectItem>
          </SelectGroup>
        </Select>
      </div>
    ),
  },
  //----------------------------Alert-----------------------------
  {
    id: "alert",
    name: "Alert",
    category: "UI",
    preview: React.createElement(() => {
      const [visibleAlerts, setVisibleAlerts] = React.useState({
        error: true,
        info: true,
        success: true,
        warning: true,
      });

      const handleClose = (key: keyof typeof visibleAlerts) => {
        setVisibleAlerts((prev) => ({
          ...prev,
          [key]: false,
        }));
      };

      return (
        <div className="flex flex-col gap-4 w-full">
          {visibleAlerts.error && (
            <Alert severity="error" variant="subtle">
              <AlertIcon />
              <div className="flex-1 min-w-0">
                <AlertTitle>Storage Limit</AlertTitle>
                <AlertDescription>
                  Your workspace is currently at 84% capacity limit.
                </AlertDescription>
              </div>
              <AlertAction onClose={() => handleClose("error")} />
            </Alert>
          )}

          {visibleAlerts.info && (
            <Alert severity="info" variant="subtle">
              <AlertIcon />
              <div className="flex-1 min-w-0">
                <AlertTitle>Storage Limit</AlertTitle>
                <AlertDescription>
                  Your workspace is currently at 84% capacity limit.
                </AlertDescription>
              </div>
              <AlertAction onClose={() => handleClose("info")} />
            </Alert>
          )}

          {visibleAlerts.success && (
            <Alert severity="success" variant="subtle">
              <AlertIcon />
              <div className="flex-1 min-w-0">
                <AlertTitle>Storage Limit</AlertTitle>
                <AlertDescription>
                  Your workspace is currently at 84% capacity limit.
                </AlertDescription>
              </div>
              <AlertAction onClose={() => handleClose("success")} />
            </Alert>
          )}

          {visibleAlerts.warning && (
            <Alert severity="warning" variant="subtle">
              <AlertIcon />
              <div className="flex-1 min-w-0">
                <AlertTitle>Storage Limit</AlertTitle>
                <AlertDescription>
                  Your workspace is currently at 84% capacity limit.
                </AlertDescription>
              </div>
              <AlertAction onClose={() => handleClose("warning")} />
            </Alert>
          )}
        </div>
      );
    }),
  },
  //----------------------------Typography-----------------------------
  {
    id: "typography",
    name: "Typography",
    category: "UI",
    preview: (
      <div className="flex max-w-2xl flex-col gap-6">
        <div className="space-y-2">
          <Text variant="h1">Typography</Text>
          <Text variant="lead">
            A simple text component built from the design tokens in globals.css.
          </Text>
        </div>

        <div className="space-y-2">
          <Text variant="h2">Headings</Text>
          <Text variant="h1">Heading 1</Text>
          <Text variant="h2">Heading 2</Text>
          <Text variant="h3">Heading 3</Text>
          <Text variant="h4">Heading 4</Text>
        </div>

        <div className="space-y-2">
          <Text variant="h2">Body</Text>
          <Text variant="para">
            This is normal paragraph text for body copy and general interface
            content.
          </Text>
          <Text variant="muted">
            This is muted text for secondary information.
          </Text>
          <Text variant="small">
            This is small text for compact supporting copy.
          </Text>
          <Text variant="caption">
            This is caption text for metadata, notes, and helper content.
          </Text>
        </div>

        <div className="space-y-2">
          <Text variant="h2">Inline</Text>
          <Text variant="label">Email address</Text>
          <Text variant="link" className="inline-block">
            View documentation
          </Text>
          <Text variant="para">
            Run <Text variant="code">npm run dev</Text> to start the app.
          </Text>
          <Text variant="para">
            Press <Text variant="kbd">Cmd K</Text> to open search.
          </Text>
          <Text variant="para">
            This sentence has <Text variant="strong">medium emphasis</Text>.
          </Text>
        </div>

        <div className="space-y-2">
          <Text variant="h2">Status</Text>
          <Text variant="success">Your changes were saved successfully.</Text>
          <Text variant="error">Something went wrong. Please try again.</Text>
        </div>

        <Text variant="blockquote">
          Simplicity is the ultimate sophistication.
        </Text>
      </div>
    ),
  },
  //----------------------------Checkbox-----------------------------
  {
    id: "Checkbox",
    name: "Checkbox",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4 px-10 py-4 justify-center">
        <Checkbox />

        <div className="flex items-start gap-4 p-4 bg-surface border border-border rounded-lg max-w-md">
          <Checkbox id="privacy-mode" defaultChecked={true} />

          <label
            htmlFor="privacy-mode"
            className="flex flex-col gap-1 cursor-pointer select-none"
          >
            <span className="text-base font-medium text-fg">
              Incognito Analytics
            </span>
            <span className="text-sm text-fg-muted font-normal">
              Anonymize telemetry data before syncing over network
              infrastructure.
            </span>
          </label>
        </div>
      </div>
    ),
  },
  //----------------------------Spinner-----------------------------
  {
    id: "Spinner",
    name: "Spinner",
    category: "UI",
    preview: (
      <div className="grid grid-cols-4 gap-4">
        <Spinner />
        <Spinner size="sm" speed="fast" color="#3b82f6" />
        <Spinner size="lg" thickness="xl" color="#22c55e" />
        <Spinner size="xl" speed="fast" thickness="lg" color="#ef4444" />
        <Spinner size="md" thickness="lg" color="#f97316" />
        <Spinner size="lg" color="#f7c59f" thickness="sm" />
        <Spinner size="lg" speed="medium" color="#a855f7" />
        <Spinner size="md" icon={<Loader2 />} color="#eab308" />
        <Spinner size="lg" speed="fast" icon={<RefreshCw />} color="#06b6d4" />
        <Spinner size="xl" icon={<RotateCw />} color="#ec4899" />
        <Spinner size="lg" speed="fast" icon={<Compass />} color="#10b981" />
        <Spinner size="md" icon={<Disc />} color="#6366f1" />
        <Spinner size="sm" thickness="sm" color="#94a3b8" />
        <Spinner
          size="md"
          speed="medium"
          icon={<Loader2 strokeWidth={5} />}
          color="#38bdf8"
        />
        <Spinner size="xl" speed="fast" icon={<Loader />} color="#f43f5e" />
        <Spinner size="lg" speed="medium" icon={<Settings />} color="#64748b" />
        <Spinner size="md" speed="fast" icon={<Sun />} color="#eab308" />
        <Spinner size="md" thickness="xl" color="#14b8a6" />
        <Spinner
          size="sm"
          speed="medium"
          icon={<CircleDot />}
          color="#a855f7"
        />
        <Spinner size="xl" speed="fast" icon={<HelpCircle />} color="#6366f1" />
      </div>
    ),
  },
  //----------------------------Toggle-----------------------------
  {
    id: "Toggle",
    name: "toggle",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-2">
        <Toggle
          label="Bookmark"
          ariaLabel="Bookmark this page"
          icon={<Bookmark />}
          variant="secondary"
          size="sm"
          defaultChecked={false}
          // disabled
        />

        <Toggle
          label="Star"
          ariaLabel="Bookmark this page"
          icon={<Star />}
          variant="secondary"
          size="md"
          defaultChecked={false}
          // disabled
        />

        <Toggle
          label="Circle"
          ariaLabel="Bookmark this page"
          icon={<Circle />}
          variant="secondary"
          size="lg"
          defaultChecked={false}
          // disabled
        />
        <Toggle
          label="Apple"
          ariaLabel="Bookmark this page"
          icon={<Apple />}
          variant="secondary"
          size="lg"
          defaultChecked={false}
          disabled
        />
      </div>
    ),
  },
  //----------------------------DropDown Menu-----------------------------
  {
    id: "DropDown Menu",
    name: "Dropdown menu",
    category: "UI",
    preview: (
      <div className="">
        <Dropdown>
          <DropdownTrigger>Options</DropdownTrigger>

          <DropdownContent>
            <DropdownLabel>My Account</DropdownLabel>

            <DropdownItem href="#profile">
              <span>Profile</span>
              <DropdownShortcut>⇧⌘P</DropdownShortcut>
            </DropdownItem>

            <DropdownItem href="#settings">
              <span>Settings</span>
              <DropdownShortcut>⌘S</DropdownShortcut>
            </DropdownItem>

            <DropdownSub label="Invite Users">
              <DropdownItem>
                <span>Via Email</span>
              </DropdownItem>
              <DropdownItem>
                <span>Copy Link</span>
              </DropdownItem>
              <DropdownItem>
                <span>Paste Link</span>
              </DropdownItem>
            </DropdownSub>

            <DropdownSeparator />

            <DropdownItem className="text-danger hover:bg-danger-subtle">
              <span>Log out</span>
              <DropdownShortcut>⇧⌘Q</DropdownShortcut>
            </DropdownItem>
          </DropdownContent>
        </Dropdown>
      </div>
    ),
  },
  {
    id: "Range Slider",
    name: "Range Slider",
    category: "UI",
    preview: (
      <div className="max-w-md space-y-8">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            1. Default Single Handle (Volume/Progress)
          </label>
          <RangeSlider min={0} max={100} defaultValue={[40]}>
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            2. Standard Dual Handle Range (Default Colors)
          </label>
          <RangeSlider min={0} max={100} defaultValue={[25, 75]}>
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            3. Deep Pink Single Handle (Step 10)
          </label>
          <RangeSlider
            min={0}
            max={100}
            step={10}
            colorScheme="deeppink"
            defaultValue={[30]}
          >
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            4. Edge-to-Edge Span (Disabled)
          </label>
          <RangeSlider
            min={0}
            max={100}
            step={10}
            disabled
            defaultValue={[0, 100]}
          >
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            5. Design System Tokens (CSS Variable)
          </label>
          <RangeSlider
            colorScheme="var(--color-warning, #f59e0b)"
            defaultValue={[60]}
          >
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            6. High-Increment Aggressive Snapping (Min 1, Max 5, Step 1)
          </label>
          <RangeSlider
            min={1}
            max={5}
            step={1}
            colorScheme="#10b981"
            defaultValue={[2, 4]}
          >
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            7. Macro Scale Financial Bounds (0 to 10,000, Step 250)
          </label>
          <RangeSlider
            min={0}
            max={10000}
            step={250}
            colorScheme="#0284c7"
            defaultValue={[1250, 6750]}
          >
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            8. Modified Track Height Layout (Chunkier Styling)
          </label>
          <RangeSlider
            min={0}
            max={100}
            colorScheme="#e11d48"
            defaultValue={[50]}
          >
            <RangeSliderContent className="h-4 w-full bg-rose-100 rounded-md" />
            <RangeSliderThumb
              index={0}
              className="h-6 w-6 bg-white border-2 rounded-md shadow-lg"
            />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            9. Minimalist Precision Variant (Thin Track, Large Handle)
          </label>
          <RangeSlider
            min={0}
            max={100}
            colorScheme="#111827"
            defaultValue={[15, 85]}
          >
            <RangeSliderContent className="h-0.5 w-full bg-gray-100" />
            <RangeSliderThumb
              index={0}
              className="h-7 w-7 bg-gray-900 border-4 border-white shadow-xl hover:scale-105"
            />
            <RangeSliderThumb
              index={1}
              className="h-7 w-7 bg-gray-900 border-4 border-white shadow-xl hover:scale-105"
            />
          </RangeSlider>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            10. Negative Bounds Spectrum (-100 to +100, Center Balanced)
          </label>
          <RangeSlider
            min={-100}
            max={100}
            step={5}
            colorScheme="#7c3aed"
            defaultValue={[-50, 25]}
          >
            <RangeSliderContent />
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
        </div>
      </div>
    ),
  },

  {
    id: "Drawer",
    name: "Drawer",
    category: "UI",
    preview: (
      <div className="flex min-h-75 w-full items-center justify-center p-4">
        <Drawer side="top">
          <DrawerTrigger>
            <button className="rounded-md border border-border bg-surface px-4 py-2 text-fg">
              Open Drawer
            </button>
          </DrawerTrigger>

          <DrawerContent>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Drawer Title</h3>

              <p className="text-muted-fg">
                This is a reusable drawer component built with React and
                Tailwind CSS.
              </p>

              <div className="rounded-lg border border-border p-4">
                Drawer content goes here.
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    ),
  },
  {
    id: "text-area",
    name: "Text-Area",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4">
        <Textarea className="" />
        <Textarea disabled />
      </div>
    ),
  },

  {
    id: "input-group",
    name: "Input Group",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4">
        <Input />
      </div>
    ),
  },

  {
    id: "sidebar",
    name: "Sidebar",
    category: "UI",
    preview: (
      <div className="flex p-4 bg-border">
        <SidebarProvider>
          <Sidebar />
        </SidebarProvider>
      </div>
    ),
  },
  {
    id: "contextmenu",
    name: "ContextMenu",
    category: "UI",
    preview: (
      <div className="flex min-h-75 w-full items-center justify-center p-4">
        <ContextMenu>
          <div className="flex h-full w-full max-w-md items-center justify-center rounded-lg border border-border bg-surface text-fg">
            Right click here
          </div>

          <ContextMenuContent>
            <ContextMenuItem>Back</ContextMenuItem>
            <ContextMenuItem>Forward</ContextMenuItem>
            <ContextMenuItem>Reload</ContextMenuItem>

            <ContextMenuItem separator />

            <ContextMenuItem>Show Bookmarks ✓</ContextMenuItem>

            <ContextMenuItem>Show Full URLs</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    ),
  },
  {
    id: "collapsible",
    name: "Collapsible",
    category: "UI",
    preview: (
      <div className="flex min-h-75 w-full items-center justify-center p-4">
        <div className="w-full max-w-md px-4 py-6">
          <Collapsible>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Order #4189</h2>
              <CollapsibleTrigger />
            </div>

            <div className="flex flex-col gap-2">
              <CollapsibleContent alwaysVisible>
                <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3">
                  <span className="text-sm text-gray-400">Status</span>
                  <span className="text-sm font-semibold">Shipped</span>
                </div>
              </CollapsibleContent>

              <CollapsibleContent>
                <div className="rounded-xl border border-border bg-surface px-4 py-3">
                  <p className="text-sm font-semibold mb-0.5">
                    Shipping address
                  </p>
                  <p className="text-sm text-gray-400">
                    100 Market St, San Francisco
                  </p>
                </div>
              </CollapsibleContent>

              <CollapsibleContent>
                <div className="rounded-xl border border-border bg-surface px-4 py-3">
                  <p className="text-sm font-semibold mb-1">Items</p>
                  <p className="text-sm text-gray-400">2x Studio Headphones</p>
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>
        </div>
      </div>
    ),
  },
  {
    id: "field-label",
    name: "Field Label",
    category: "UI",
    preview: (
      <div className="w-full sm:max-w-xs flex flex-col p-4">
        <FieldLabel htmlFor="card-name" className="font-medium text-sm mb-1">
          Name
        </FieldLabel>

        <input
          id="card-name"
          type="text"
          placeholder="Write your name here..."
          className={cn(
            "w-full rounded-lg border border-border bg-transparent px-3 py-2",
            "text-fg placeholder-muted-foreground text-sm transition-colors",
            "focus:outline-none focus:border-ring focus:ring-0",
          )}
        />
      </div>
    ),
  },

  {
    id: "rating",
    name: "Rating",
    category: "UI",
    preview: (() => {
      const Preview = () => {
        const [value, setValue] = React.useState(3);

        return (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-sm text-gray-500">
                Interactive Full Rating
              </span>

              <Rating.Full value={value} onChange={setValue} />

              <span className="text-xs text-gray-400">{value} / 5</span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm text-gray-500">Static Half Rating</span>

              <Rating.Half value={4.5} />

              <span className="text-xs text-gray-400">4.5 / 5</span>
            </div>
          </div>
        );
      };

      return <Preview />;
    })(),
  },

  {
    id: "aspect-ratio",
    name: "Aspect Ratio",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-6 w-full max-w-xl">
        <div className="flex flex-col gap-2">
          <span className="text-xl text-gray-500">16:9</span>

          <div className="relative">
            <AspectRatio>
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                alt="16:9 landscape"
                className="h-full w-full rounded-md object-cover"
              />
            </AspectRatio>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xl text-gray-500">4:3</span>

          <div className="relative">
            <AspectRatio ratio={4 / 3}>
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
                alt="4:3 landscape"
                className="h-full w-full rounded-md object-cover"
              />
            </AspectRatio>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "input-number",
    name: "Input Number",
    category: "UI",
    preview: (() => {
      const Preview = () => {
        const [value, setValue] = React.useState(2);

        return (
          <div className="flex items-center gap-4">
            <InputNumber
              value={value}
              min={0}
              max={100}
              step={1}
              type="horizontal"
              onChange={setValue}
            />
          </div>
        );
      };

      return <Preview />;
    })(),
  },

  // ── Blocks ───────────────────────────────────────────────────
  {
    id: "card",
    name: "Card",
    category: "Blocks",
    preview: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
        {[
          {
            title: "Total Revenue",
            value: "$48,295",
            delta: "+12% this month",
            color: "text-success",
          },
          {
            title: "Active Users",
            value: "3,842",
            delta: "+4% this week",
            color: "text-info",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="bg-surface border border-border rounded-lg p-6 shadow-sm"
          >
            <p className="text-xs font-medium text-fg-muted uppercase tracking-wide mb-2">
              {c.title}
            </p>
            <p className="text-xl font-medium text-fg leading-tight">
              {c.value}
            </p>
            <p className={`text-xs mt-1 ${c.color}`}>{c.delta}</p>
          </div>
        ))}
      </div>
    ),
  },

  // ------------------------- Dialog -------------------------
  {
    id: "dialog",
    name: "Dialog",
    category: "UI",
    preview: <DialogUi />,
  },

  //Avatar-----------------------------------------------------
  {
    id: "avatar-profile",
    name: "Avatar",
    category: "UI",
    preview: (
      <div className="flex gap-4 items-center">
        <AvatarProfile
          imageUrl="/studio.jpg"
          imageAlt="Profile Image"
          fallbackText="CS"
        />

        <AvatarProfile
          imageUrl="/tudio.jpg"
          imageAlt="Broken Image"
          fallbackText="CS"
        />
      </div>
    ),
  },

  //Toast----------------------------------------------------
  {
    id: "toast",
    name: "Toast",
    category: "UI",
    preview: <ToastVisibility />,
  },
  //OTP INPUT--------------------------------------
  {
    id: "otp-input",
    name: "Otp Input",
    category: "UI",
    preview: <Container length={5} />,
  },
  {
    id: "table",
    name: "Table",
    category: "blocks",
    preview: <TableDemo />,
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "blocks",
    preview: <TabsDemo />,
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "UI",
    preview: <PaginationDemo />,
  },

  {
    id: "timeline",
    name: "Timeline",
    category: "UI",
    preview: (
      <Timeline>
        <TimelineItem
          title="Started Internship"
          date="Jan 2025"
          description="Joined company"
        />
        <TimelineItem
          title="Built Tabs"
          date="Feb 2025"
          description="Reusable tabs component"
        />
      </Timeline>
    ),
  },
  {
    id: "marquee",
    name: "Marquee",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-12">
        <Marquee speed={1.5} gap={48} className="bg-zinc-200 py-6 text-black">
          <>
            <span className="text-5xl font-bold uppercase">Web Developer</span>
            <span className="text-3xl">✦</span>
            <span className="text-5xl font-bold uppercase">UI Designer</span>
            <span className="text-3xl">✦</span>
            <span className="text-5xl font-bold uppercase">Engineer</span>
          </>
        </Marquee>

        <Marquee
          reverseOnScroll
          pauseOnHover
          angle={-4}
          speed={2}
          gap={64}
          className="bg-blue-600 py-6 text-white "
        >
          <>
            <span className="text-4xl font-medium uppercase">
              Available for work
            </span>
            <span className="text-3xl">●</span>
          </>
        </Marquee>
      </div>
    ),
  },
  {
    id: "switch",
    name: "Switch",
    category: "UI",
    preview: <Switch switchText="Aeroplane Mode" />,
  },
  {
    id: "password",
    name: "Password",
    category: "UI",
    preview: <Password />,
  },
];
