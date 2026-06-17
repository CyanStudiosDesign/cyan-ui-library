import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import * as React from "react";
import { Rating } from "@/components/ui/rating";

export default function RatingDemo() {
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
}`;

export const ratingDoc: ComponentDoc = {
  slug: "rating",
  title: "Rating",
  description:
    "A star rating system available in two modes: an interactive full-star bar for submitting reviews, and a static half-star bar with 0.5 precision for displaying product review scores.",

  installation: {
    command: "cyan add rating",
    manual: [
      "Copy the rating components directly into your local components/ui directory.",
      "Verify your Tailwind layers map standard palette utilities (like text-yellow-400 and text-gray-300).",
    ],
  },

  usage: {
    importCode: `import { Rating } from "@/components/ui/rating";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "rating-default",
      title: "Default Maximum Score",
      description: "Standard static baseline configuration demonstrating a fully colored 5-star metric state.",
      previewKey: "rating-default",
      code: `import { Rating } from "@/components/ui/rating";

export default function RatingDefaultDemo() {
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
}`,
    },
    {
      id: "rating-interactive",
      title: "Interactive Form Picker",
      description: "A clickable full-star selection row linked directly to local React state hooks for submission forms.",
      previewKey: "rating-interactive",
      code: `import * as React from "react";
import { Rating } from "@/components/ui/rating";

export default function RatingInteractiveDemo() {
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
}`,
    },
    {
      id: "rating-readonly",
      title: "Read-Only Fractional Display",
      description: "A non-interactive display metric supporting precise fractional half-star rendering profiles.",
      previewKey: "rating-readonly",
      code: `import { Rating } from "@/components/ui/rating";

export default function RatingReadOnlyDemo() {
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
}`,
    },
  ],

  props: [
    {
      name: "Rating.Full.value",
      type: "number",
      description: "The current selected integer score showing how many stars should fill up with color.",
    },
    {
      name: "Rating.Full.onChange",
      type: "(value: number) => void",
      description: "A callback function triggered when a user clicks an individual star button to update the rating.",
    },
    {
      name: "Rating.Half.value",
      type: "number",
      description: "The precise float score value (like 3.5 or 4.5) used to fill and crop the partial background layout.",
    },
    {
      name: "totalStars",
      type: "number",
      defaultValue: "5",
      description: "The absolute maximum number of stars to display in the row grid matrix.",
    },
  ],
};