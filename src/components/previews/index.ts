import type { ComponentType } from "react";
import { AlertDefaultPreview } from "./alert/AlertDefaultPreview";
import {
  AccordionCollapsedPreview,
  AccordionDefaultPreview,
  AccordionDisabledPreview,
  AccordionMultiplePreview,
} from "./accordion/AccordionPreviews";

export const previewMap: Record<string, ComponentType> = {
  "alert-default": AlertDefaultPreview,

  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
  "accordion-collapsed": AccordionCollapsedPreview,
  "accordion-disabled": AccordionDisabledPreview,
};