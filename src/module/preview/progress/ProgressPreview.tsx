"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress/Progress";

export function ProgressDefaultPreview() {
  return <Progress value={50} />;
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
    <div className="w-full max-w-sm space-y-3 rounded-xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex justify-between text-xs text-fg-muted">
        <span>Task Synchronization</span>
        <span className="font-bold text-fg">{progress}%</span>
      </div>

      <Progress value={progress} className="h-2 w-full" />
    </div>
  );
}