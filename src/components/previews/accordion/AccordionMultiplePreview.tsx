"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionMultiplePreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion
        type="multiple"
        defaultValue={["shipping", "returns"]}
      >
        <AccordionItem value="shipping">
          <AccordionTrigger>
            Shipping information
          </AccordionTrigger>

          <AccordionContent>
            Orders are normally shipped within one business day.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="returns">
          <AccordionTrigger>
            Return policy
          </AccordionTrigger>

          <AccordionContent>
            Unused items can be returned within 30 days.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}