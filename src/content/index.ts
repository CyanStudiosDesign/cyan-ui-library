import type { ComponentDoc } from "@/types/component-doc";
import { accordionDoc } from "./components/accordion";
import { alertDoc } from "./components/alert";
import { aspectRatioDoc } from "./components/aspect-ratio";
import { buttonDoc } from "./components/button";
import { cardDoc } from "./components/card";
import { avatarProfileDoc } from "./components/avatar";
import { badgeDoc } from "./components/badge";
import { calendarDoc } from "./components/calendar";
import { carouselDoc } from "./components/carousel";

export const componentDocs: ComponentDoc[] = [
  accordionDoc,
  alertDoc,
  aspectRatioDoc,
  avatarProfileDoc,
  badgeDoc,
  buttonDoc,
  calendarDoc,
  cardDoc,
  carouselDoc,
];

export function getComponentDoc(
  slug: string,
): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug);
}