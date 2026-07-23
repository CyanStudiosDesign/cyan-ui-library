"use client";

import { Skeleton } from "@/components/ui/skeleton/Skeleton";

export function SkeletonDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4">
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
    </div>
  );
}

export function SkeletonCardPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4">
        <Skeleton className="h-32 w-full rounded-lg" />

        <div className="space-y-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonListPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-full shrink-0" />

            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function SkeletonVariantsPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-xl mx-auto">
      {/* 1. Profile Post Wireframe Placeholder Layout */}
      <div className="p-4 bg-surface border border-border rounded-xl space-y-3 shadow-sm">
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
      <div className="p-4 bg-surface border border-border rounded-xl flex flex-col gap-3 shadow-sm">
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}