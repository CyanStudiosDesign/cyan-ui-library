// src/preview/registry.tsx
// ─────────────────────────────────────────────────────────────
// To add a new component to the preview:
// 1. Import it below
// 2. Add an entry to the `registry` array
// That's it.
// ─────────────────────────────────────────────────────────────

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordian";
import { ReactNode } from "react";

import Tooltip from "@/components/ui/tooltip/tooltip";

import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

import {
  CheckboxCard,
  CheckboxDescription,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";

import Drawer from "@/components/ui/drawer/Drawer";
import { Textarea } from "@/components/ui/text-area/Textarea";
import { Inputgroup } from "@/components/ui/input-group/Inputgroup";
import { Label } from "@/components/ui/label/Label";
import { Inputinline } from "@/components/ui/input-group/Inputinline";
import Sidebar from "@/components/ui/sidebar/Sidebar";
import { SidebarProvider } from "@/components/ui/provider/SidebarProvider";
// ── Import your components here ──
// import { Button } from "@/components/ui/Button/Button"
// import { Badge }  from "@/components/ui/Badge/Badge"
// import { Alert }  from "@/components/ui/Alert/Alert"

export interface ComponentEntry {
  id: string; // unique slug, used in URL
  name: string; // display name in sidebar
  category: string; // groups components in sidebar
  preview: ReactNode; // what renders in the main area
}

export const registry: ComponentEntry[] = [
  // ── UI ──────────────────────────────────────────────────────
  {
    id: "button",
    name: "Button",
    category: "UI",
    preview: (
      <div className="flex flex-wrap gap-3 items-center">
        <button className="bg-primary text-fg-inverse px-4 py-2 rounded-md text-sm font-medium focus-ring-visible">
          Primary
        </button>
        <button className="border border-primary text-primary px-4 py-2 rounded-md text-sm font-medium focus-ring-visible">
          Outline
        </button>
        <button className="border border-border text-fg-muted px-4 py-2 rounded-md text-sm font-medium focus-ring-visible">
          Ghost
        </button>
        <button
          disabled
          className="bg-disabled text-fg-subtle border border-border-disabled px-4 py-2 rounded-md text-sm font-medium cursor-not-allowed"
        >
          Disabled
        </button>
        <button className="bg-danger-subtle text-danger-strong border border-danger px-4 py-2 rounded-md text-sm font-medium focus-ring-visible">
          Danger
        </button>
      </div>
    ),
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "UI",
    preview: (
      <Accordion>
        <AccordionItem value="">
          <AccordionTrigger>X</AccordionTrigger>
          <AccordionContent>Y</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "Tooltip",
    name: "Tooltip",
    category: "UI",
    preview: (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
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

  {
    id: "badge",
    name: "Badge",
    category: "UI",
    preview: (
      <div className="flex flex-wrap gap-2">
        {[
          ["bg-primary text-fg-inverse", "Primary"],
          ["bg-success-subtle text-success-strong", "Success"],
          ["bg-warning-subtle text-warning-strong", "Warning"],
          ["bg-danger-subtle text-danger-strong", "Danger"],
          ["bg-info-subtle text-info-strong", "Info"],
          ["bg-subtle text-fg-muted", "Neutral"],
        ].map(([cls, label]) => (
          <span
            key={label}
            className={`${cls} px-2 py-0.5 rounded-full text-xs font-medium`}
          >
            {label}
          </span>
        ))}
      </div>
    ),
  },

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

  {
    id: "Checkbox",
    name: "Checkbox",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4 px-10 py-4 justify-center">
        <CheckboxLabel>
          <CheckboxIndicator />
          Accept terms and conditions
        </CheckboxLabel>

        <div className="flex flex-col gap-1">
          <CheckboxLabel>
            <CheckboxIndicator />
            Accept terms and conditions
          </CheckboxLabel>
          <CheckboxDescription>
            By clicking this checkbox, you agree to the terms.
          </CheckboxDescription>
        </div>

        <CheckboxLabel>
          <CheckboxIndicator disabled />
          Accept terms and conditions
        </CheckboxLabel>

        <CheckboxCard>
          <CheckboxLabel>
            <CheckboxIndicator />
            Enable notifications
          </CheckboxLabel>
          <CheckboxDescription>
            You can enable or disable notifications at any time.
          </CheckboxDescription>
        </CheckboxCard>
      </div>
    ),
  },

  {
    id: "Drawer",
    name: "Drawer",
    category: "UI",
    preview: (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <Drawer
          trigger={
            <button className="border border-border rounded-md px-4 py-2 text-sm font-medium text-fg bg-canvas hover:bg-subtle transition-colors duration-fast focus-ring-visible">
              Open Drawer
            </button>
          }
        >
          <p>Drawer content goes here</p>
        </Drawer>
      </div>
    ),
  },

  {
    id: "text-area",
    name: "Text-Area",
    category: "UI",
    preview: (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <Textarea />
      </div>
    ),
  },

  {
    id: "input-group",
    name: "Input Group",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4 min-h-screen items-center justify-center bg-gray-100">
        <Inputgroup />
        <Inputinline />
      </div>
    ),
  },

  {
    id: "label",
    name: "Label",
    category: "UI",
    preview: (
      <div className="flex min-h-screen items-center justify-center p-4 bg-gray-100">
        <Label>
          <CheckboxIndicator></CheckboxIndicator>Accept terms and conditons
        </Label>
      </div>
    ),
  },
  {
    id: "sidebar",
    name: "Sidebar",
    category: "UI",
    preview: (
      <div className="flex min-h-screen  p-4 bg-gray-100">
        <SidebarProvider>
          <Sidebar />
        </SidebarProvider>
      </div>
    ),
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
];
