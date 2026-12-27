import type { ComponentMeta } from "@/registry/types";

export const wavyNavbarMeta: ComponentMeta = {
  "slug": "wavy-navbar",
  "title": "Wavy Navbar",
  "category": "navigation",
  "isNew": true,
  "gridSpan": "1x2",
  "description": "A translucent navigation bar with a pill that stretches as it follows the pointer.",
  "installation": {
    "manual": [
      "Copy src/components/ui/wavy-navbar and src/motion/wavy.ts, src/motion/useWavyMotion.ts, and src/motion/WavyMergeGroup.tsx. Use Cyan’s theme tokens."
    ]
  },
  "dependencies": {
    "peerDependencies": [
      "react"
    ]
  },
  "usage": {
    "importCode": "import { WavyNavbar } from \"@/components/ui/wavy-navbar\";",
    "exampleCode": "<WavyNavbar\n  aria-label=\"Product views\"\n  items={[\n    { value: \"overview\", label: \"Overview\" },\n    { value: \"details\", label: \"Details\" },\n    { value: \"compare\", label: \"Compare\" },\n    { value: \"pricing\", label: \"Pricing\" },\n  ]}\n/>"
  },
  "examples": [
    {
      "id": "default",
      "title": "Product navigation",
      "demo": "WavyNavbarPreview",
      "code": "<WavyNavbar\n  aria-label=\"Product views\"\n  items={[\n    { value: \"overview\", label: \"Overview\" },\n    { value: \"details\", label: \"Details\" },\n    { value: \"compare\", label: \"Compare\" },\n    { value: \"pricing\", label: \"Pricing\" },\n  ]}\n/>"
    }
  ],
  "props": [
    {
      "name": "items",
      "type": "readonly WavyNavbarItem[]",
      "description": "Items with unique values and labels. Set href for a link or disabled to prevent selection."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Controlled selected value."
    },
    {
      "name": "defaultValue",
      "type": "string",
      "defaultValue": "First enabled item",
      "description": "Initial value for an uncontrolled navbar."
    },
    {
      "name": "onValueChange",
      "type": "(value: string, item: WavyNavbarItem) => void",
      "description": "Called when an item is selected."
    },
    {
      "name": "hoverPreview",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Moves the pill on hover and returns it to the selection when the pointer leaves."
    },
    {
      "name": "smoothness",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Higher values give the pill a slower spring, from 0 to 1."
    },
    {
      "name": "aria-label",
      "type": "string",
      "defaultValue": "\"Navigation\"",
      "description": "Accessible name for the navigation landmark."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Classes applied to the nav element."
    }
  ]
};
