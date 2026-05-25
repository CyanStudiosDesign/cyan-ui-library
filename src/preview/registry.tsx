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

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet/sheet";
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
    id: "sheet",
    name: "Sheet",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-lg font-medium leading-tight text-fg">Sheet</p>
          <p className="text-sm font-normal leading-normal text-fg-muted">
            A Sheet is a responsive panel that slides in from the edge of the
            screen.
          </p>
        </div>

        <Sheet>
          <SheetTrigger className="rounded-md bg-primary px-4 py-3 text-base font-medium text-fg-inverse hover:bg-primary-hover focus-ring-visible">
            Open Sheet
          </SheetTrigger>

          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Project settings</SheetTitle>
              <SheetDescription>
                Update Details & Save Your Changes.
              </SheetDescription>
            </SheetHeader>

            <div className="mt-6 rounded-lg border border-border bg-surface p-4">
              <p className="text-sm font-medium leading-normal text-fg">
                Sheet content
              </p>
              <p className="mt-2 text-sm font-normal leading-normal text-fg-muted">
                This Sheet is used to demonstrate the Sheet component. You can
                put any content here, such as forms, settings, or additional
                information. The Sheet will slide in from the right and can be
                closed by clicking outside or using the close button.
              </p>
            </div>

            <SheetFooter>
              <SheetClose className="rounded-md border border-border bg-surface px-4 py-3 text-base font-medium text-fg hover:bg-subtle focus-ring-visible">
                Cancel
              </SheetClose>
              <SheetClose className="rounded-md bg-primary px-4 py-3 text-base font-medium text-fg-inverse hover:bg-primary-hover focus-ring-visible">
                Save changes
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    ),
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "UI",
    preview: (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <div className="flex flex-wrap gap-6">
          <Tooltip tooltipText="Tooltip on Left" position="left">
            <button className="rounded-md bg-primary px-4 py-3 text-base font-medium text-fg-inverse hover:bg-primary-hover focus-ring-visible">
              Left
            </button>
          </Tooltip>

          <Tooltip tooltipText="Tooltip on Top" position="top">
            <button className="rounded-md bg-primary px-4 py-3 text-base font-medium text-fg-inverse hover:bg-primary-hover focus-ring-visible">
              Top
            </button>
          </Tooltip>

          <Tooltip tooltipText="Tooltip on Bottom" position="bottom">
            <button className="rounded-md bg-primary px-4 py-3 text-base font-medium text-fg-inverse hover:bg-primary-hover focus-ring-visible">
              Bottom
            </button>
          </Tooltip>

          <Tooltip tooltipText="Tooltip on Right" position="right">
            <button className="rounded-md bg-primary px-4 py-3 text-base font-medium text-fg-inverse hover:bg-primary-hover focus-ring-visible">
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
