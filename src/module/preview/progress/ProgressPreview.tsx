"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress/Progress";

export function ProgressDefaultPreview() {
  return (
    <div className="max-w-sm mx-auto">
      <Progress value={50} />
    </div>
  );
}

export function ProgressAnimatedPreview() {
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((previous) => (previous >= 100 ? 15 : previous + 25));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-sm space-y-3 rounded-xl border border-border bg-surface p-5 shadow-sm mx-auto">
      <div className="flex justify-between text-xs text-fg-muted">
        <span>Task Synchronization</span>
        <span className="font-bold text-fg">{progress}%</span>
      </div>

      <Progress value={progress} className="h-2 w-full" />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ProgressVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
      {/* Category 1: Fixed Status Benchmarks */}
      <div className="flex flex-col gap-3 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Fixed Milestone States</span>
        <div className="space-y-2">
          <Progress value={25} />
          <Progress value={75} />
        </div>
      </div>

      {/* Category 2: Simulated Live Loading Interactivity */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Live Active Loop</span>
        <Progress value={45} className="w-full h-2 bg-muted" />
      </div>
    </div>
  );
}