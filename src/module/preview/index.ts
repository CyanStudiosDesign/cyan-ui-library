import type { ComponentType } from "react";
import { AlertDefaultPreview } from "./alert/AlertDefaultPreview";
import {
  AccordionCollapsedPreview,
  AccordionDefaultPreview,
  AccordionDisabledPreview,
  AccordionMultiplePreview,
} from "./accordion/AccordionPreviews";

import { AspectRatioLandscapePreview, AspectRatioSquarePreview, AspectRatioStandardPreview, AspectRatioVideoPreview } from "./aspect-ratio/AspectRatioPreview";

export const previewMap: Record<string, ComponentType> = {
  "alert-default": AlertDefaultPreview,
  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
  "accordion-collapsed": AccordionCollapsedPreview,
  "accordion-disabled": AccordionDisabledPreview,

  "aspect-ratio-square": AspectRatioSquarePreview,
  "aspect-ratio-video": AspectRatioVideoPreview,
  "aspect-ratio-default": AspectRatioLandscapePreview,
  "aspect-ratio-classic": AspectRatioStandardPreview,



};