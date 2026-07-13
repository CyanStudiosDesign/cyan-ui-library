"use client";

import type { ReactNode } from "react";
import {
  BarChart3,
  Bell,
  CreditCard,
  Settings,
  UserRound,
} from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export function TabsDefaultPreview() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <TabsContent value="account">
        <Panel
          icon={<UserRound aria-hidden="true" className="size-4" />}
          title="Account"
          description="Manage profile details, workspace name, and team identity."
        />
      </TabsContent>
      <TabsContent value="billing">
        <Panel
          icon={<CreditCard aria-hidden="true" className="size-4" />}
          title="Billing"
          description="Review plans, invoices, payment methods, and billing contacts."
        />
      </TabsContent>
      <TabsContent value="settings">
        <Panel
          icon={<Settings aria-hidden="true" className="size-4" />}
          title="Settings"
          description="Tune global preferences, notification behavior, and defaults."
        />
      </TabsContent>
    </Tabs>
  );
}

export function TabsVerticalPreview() {
  return (
    <Tabs
      defaultValue="overview"
      orientation="vertical"
      className="w-full max-w-2xl"
    >
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <Panel
          icon={<BarChart3 aria-hidden="true" className="size-4" />}
          title="Overview"
          description="A compact snapshot of active users, retention, and release health."
        />
      </TabsContent>
      <TabsContent value="analytics">
        <Panel
          icon={<BarChart3 aria-hidden="true" className="size-4" />}
          title="Analytics"
          description="Use arrow keys to move between tabs and Enter in manual mode."
        />
      </TabsContent>
      <TabsContent value="notifications">
        <Panel
          icon={<Bell aria-hidden="true" className="size-4" />}
          title="Notifications"
          description="Control email, webhook, and product alert delivery."
        />
      </TabsContent>
    </Tabs>
  );
}

export function TabsManualPreview() {
  return (
    <Tabs
      defaultValue="preview"
      activationMode="manual"
      className="w-full max-w-md"
    >
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
        <TabsTrigger value="api">API</TabsTrigger>
      </TabsList>

      <TabsContent value="preview">
        <Panel
          icon={<BarChart3 aria-hidden="true" className="size-4" />}
          title="Manual activation"
          description="Arrow keys move focus. Press Enter or Space to activate the focused tab."
        />
      </TabsContent>
      <TabsContent value="code">
        <Panel
          icon={<Settings aria-hidden="true" className="size-4" />}
          title="Code"
          description="Manual mode is useful when tab panels are expensive to render."
        />
      </TabsContent>
      <TabsContent value="api">
        <Panel
          icon={<UserRound aria-hidden="true" className="size-4" />}
          title="API"
          description="Use value and onValueChange for controlled tab state."
        />
      </TabsContent>
    </Tabs>
  );
}

function Panel({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-radius border border-border bg-canvas text-primary">
        {icon}
      </span>
      <span>
        <span className="block font-semibold text-fg">{title}</span>
        <span className="mt-1 block text-sm text-fg-muted">{description}</span>
      </span>
    </div>
  );
}
