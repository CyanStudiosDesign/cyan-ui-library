import type { ComponentDoc } from "@/registry/types";
import { metaComponentDocs } from "./_generated/meta-docs";

export const componentDocs: ComponentDoc[] = metaComponentDocs;

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug);
}
