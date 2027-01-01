"use client";

import { useState } from "react";
import { Search } from "./Search";

export function Playground({ values }: { values: Record<string, string> }) {
  const give = Number(values.give ?? "50");
  const spring = Number(values.spring ?? "20");
  const width = Number(values.width ?? "260");
  const corner = Number(values.corner ?? "24");
  const [query, setQuery] = useState("");

  return (
    <div className="flex min-h-[140px] w-full flex-col items-center justify-center gap-3 p-6">
      <Search
        value={query}
        onValueChange={setQuery}
        give={Number.isFinite(give) ? give : 50}
        spring={Number.isFinite(spring) ? spring : 20}
        width={Number.isFinite(width) ? width : 260}
        corner={Number.isFinite(corner) ? corner : 24}
        placeholder="Search components..."
      />
      {query && (
        <p className="text-xs text-fg-muted">
          Searching for <span className="font-medium text-fg">{query}</span>
        </p>
      )}
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex min-h-[110px] w-full items-center justify-center p-4">
      <Search placeholder="Search..." />
    </div>
  );
}
