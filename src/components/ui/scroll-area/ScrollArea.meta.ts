import type { ComponentMeta } from "@/registry/types";

export const scrollAreaMeta: ComponentMeta = {
  "slug": "scroll-area",
  "title": "Scroll Area",
  "category": "layout",
  "gridSpan": "1x2",
  "description": "A clean vertical scroll container used to present densely packed text rows or list logs within a fixed-height box layout gracefully.",
  "installation": {
    "command": "cyan ui scroll-area",
    "manual": [
      "Copy the scroll-area component file directly into your local components/ui directory.",
      "Verify your theme tokens declare your base border styles and foreground text metrics cleanly."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { ScrollArea } from \"@/components/ui/scroll-area\";",
    "exampleCode": "import { ScrollArea } from \"@/components/ui/scroll-area\";\n\nexport default function ScrollAreaDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <ScrollArea\n        title=\"Tags\"\n        items={[\n          \"v1.2.0-beta.50\",\n          \"v1.2.0-beta.49\",\n          \"v1.2.0-beta.48\",\n          \"v1.2.0-beta.47\",\n          \"v1.2.0-beta.46\",\n          \"v1.2.0-beta.45\"\n        ]}\n        height=\"240px\"\n      />\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "scroll-area-default",
      "title": "Default Version Tags List",
      "description": "Standard base container displaying release tracking tag metrics inside a compact vertical layout.",
      "demo": "ScrollAreaDefaultPreview",
      "code": "import { ScrollArea } from \"@/components/ui/scroll-area\";\n\nexport default function ScrollAreaDefaultDemo() {\n  return (\n    <div className=\"\">\n      <ScrollArea\n        title=\"Tags\"\n        items={[\n          \"v1.2.0-beta.50\",\n          \"v1.2.0-beta.49\",\n          \"v1.2.0-beta.48\",\n          \"v1.2.0-beta.47\",\n          \"v1.2.0-beta.46\",\n          \"v1.2.0-beta.45\",\n        ]}\n        height=\"240px\"\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "scroll-area-releases",
      "title": "Release Production History",
      "description": "An isolated logging stream showcasing historical semantic version benchmarks with explicit scrolling threshold metrics.",
      "demo": "ScrollAreaReleasesPreview",
      "code": "import { ScrollArea } from \"@/components/ui/scroll-area\";\n\nexport default function ScrollAreaReleasesDemo() {\n  return (\n    <div className=\"\">\n      <ScrollArea\n        title=\"Release History\"\n        items={[\n          \"v2.0.0\",\n          \"v1.9.8\",\n          \"v1.9.7\",\n          \"v1.9.6\",\n          \"v1.9.5\",\n          \"v1.9.4\",\n          \"v1.9.3\",\n          \"v1.9.2\",\n        ]}\n        height=\"240px\"\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "scroll-area-dependencies",
      "title": "Package Dependency Tracking Matrix",
      "description": "Demonstrates how text string list parameters render cleanly within dedicated box constraint structures.",
      "demo": "ScrollAreaDependenciesPreview",
      "code": "import { ScrollArea } from \"@/components/ui/scroll-area\";\n\nexport default function ScrollAreaDependenciesDemo() {\n  return (\n    <div className=\"\">\n      <ScrollArea\n        title=\"Dependencies\"\n        items={[\n          \"react\",\n          \"next\",\n          \"tailwindcss\",\n          \"typescript\",\n          \"framer-motion\",\n          \"radix-ui\",\n          \"clsx\",\n          \"lucide-react\",\n        ]}\n        height=\"240px\"\n      />\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "items",
      "type": "string[]",
      "description": "An array of text string options to load and display cleanly inside the scroll list grid matrix."
    },
    {
      "name": "title",
      "type": "string",
      "description": "An optional header descriptive label written in tiny capitals at the topmost margin line of the container box."
    },
    {
      "name": "height",
      "type": "string",
      "defaultValue": "\"300px\"",
      "description": "The strict physical height layout limit (such as 240px or 20rem) applied to the box container frame track before scroll bars show up."
    }
  ]
};
