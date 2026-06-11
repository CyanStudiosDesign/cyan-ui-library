import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="w-full max-w-sm p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4 mx-auto">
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
</div>`;

export const skeletonDoc: ComponentDoc = {
  slug: "skeleton",
  title: "Skeleton",
  description:
    "A minimal, pulsing content placeholder element used to construct low-fidelity wireframe states during asynchronous data fetching periods.",

  installation: {
    command: "cyan add skeleton",
    manual: [
      "Copy the skeleton component primitive file into your components/ui directory.",
      "Ensure your Tailwind configuration contains a fluid implementation layout rule for the standard animate-pulse transition layer.",
    ],
  },

  usage: {
    importCode: `import { Skeleton } from "@/components/ui/skeleton";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "loading-card",
      title: "Content Card Wireframe",
      description: "Demonstrates micro-composition layout matching. Combines circular avatar and varying length rectangular content blocks to gracefully simulate an incoming user card view structure.",
      previewKey: "skeleton-card",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS layout classes forwarded to establish explicit width dimensions, custom height scales, or border-radius configurations via the cn() helper.",
    },
  ],
};