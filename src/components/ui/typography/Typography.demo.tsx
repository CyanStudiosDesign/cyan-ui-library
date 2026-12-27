"use client";

import {
  TypographyVariantsPreview,
  type TitleVariant,
} from "@/registry/previews/typography/TypographyPreview";

export { TypographyVariantsPreview };

export function Playground({ values }: { values: Record<string, string> }) {
  const titleVariant = (values.titleVariant || "h2") as TitleVariant;
  return <TypographyVariantsPreview titleVariant={titleVariant} />;
}
