import type { ComponentType, LazyExoticComponent } from "react";
import { metaPreviewMap } from "./_generated/meta-previews";

type PreviewComponent = LazyExoticComponent<ComponentType>;

export const previewMap: Record<string, PreviewComponent> = {
  ...metaPreviewMap,
};
