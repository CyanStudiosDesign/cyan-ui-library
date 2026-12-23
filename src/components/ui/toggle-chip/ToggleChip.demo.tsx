"use client";

import type { ComponentProps } from "react";
import ToggleChip from "./ToggleChip";

export { ToggleChipDefaultPreview, ToggleChipControlledPreview } from "@/registry/previews/toggle-chip/ToggleChipPreview";

type Variant = NonNullable<ComponentProps<typeof ToggleChip>["variant"]>;
type Size = NonNullable<ComponentProps<typeof ToggleChip>["size"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  const label = values.label || "Notifications";
  return (
    <ToggleChip
      ariaLabel={label}
      label={label}
      variant={(values.variant as Variant) || "secondary"}
      size={(values.size as Size) || "md"}
      disabled={values.disabled === "true"}
    />
  );
}
