"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    value: "shipping",
    title: "How does shipping work?",
    content:
      "Orders are packed within 24 hours, and tracking details are shared by email.",
  },
  {
    value: "returns",
    title: "Can I return my order?",
    content:
      "You can return unused items within 30 days of delivery.",
  },
  {
    value: "support",
    title: "How do I contact support?",
    content:
      "Contact support through the help section in your account.",
  },
];

function AccordionItems() {
  return items.map((item) => (
    <AccordionItem key={item.value} value={item.value}>
      <AccordionTrigger>{item.title}</AccordionTrigger>
      <AccordionContent>{item.content}</AccordionContent>
    </AccordionItem>
  ));
}

export function AccordionDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single" defaultValue="shipping">
        <AccordionItems />
      </Accordion>
    </div>
  );
}

export function AccordionMultiplePreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion
        type="multiple"
        defaultValue={["shipping", "returns"]}
      >
        <AccordionItems />
      </Accordion>
    </div>
  );
}

export function AccordionCollapsedPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single">
        <AccordionItems />
      </Accordion>
    </div>
  );
}

export function AccordionDisabledPreview() {
  return (
    <div className="w-full max-w-xl">
      <Accordion type="single">
        <AccordionItem value="disabled">
          <AccordionTrigger disabled>
            This section is disabled
          </AccordionTrigger>

          <AccordionContent>
            This content cannot be opened.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="available">
          <AccordionTrigger>
            This section is available
          </AccordionTrigger>

          <AccordionContent>
            This content can be opened normally.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}