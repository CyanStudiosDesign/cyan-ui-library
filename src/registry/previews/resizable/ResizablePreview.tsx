"use client";

import { Resizable } from "@/components/ui/resizable";

export function ResizableHorizontalPreview() {
  return (
    <div className="w-full mx-auto">
      <Resizable
        className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
        leftPanel={
          <div className="flex h-full items-center justify-center bg-surface text-xs font-mono text-fg-muted">
            Left Panel View
          </div>
        }
        rightPanel={
          <div className="flex h-full items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">
            Right Panel View
          </div>
        }
      />
    </div>
  );
}

export function ResizableVerticalPreview() {
  return (
    <div className="w-full mx-auto">
      <Resizable
        direction="vertical"
        className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
        leftPanel={
          <div className="w-full h-full flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">
            Top Panel View
          </div>
        }
        rightPanel={
          <div className="w-full h-full flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">
            Bottom Panel View
          </div>
        }
      />
    </div>
  );
}

export function ResizableNestedPreview() {
  return (
    <div className="w-full mx-auto">
      <Resizable
        className="h-112.5 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
        leftPanel={
          <div className="h-full w-full flex items-center justify-center bg-surface text-xs font-mono text-fg-muted ">
            Sidebar Hub
          </div>
        }
        rightPanel={
          <Resizable
            direction="vertical"
            leftPanel={
              <div className="w-full h-full flex items-center justify-center bg-subtle/20 text-xs font-mono text-fg-muted">
                Code Workspace
              </div>
            }
            rightPanel={
              <div className="w-full h-full flex items-center justify-center bg-subtle/50 text-xs font-mono text-fg-muted">
                Terminal Output
              </div>
            }
          />
        }
      />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ResizableVariantsPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mx-auto">
      {/* 1. Horizontal Split Layout */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Column Resizing (Horizontal)</span>
        <Resizable
          className="h-64 border border-border rounded-xl overflow-hidden bg-canvas"
          leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Left</div>}
          rightPanel={<div className="h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Right</div>}
        />
      </div>

      {/* 2. Vertical Split Layout */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Row Resizing (Vertical)</span>
        <Resizable
          direction="vertical"
          className="h-64 border border-border rounded-xl overflow-hidden bg-canvas"
          leftPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Top</div>}
          rightPanel={<div className="w-full h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Bottom</div>}
        />
      </div>
    </div>
  );
}