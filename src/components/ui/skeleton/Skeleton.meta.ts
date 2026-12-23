import type { ComponentMeta } from "@/registry/types";

export const skeletonMeta: ComponentMeta = {
  "slug": "skeleton",
  "title": "Skeleton",
  "category": "feedback",
  "description": "A pulsing placeholder shape used to mimic the layout of loading content, providing a smooth user experience while data loads asynchronously.",
  "installation": {
    "command": "cyan add skeleton",
    "manual": [
      "Copy the skeleton component file directly into your local components/ui directory.",
      "Ensure your Tailwind configuration includes support for the native animate-pulse structural animation utility."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Skeleton } from \"@/components/ui/skeleton\";",
    "exampleCode": "import { Skeleton } from \"@/components/ui/skeleton\";\n\nexport default function SkeletonDemo() {\n  return (\n    <div className=\"w-full max-w-sm p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4 mx-auto\">\n      <div className=\"flex items-center gap-3\">\n        {/* Circular Media Loading Placeholder */}\n        <Skeleton className=\"h-10 w-10 rounded-full shrink-0\" />\n        \n        {/* Text Line Placeholders */}\n        <div className=\"space-y-1.5 flex-1\">\n          <Skeleton className=\"h-4 w-1/3\" />\n          <Skeleton className=\"h-3 w-1/2\" />\n        </div>\n      </div>\n\n      {/* Block Detail Content Placeholder */}\n      <div className=\"space-y-2 pt-2\">\n        <Skeleton className=\"h-3 w-full\" />\n        <Skeleton className=\"h-3 w-full\" />\n        <Skeleton className=\"h-3 w-3/4\" />\n      </div>\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "skeleton-arrangements",
      "title": "Wireframe Layout Configurations",
      "description": "Bundled layouts displaying an mock profile content block placeholder alongside a standalone card structure.",
      "demo": "SkeletonVariantsPreview",
      "code": "import { Skeleton } from \"@/components/ui/skeleton\";\n\nexport default function SkeletonVariantsGroup() {\n  return (\n    <div className=\"grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-xl\">\n      {/* 1. Profile Post Wireframe Placeholder Layout */}\n      <div className=\"p-4 bg-surface border border-border rounded-xl space-y-3\">\n        <div className=\"flex items-center gap-3\">\n          <Skeleton className=\"h-9 w-9 rounded-full shrink-0\" />\n          <div className=\"space-y-1 flex-1\">\n            <Skeleton className=\"h-3.5 w-1/4\" />\n            <Skeleton className=\"h-2.5 w-1/3\" />\n          </div>\n        </div>\n        <div className=\"space-y-2 pt-1\">\n          <Skeleton className=\"h-3 w-full\" />\n          <Skeleton className=\"h-3 w-5/6\" />\n        </div>\n      </div>\n\n      {/* 2. Simplified Standalone Block Shape Placeholder Layout */}\n      <div className=\"p-4 bg-surface border border-border rounded-xl flex flex-col gap-3\">\n        <Skeleton className=\"h-24 w-full rounded-lg\" />\n        <Skeleton className=\"h-4 w-1/2\" />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style and layout utilities forwarded onto the placeholder div to define specific heights, widths, and rounding rules via your cn() merge utility tool."
    }
  ]
};
