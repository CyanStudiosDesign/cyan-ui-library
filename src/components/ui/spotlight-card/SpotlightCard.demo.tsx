"use client";

import { SpotlightCard } from "./SpotlightCard";

export function Playground({ values }: { values: Record<string, string> }) {
  const spotlightSize = values.spotlightSize ? Number(values.spotlightSize) : 360;
  const spotlightColor = values.spotlightColor || "rgba(56, 189, 248, 0.22)";

  return (
    <SpotlightCard
      spotlightSize={spotlightSize}
      spotlightColor={spotlightColor}
      className="max-w-md"
    >
      <h3 className="text-lg font-medium text-fg">Spotlight Card</h3>
      <p className="mt-2 text-sm text-fg-muted">
        Move your cursor across the surface to illuminate the border and backdrop.
      </p>
    </SpotlightCard>
  );
}

export function DefaultPreview() {
  return (
    <SpotlightCard className="max-w-md">
      <h3 className="text-lg font-medium text-fg">Source-owned UI</h3>
      <p className="mt-2 text-sm text-fg-muted">
        Hover to reveal a smooth radial spotlight that tracks your cursor.
      </p>
    </SpotlightCard>
  );
}
