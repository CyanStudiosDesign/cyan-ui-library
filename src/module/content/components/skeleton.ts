import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDemo() {
  return (
    <div className="w-full max-w-sm p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4 mx-auto">
      <div className="flex items-center gap-3">
        {/* Circular Media Loading Placeholder */}
        <Skeleton className="h-10 w-10 rounded-full shrink-0" />
        
        {/* Text Line Placeholders */}
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>

      {/* Block Detail Content Placeholder */}
      <div className="space-y-2 pt-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  );
}`;

export const skeletonDoc: ComponentDoc = {
  slug: "skeleton",
  title: "Skeleton",
  description:
    "A pulsing placeholder shape used to mimic the layout of loading content, providing a smooth user experience while data loads asynchronously.",

  installation: {
    command: "cyan add skeleton",
    manual: [
      "Copy the skeleton component file directly into your local components/ui directory.",
      "Ensure your Tailwind configuration includes support for the native animate-pulse structural animation utility.",
    ],
  },

  usage: {
    importCode: `import { Skeleton } from "@/components/ui/skeleton";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "skeleton-arrangements",
      title: "Wireframe Layout Configurations",
      description: "Bundled layouts displaying an mock profile content block placeholder alongside a standalone card structure.",
      previewKey: "skeleton-variants",
      code: `import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonVariantsGroup() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-xl">
      {/* 1. Profile Post Wireframe Placeholder Layout */}
      <div className="p-4 bg-surface border border-border rounded-xl space-y-3">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-full shrink-0" />
          <div className="space-y-1 flex-1">
            <Skeleton className="h-3.5 w-1/4" />
            <Skeleton className="h-2.5 w-1/3" />
          </div>
        </div>
        <div className="space-y-2 pt-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </div>

      {/* 2. Simplified Standalone Block Shape Placeholder Layout */}
      <div className="p-4 bg-surface border border-border rounded-xl flex flex-col gap-3">
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style and layout utilities forwarded onto the placeholder div to define specific heights, widths, and rounding rules via your cn() merge utility tool.",
    },
  ],
};