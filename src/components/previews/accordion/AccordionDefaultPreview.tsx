"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single" defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>
            How does shipping work?
          </AccordionTrigger>

          <AccordionContent>
            Orders are packed within 24 hours, and tracking details
            are shared by email.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="returns">
          <AccordionTrigger>
            Can I return my order?
          </AccordionTrigger>

          <AccordionContent>
            You can return unused items within 30 days of delivery.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="support">
          <AccordionTrigger>
            How do I contact support?
          </AccordionTrigger>

          <AccordionContent>
            Contact support through the help section in your account.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}