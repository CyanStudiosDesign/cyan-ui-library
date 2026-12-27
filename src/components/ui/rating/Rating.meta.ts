import type { ComponentMeta } from "@/registry/types";

export const ratingMeta: ComponentMeta = {
  "slug": "rating",
  "title": "Rating",
  "category": "inputs",
  "description": "A star rating system available in two modes: an interactive full-star bar for submitting reviews, and a static half-star bar with 0.5 precision for displaying product review scores.",
  "installation": {
    "command": "cyan ui rating",
    "manual": [
      "Copy the rating components directly into your local components/ui directory.",
      "Verify your Tailwind layers map standard palette utilities (like text-yellow-400 and text-gray-300)."
    ]
  },
  "usage": {
    "importCode": "import { Rating } from \"@/components/ui/rating\";",
    "exampleCode": "import * as React from \"react\";\nimport { Rating } from \"@/components/ui/rating\";\n\nexport default function RatingDemo() {\n  const [rating, setRating] = React.useState(3);\n\n  return (\n    <div className=\"w-full max-w-xs mx-auto\">\n      <div className=\"flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n        <Rating.Full value={rating} onChange={setRating} />\n        <span className=\"text-xs font-mono text-fg-subtle\">\n          {rating} out of 5 stars\n        </span>\n      </div>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "type",
        "label": "Type",
        "defaultValue": "full",
        "options": [
          ["full", "Full Stars"],
          ["half", "Half Stars"]
        ]
      },
      {
        "type": "boolean",
        "name": "readOnly",
        "label": "Read Only",
        "defaultValue": false
      },
      {
        "type": "range",
        "name": "value",
        "label": "Value (for Half / Read-Only)",
        "defaultValue": 3.5,
        "min": 0,
        "max": 5,
        "step": 0.5
      }
    ],
    "code": (values, importCode) => {
      if (values.type === "half") {
        return values.readOnly === "true"
          ? `${importCode}\n\n<Rating.Half value={${values.value ?? "3.5"}} readOnly />`
          : `${importCode}\n\n<Rating.Half value={rating} onChange={setRating} />`;
      }
      if (values.readOnly === "true") {
        return `${importCode}\n\n<Rating.Full value={${values.value ?? "3.5"}} readOnly />`;
      }
      return `${importCode}\n\n<Rating.Full value={rating} onChange={setRating} />`;
    }
  },
  "examples": [
    {
      "id": "rating-interactive",
      "title": "Star Rating",
      "description": "Interactive full-star picker with configurable half-star and read-only modes in Customize.",
      "demo": "RatingInteractivePreview",
      "code": "import * as React from \"react\";\nimport { Rating } from \"@/components/ui/rating\";\n\nexport default function RatingDemo() {\n  const [rating, setRating] = React.useState(3);\n\n  return (\n    <div className=\"flex flex-col items-center gap-1.5\">\n      <Rating.Full value={rating} onChange={setRating} />\n      <span className=\"text-xs font-mono text-fg-subtle\">{rating} out of 5 stars</span>\n    </div>\n  );\n}"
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
