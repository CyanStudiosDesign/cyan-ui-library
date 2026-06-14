"use client";

import { Separator } from "@/components/ui/separator/Separator";

export function SeparatorDefaultPreview() {
  return (
    <div className="w-full max-w-sm">
      <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <div className="space-y-1">
          <h4 className="text-sm font-medium text-fg">Cyan Core Pipeline</h4>

          <p className="text-xs text-fg-muted">
            An open-source interface rendering kit designed for developers.
          </p>
        </div>

        <Separator variant="horizontal" />

        <div className="flex h-5 justify-around items-center gap-4 text-xs font-mono text-fg-subtle">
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
    <div className="w-full max-w-sm">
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
    <div className="w-full max-w-sm">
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
