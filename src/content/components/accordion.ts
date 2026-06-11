import type { ComponentDoc } from "@/types/component-doc";

const defaultExampleCode = `<Accordion
  type="single"
  defaultValue="shipping"
>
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
</Accordion>`;

const multipleExampleCode = `<Accordion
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
</Accordion>`;

export const accordionDoc: ComponentDoc = {
  slug: "accordion",
  title: "Accordion",
  description:
    "Displays vertically stacked sections that users can expand and collapse.",

  installation: {
    command: "npx zenvital-ui add accordion",
    manual: [
      "Copy the accordion component files into your UI directory.",
      "Import the accordion components from the accordion index file.",
    ],
  },

  usage: {
    importCode: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";`,

    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "default",
      title: "Single",
      description:
        "Only one accordion item can remain open at a time.",
      previewKey: "accordion-default",
      code: defaultExampleCode,
    },
    {
      id: "multiple",
      title: "Multiple",
      description:
        "Multiple accordion items can remain open together.",
      previewKey: "accordion-multiple",
      code: multipleExampleCode,
    },
  ],

  props: [
    {
      name: "type",
      type: '"single" | "multiple"',
      defaultValue: '"single"',
      description:
        "Controls whether one or multiple items can be open.",
    },
    {
      name: "defaultValue",
      type: "string | string[]",
      defaultValue: "undefined",
      description:
        "Defines which accordion items are initially open.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description:
        "The accordion items rendered inside the component.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Adds custom classes to the accordion wrapper.",
    },
    {
      name: "AccordionItem.value",
      type: "string",
      description:
        "A unique value identifying an accordion item.",
    },
    {
      name: "AccordionTrigger.disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Prevents the accordion trigger from being activated.",
    },
  ],
};