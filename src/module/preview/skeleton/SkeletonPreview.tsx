"use client";

import { Skeleton } from "@/components/ui/skeleton/skeleton";

export function SkeletonDefaultPreview() {
  return (
    <div className="w-full max-w-sm">
      <div className="p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full shrink-0" />

          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>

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
    <div className="w-full max-w-sm">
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
    <div className="w-full max-w-sm">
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
