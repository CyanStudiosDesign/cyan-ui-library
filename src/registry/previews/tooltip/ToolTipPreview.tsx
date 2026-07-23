"use client";

import Tooltip from "@/components/ui/tooltip/Tooltip";
import { Heart, Share } from "lucide-react";

export function TooltipDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex justify-center p-12 bg-surface border border-border rounded-xl shadow-sm">
        <Tooltip
          tooltipText="Add to workspace library"
          position="top"
          duration={200}
        >
          <button className="px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
            Hover Over Me
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

export function TooltipPositionsPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex items-center gap-4 p-4 bg-surface border border-border rounded-xl shadow-sm w-fit mx-auto">
        <Tooltip tooltipText="Bookmark Item" position="top">
          <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </Tooltip>

        <Tooltip tooltipText="Share Resource" position="bottom">
          <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

export function TooltipActionsPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex items-center justify-center gap-3 p-8 bg-surface border border-border rounded-xl shadow-sm">
        <Tooltip tooltipText="Edit Record">
          <button className="px-3 py-2 border border-border rounded-md text-sm">
            Edit
          </button>
        </Tooltip>

        <Tooltip tooltipText="Delete Record">
          <button className="px-3 py-2 border border-border rounded-md text-sm">
            Delete
          </button>
        </Tooltip>

        <Tooltip tooltipText="Duplicate Record">
          <button className="px-3 py-2 border border-border rounded-md text-sm">
            Duplicate
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function TooltipVariantsPreview() {
  return (
    <div className="flex items-center gap-4 p-4 bg-surface border border-border rounded-xl shadow-sm w-fit mx-auto">
      {/* Category 1: Tooltip Popover Oriented Above */}
      <Tooltip tooltipText="Bookmark Item" position="top">
        <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </Tooltip>

      {/* Category 2: Tooltip Popover Oriented Below */}
      <Tooltip tooltipText="Share Resource" position="bottom">
        <button className="p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors">
          <Share className="w-4 h-4" />
        </button>
      </Tooltip>
    </div>
  );
}