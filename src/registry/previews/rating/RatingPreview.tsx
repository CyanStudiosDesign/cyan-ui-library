"use client";

import { Rating } from "@/components/ui/rating";
import * as React from "react";

export function RatingInteractivePreview() {
  const [rating, setRating] = React.useState(3);

  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <Rating.Full value={rating} onChange={setRating} />

        <span className="text-xs font-mono text-fg-subtle">
          {rating} out of 5 stars
        </span>
      </div>
    </div>
  );
}

export function RatingReadOnlyPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <Rating.Half value={4.5} />

        <span className="text-xs font-mono text-fg-subtle">
          4.5 out of 5 stars (Read-Only)
        </span>
      </div>
    </div>
  );
}

export function RatingDefaultPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <Rating.Full value={5} />

        <span className="text-xs font-mono text-fg-subtle">
          5 out of 5 stars
        </span>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function RatingVariantsPreview() {
  const [rating, setRating] = React.useState(3);

  return (
    <div className="flex flex-col gap-8 w-full max-w-sm mx-auto">
      {/* Category 1: Clickable Selection Row */}
      <div className="flex flex-col items-center gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Interactive Form Picker</span>
        <Rating.Full value={rating} onChange={setRating} />
        <span className="text-xs font-mono text-fg-subtle">{rating} / 5 Stars</span>
      </div>

      {/* Category 2: Display-Only Fractional Stars */}
      <div className="flex flex-col items-center gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Read-Only Review Metric</span>
        <Rating.Half value={4.5} />
        <span className="text-xs font-mono text-fg-subtle">4.5 / 5 Stars</span>
      </div>
    </div>
  );
}