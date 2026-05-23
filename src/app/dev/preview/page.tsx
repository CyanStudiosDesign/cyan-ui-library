"use client";
// src/app/preview/page.tsx

import { useState, useMemo } from "react";
import { registry, ComponentEntry } from "@/preview/registry";

// ── Group registry by category ───────────────────────────────
function groupByCategory(entries: ComponentEntry[]) {
  return entries.reduce<Record<string, ComponentEntry[]>>((acc, entry) => {
    if (!acc[entry.category]) acc[entry.category] = [];
    acc[entry.category].push(entry);
    return acc;
  }, {});
}

export default function PreviewPage() {
  const [activeId, setActiveId] = useState<string>(registry[0]?.id ?? "");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return registry;
    return registry.filter(
      (e) =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const groups = groupByCategory(filtered);
  const active = registry.find((e) => e.id === activeId);

  return (
    <div className="flex h-screen bg-canvas text-fg overflow-hidden">
      {/* ── Sidebar ─────────────────────────────────────── */}
      <aside className="w-56 shrink-0 border-r border-border flex flex-col bg-surface">
        {/* Logo / title */}
        <div className="px-4 py-4 border-b border-border">
          <p className="text-xs text-fg-muted font-medium uppercase tracking-widest mb-0.5">
            UI Library
          </p>
          <p className="text-sm font-medium text-fg">Preview</p>
        </div>

        {/* Search */}
        <div className="px-3 py-3 border-b border-border">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search…"
            className="w-full bg-canvas border border-border rounded-md px-3 py-1.5 text-xs text-fg placeholder:text-fg-subtle focus-ring-visible outline-none"
          />
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2">
          {Object.keys(groups).length === 0 ? (
            <p className="px-4 py-3 text-xs text-fg-muted">No results</p>
          ) : (
            Object.entries(groups).map(([category, entries]) => (
              <div key={category} className="mb-1">
                <p className="px-4 py-1.5 text-[10px] font-medium text-fg-muted uppercase tracking-widest">
                  {category}
                </p>
                {entries.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => setActiveId(entry.id)}
                    className={[
                      "w-full text-left px-4 py-2 text-sm transition-colors focus-ring-visible",
                      activeId === entry.id
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-fg-muted hover:bg-subtle hover:text-fg",
                    ].join(" ")}
                  >
                    {entry.name}
                  </button>
                ))}
              </div>
            ))
          )}
        </nav>

        {/* Count */}
        <div className="px-4 py-3 border-t border-border">
          <p className="text-[10px] text-fg-subtle">
            {registry.length} component{registry.length !== 1 ? "s" : ""}
          </p>
        </div>
      </aside>

      {/* ── Main canvas ─────────────────────────────────── */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header bar */}
        <header className="h-12 shrink-0 border-b border-border flex items-center px-6 gap-3 bg-surface">
          {active && (
            <>
              <span className="text-xs text-fg-muted">{active.category}</span>
              <span className="text-fg-muted text-xs">/</span>
              <span className="text-sm font-medium text-fg">{active.name}</span>
            </>
          )}
        </header>

        {/* Preview area */}
        <div className="flex-1 overflow-auto p-10 flex items-start justify-start">
          {active ? (
            <div className="w-full">{active.preview}</div>
          ) : (
            <div className="text-sm text-fg-muted">
              Select a component from the sidebar.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
