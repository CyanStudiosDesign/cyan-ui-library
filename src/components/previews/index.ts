import type { ComponentType } from "react";
import { AlertDefaultPreview } from "./alert/AlertDefaultPreview";
import { AccordionDefaultPreview } from "./accordion/AccordionDefaultPreview";
import { AccordionMultiplePreview } from "./accordion/AccordionMultiplePreview";

export const previewMap: Record<string, ComponentType> = {
  "alert-default": AlertDefaultPreview,
  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
};