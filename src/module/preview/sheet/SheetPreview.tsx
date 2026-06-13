"use client";

import React, { useState } from "react";
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet/sheet";

export function SheetDefaultPreview() {
  return (
    <div className="">
      <Sheet side="bottom">
        <SheetTrigger className="flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
          <span>CLICK ME!</span>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">
              Filter Configuration
            </SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Refine and scope the metrics workspace collection parameters
              currently displayed on your active layout cards.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">
                Environment Scope
              </label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Production Edge Clusters</option>
                <option>Staging Core Sandboxes</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export function SheetSettingsPreview() {
  return (
    <div className="w-full max-w-md">
      <Sheet>
        <SheetTrigger className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium">
          Open Settings
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">
              Workspace Settings
            </SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Configure editor behavior and workspace preferences.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Theme</label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>System</option>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">
                Font Size
              </label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export function SheetProfilePreview() {
  return (
    <div className="w-full max-w-md">
      <Sheet>
        <SheetTrigger className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-medium">
          Open Profile
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">
              Account Profile
            </SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Manage personal information associated with your workspace.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Role</label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Administrator</option>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}