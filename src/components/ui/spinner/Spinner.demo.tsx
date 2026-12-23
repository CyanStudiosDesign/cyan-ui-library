"use client";

import type { ComponentProps } from "react";
import Spinner from "./Spinner";

export { SpinnerVariantsPreview, SpinnerScalesPreview } from "@/registry/previews/spinner/SpinnerPreview";

type Size = NonNullable<ComponentProps<typeof Spinner>["size"]>;
type Thickness = NonNullable<ComponentProps<typeof Spinner>["thickness"]>;
type Speed = NonNullable<ComponentProps<typeof Spinner>["speed"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <Spinner
      size={(values.size as Size) || "md"}
      thickness={(values.thickness as Thickness) || "md"}
      speed={(values.speed as Speed) || "normal"}
      label={values.label || undefined}
    />
  );
}
