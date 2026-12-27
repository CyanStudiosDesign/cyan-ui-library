"use client";

import { LikeButton } from "./LikeButton";

export function Playground({ values }: { values: Record<string, string> }) {
  const size = (values.size || "md") as "sm" | "md" | "lg";
  const showCount = values.showCount === "true";

  return <LikeButton size={size} showCount={showCount} count={128} />;
}

export function DefaultPreview() {
  return <LikeButton showCount count={128} />;
}
