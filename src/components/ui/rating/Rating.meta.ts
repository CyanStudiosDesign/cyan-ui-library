import type { ComponentMeta } from "@/registry/types";

export const ratingMeta: ComponentMeta = {
  "slug": "rating",
  "title": "Rating",
  "category": "inputs",
  "description": "A star rating system available in two modes: an interactive full-star bar for submitting reviews, and a static half-star bar with 0.5 precision for displaying product review scores.",
  "installation": {
    "command": "cyan add rating",
    "manual": [
      "Copy the rating components directly into your local components/ui directory.",
      "Verify your Tailwind layers map standard palette utilities (like text-yellow-400 and text-gray-300)."
    ]
  },
  "usage": {
    "importCode": "import { Rating } from \"@/components/ui/rating\";",
    "exampleCode": "import * as React from \"react\";\nimport { Rating } from \"@/components/ui/rating\";\n\nexport default function RatingDemo() {\n  const [rating, setRating] = React.useState(3);\n\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n        <Rating.Full value={rating} onChange={setRating} />\n        <span className=\"text-xs font-mono text-fg-subtle\">\n          {rating} out of 5 stars\n        </span>\n      </div>\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "rating-default",
      "title": "Default Maximum Score",
      "description": "Standard static baseline configuration demonstrating a fully colored 5-star metric state.",
      "demo": "RatingDefaultPreview",
      "code": "import { Rating } from \"@/components/ui/rating\";\n\nexport default function RatingDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n        <Rating.Full value={5} />\n        <span className=\"text-xs font-mono text-fg-subtle\">\n          5 out of 5 stars\n        </span>\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "rating-interactive",
      "title": "Interactive Form Picker",
      "description": "A clickable full-star selection row linked directly to local React state hooks for submission forms.",
      "demo": "RatingInteractivePreview",
      "code": "import * as React from \"react\";\nimport { Rating } from \"@/components/ui/rating\";\n\nexport default function RatingInteractiveDemo() {\n  const [rating, setRating] = React.useState(3);\n\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n        <Rating.Full value={rating} onChange={setRating} />\n        <span className=\"text-xs font-mono text-fg-subtle\">\n          {rating} out of 5 stars\n        </span>\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "rating-readonly",
      "title": "Read-Only Fractional Display",
      "description": "A non-interactive display metric supporting precise fractional half-star rendering profiles.",
      "demo": "RatingReadOnlyPreview",
      "code": "import { Rating } from \"@/components/ui/rating\";\n\nexport default function RatingReadOnlyDemo() {\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n        <Rating.Half value={4.5} />\n        <span className=\"text-xs font-mono text-fg-subtle\">\n          4.5 out of 5 stars (Read-Only)\n        </span>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "Rating.Full.value",
      "type": "number",
      "description": "The current selected integer score showing how many stars should fill up with color."
    },
    {
      "name": "Rating.Full.onChange",
      "type": "(value: number) => void",
      "description": "A callback function triggered when a user clicks an individual star button to update the rating."
    },
    {
      "name": "Rating.Half.value",
      "type": "number",
      "description": "The precise float score value (like 3.5 or 4.5) used to fill and crop the partial background layout."
    },
    {
      "name": "totalStars",
      "type": "number",
      "defaultValue": "5",
      "description": "The absolute maximum number of stars to display in the row grid matrix."
    }
  ]
};
