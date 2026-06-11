import type { ComponentDoc } from "@/types/component-doc";
import { accordionDoc } from "./accordion";
import { alertDoc } from "./alert";

export const componentDocs: ComponentDoc[] = [
  accordionDoc,
  alertDoc,
];

export function getComponentDoc(
  slug: string,
): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug);
}