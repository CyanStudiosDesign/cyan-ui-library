"use client";

import { Rating } from "@/components/ui/rating";
import * as React from "react";

export function RatingInteractivePreview() {
  const [rating, setRating] = React.useState(3);

  return (
    <div className="w-full max-w-xs">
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
    <div className="w-full max-w-xs">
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
    <div className="w-full max-w-xs">
      <div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <Rating.Full value={5} />

        <span className="text-xs font-mono text-fg-subtle">
          5 out of 5 stars
        </span>
      </div>
    </div>
  );
}
