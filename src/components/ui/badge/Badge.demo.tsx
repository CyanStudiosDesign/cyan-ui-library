"use client";

import type { ComponentProps } from "react";
import Badge from "./Badge";

export { BadgeColorsStylesPreview, BadgeSizesStatesPreview, BadgeIconsLoadersPreview } from "@/registry/previews/badge/BadgePreview";

type Variant = NonNullable<ComponentProps<typeof Badge>["variant"]>;
type Severity = NonNullable<ComponentProps<typeof Badge>["severity"]>;
type Size = NonNullable<ComponentProps<typeof Badge>["size"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <Badge
      variant={(values.variant as Variant) || "neutral"}
      severity={(values.severity as Severity) || "subtle"}
      size={(values.size as Size) || "md"}
      disabled={values.disabled === "true"}
    >
      Status
    </Badge>
  );
}
