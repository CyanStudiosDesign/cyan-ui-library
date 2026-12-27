"use client";

import type { ComponentProps } from "react";
import Badge from "./Badge";

export function BadgeColorsStylesPreview() {
  return (
    <Playground
      values={{
        variant: "neutral",
        severity: "subtle",
        size: "md",
        disabled: "false",
      }}
    />
  );
}

export {
  BadgeSizesStatesPreview,
  BadgeIconsLoadersPreview,
} from "@/registry/previews/badge/BadgePreview";

type Variant = NonNullable<ComponentProps<typeof Badge>["variant"]>;
type Severity = NonNullable<ComponentProps<typeof Badge>["severity"]>;
type Size = NonNullable<ComponentProps<typeof Badge>["size"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant as Variant) || "neutral";
  const severity = (values.severity as Severity) || "subtle";
  const size = (values.size as Size) || "md";
  const disabled = values.disabled === "true";

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Badge variant={variant} severity={severity} size={size} disabled={disabled}>
        Status
      </Badge>
      <Badge variant="success" severity={severity} size={size} disabled={disabled}>
        Success
      </Badge>
      <Badge variant="warning" severity={severity} size={size} disabled={disabled}>
        Warning
      </Badge>
      <Badge variant="error" severity={severity} size={size} disabled={disabled}>
        Error
      </Badge>
      <Badge variant="info" severity={severity} size={size} disabled={disabled}>
        Info
      </Badge>
    </div>
  );
}
