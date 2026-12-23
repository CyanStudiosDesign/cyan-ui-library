"use client";

import { Progress } from "./Progress";

export { ProgressDefaultPreview, ProgressAnimatedPreview } from "@/registry/previews/progress/ProgressPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const num = Number(values.value ?? "60");
  return <Progress value={Number.isFinite(num) ? num : 60} />;
}
