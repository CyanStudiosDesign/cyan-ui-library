// src/preview/registry.tsx
// ─────────────────────────────────────────────────────────────
// To add a new component to the preview:
// 1. Import it below
// 2. Add an entry to the `registry` array
// That's it.
// ─────────────────────────────────────────────────────────────

import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ReactNode } from "react";
import ScrollArea from "@/components/ui/scrollArea/ScrollArea";
import Tooltip from "@/components/ui/tooltip/tooltip";
import { sep } from "path";
import { Separator } from "@/components/ui/separator/Separator";

import { Text } from "@/components/ui/typography/Typography";

import { Select, SelectGroup, SelectItem } from "@/components/ui/select";
import DialogUi from "@/components/ui/dialog/DialogUi";
import AvatarProfile from "@/components/ui/avatar/AvatarProfile";
import ToastVisibility from "@/components/ui/toast/ToastVisibility";
import Container from "../components/ui/input-otp/Container";

import {
  CheckboxCard,
  CheckboxDescription,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";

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
import Alert from "@/components/ui/alert/Alert";
import { Skeleton } from "@/components/ui/skeleton/skeleton";
import { Sheet } from "@/components/ui/sheet/sheet";
import { Button } from "@/components/ui/buttons/Buttons";
import NavigationMenu from "@/components/ui/navigationMenu/NavigationMenu";

export interface ComponentEntry {
  id: string; // unique slug, used in URL
  name: string; // display name in sidebar
  category: string; // groups components in sidebar
  preview: ReactNode; // what renders in the main area
}

export const registry: ComponentEntry[] = [
  // ── UI ──────────────────────────────────────────────────────
 //-------------------------------Accordion-------------------------------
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
//-------------------------------Tooltip-------------------------------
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
  //-------------------------------Separator-------------------------------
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

  //-------------------------------Badge-------------------------------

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
      <Sheet>
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-medium text-fg">Sheet Component</h2>

          <p className="text-sm text-fg-muted">Sheet Content Displayed here.</p>
        </div>
      </Sheet>
    ),
  },
  //-------------------------------Dialog-------------------------------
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
  //-------------------------------Alert-------------------------------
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
            <Alert
              severity="error"
              variant="subtle"
              title="Storage Limit"
              description="Your workspace is currently at 84% capacity limit."
              onClose={() => handleClose("error")}
            />
          )}

          {visibleAlerts.info && (
            <Alert
              severity="info"
              variant="subtle"
              title="Storage Limit"
              description="Your workspace is currently at 84% capacity limit."
              onClose={() => handleClose("info")}
            />
          )}

          {visibleAlerts.success && (
            <Alert
              severity="success"
              variant="subtle"
              title="Storage Limit"
              description="Your workspace is currently at 84% capacity limit."
              onClose={() => handleClose("success")}
            />
          )}

          {visibleAlerts.warning && (
            <Alert
              severity="warning"
              variant="subtle"
              title="Storage Limit"
              description="Your workspace is currently at 84% capacity limit."
              onClose={() => handleClose("warning")}
            />
          )}
        </div>
      );
    }),
  },
  //-------------------------------Typography-------------------------------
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
  //-------------------------------Checkbox-------------------------------
  {
    id: "Checkbox",
    name: "Checkbox",
    category: "UI",
    preview: (
      <div className="flex flex-col gap-6 px-10 py-4 justify-center">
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
];
  