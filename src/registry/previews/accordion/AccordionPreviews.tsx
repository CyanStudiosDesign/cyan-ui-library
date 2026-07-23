"use client";

import * as React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// --- Preview Components Mapping to component-doc Examples ---

export function AccordionDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single" defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>How does shipping work?</AccordionTrigger>
          <AccordionContent>
            Orders are packed within 24 hours, and tracking details are shared by email.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="returns">
          <AccordionTrigger>Can I return my order?</AccordionTrigger>
          <AccordionContent>
            You can return unused items within 30 days of delivery.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionMultiplePreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="multiple" defaultValue={["shipping", "returns"]}>
        <AccordionItem value="shipping">
          <AccordionTrigger>Shipping information</AccordionTrigger>
          <AccordionContent>
            Orders are normally shipped within one business day.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="returns">
          <AccordionTrigger>Return policy</AccordionTrigger>
          <AccordionContent>
            Unused items can be returned within 30 days.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionNestedPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="multiple" defaultValue={["project"]}>
        <AccordionItem value="project">
          <AccordionTrigger>Project setup</AccordionTrigger>
          <AccordionContent>
            <Accordion type="multiple" defaultValue={["frontend"]}>
              <AccordionItem value="frontend">
                <AccordionTrigger>Frontend tasks</AccordionTrigger>
                <AccordionContent>
                  Install dependencies, configure tokens, and wire the app shell.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="backend">
                <AccordionTrigger>Backend tasks</AccordionTrigger>
                <AccordionContent>
                  Prepare endpoints, environment variables, and deployment checks.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="release">
          <AccordionTrigger>Release checklist</AccordionTrigger>
          <AccordionContent>
            Review accessibility, keyboard behavior, and final visual states.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionCollapsedPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single">
        <AccordionItem value="item-1">
          <AccordionTrigger
            closedIcon={<ChevronRight className="size-4" />}
            openIcon={<ChevronDown className="size-4" />}
          >
            Click to open
          </AccordionTrigger>
          <AccordionContent>Surprise! Here is your content.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionDisabledPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single">
        <AccordionItem value="disabled">
          <AccordionTrigger disabled>Locked Section</AccordionTrigger>
          <AccordionContent>
            This text can never be revealed because the header is turned off.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
