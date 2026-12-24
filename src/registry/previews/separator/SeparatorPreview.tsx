"use client";

import { Separator } from "@/components/ui/separator";

export function SeparatorDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <div className="space-y-1">
          <h4 className="text-sm font-medium text-fg">Cyan Core Pipeline</h4>

          <p className="text-xs text-fg-muted">
            An open-source interface rendering kit designed for developers.
          </p>
        </div>

        <Separator variant="horizontal" />

        <div className="flex h-5 px-4 justify-evenly items-center gap-4 text-xs font-mono text-fg-subtle">
          <span>Docs</span>
          <Separator variant="vertical" />
          <span>Source Logs</span>
          <Separator variant="vertical" />
          <span>Sandbox</span>
        </div>
      </div>
    </div>
  );
}

export function SeparatorNavigationPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <h4 className="text-sm font-medium text-fg">Navigation Links</h4>

        <Separator variant="horizontal" />

        <div className="flex h-5 justify-around items-center gap-4 text-xs font-mono text-fg-subtle">
          <span>Home</span>
          <Separator variant="vertical" />
          <span>Products</span>
          <Separator variant="vertical" />
          <span>Pricing</span>
          <Separator variant="vertical" />
          <span>Contact</span>
        </div>
      </div>
    </div>
  );
}

export function SeparatorProfilePreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <div className="space-y-1">
          <h4 className="text-sm font-medium text-fg">Developer Profile</h4>

          <p className="text-xs text-fg-muted">
            Building modern UI systems and design tooling.
          </p>
        </div>

        <Separator variant="horizontal" />

        <div className="flex h-5 justify-around items-center gap-4 text-xs font-mono text-fg-subtle">
          <span>GitHub</span>
          <Separator variant="vertical" />
          <span>Portfolio</span>
          <Separator variant="vertical" />
          <span>LinkedIn</span>
        </div>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function SeparatorVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
      {/* Category 1: Horizontal Content Splitter */}
      <div className="flex flex-col gap-2 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted">
          Horizontal Row Divider
        </span>
        <div className="text-sm py-1 text-fg">Top Row Section</div>
        <Separator variant="horizontal" />
        <div className="text-sm py-1 text-fg">Bottom Row Section</div>
      </div>

      {/* Category 2: Vertical Navigation Item Splitter */}
      <div className="flex flex-col gap-2 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted">
          Vertical Inline Link Dividers
        </span>
        <div className="flex h-5 items-center gap-4 text-sm text-fg-muted">
          <span>Feed</span>
          <Separator variant="vertical" />
          <span>Messages</span>
          <Separator variant="vertical" />
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
}
