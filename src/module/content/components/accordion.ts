import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function AccordionDemo() {
  return (
    <Accordion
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
    </Accordion>
  );
}`;

const multipleExampleCode = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AccordionMultipleDemo() {
  return (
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
  );
}`;

export const accordionDoc: ComponentDoc = {
  slug: "accordion",
  title: "Accordion",
  description:
    "A clean layout tool for creating collapsible menus. Perfect for FAQs, nested settings, or hiding long text areas to save space on your page.",

  installation: {
    command: "cyan add accordion",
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

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Accordion",
    children: [
      {
        name: "AccordionItem",
        children: [
          { name: "AccordionTrigger" },
          { name: "AccordionContent" },
        ],
      },
      {
        name: "AccordionItem",
        children: [
          { name: "AccordionTrigger" },
          { name: "AccordionContent" },
        ],
      },
    ],
  },

  examples: [
    {
      id: "default",
      title: "Single Open Mode",
      description: "Only one section can be open at a time. Opening a new one automatically shuts the previous one.",
      previewKey: "accordion-default",
      code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

${defaultExampleCode}`,
    },
    {
      id: "multiple",
      title: "Multiple Open Mode",
      description: "Allows users to expand as many rows as they want simultaneously.",
      previewKey: "accordion-multiple",
      code: multipleExampleCode,
    },
    {
      id: "collapsed",
      title: "Completely Closed",
      description: "Keeps everything cleanly tucked away and hidden when the page first loads.",
      previewKey: "accordion-collapsed",
      code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AccordionClosedDemo() {
  return (
    <Accordion type="single">
      <AccordionItem value="item-1">
        <AccordionTrigger>Click to open</AccordionTrigger>
        <AccordionContent>Surprise! Here is your content.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
    },
    {
      id: "disabled",
      title: "Disabled Option",
      description: "Locks a section completely so users cannot click or look inside it.",
      previewKey: "accordion-disabled",
      code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AccordionDisabledDemo() {
  return (
    <Accordion type="single">
      <AccordionItem value="disabled">
        <AccordionTrigger disabled>
          Locked Section
        </AccordionTrigger>
        <AccordionContent>
          This text can never be revealed because the header is turned off.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
    },
  ],

  props: [
    {
      name: "type",
      type: '"single" | "multiple"',
      defaultValue: '"single"',
      description:
        "Decides whether users can open just one section at a time or expand multiple sections simultaneously.",
    },
    {
      name: "defaultValue",
      type: "string | string[]",
      defaultValue: "undefined",
      description:
        "Chooses which section(s) should start open on page load. Pass a single string ID for 'single' mode, or a list of IDs for 'multiple' mode.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description:
        "The collection of AccordionItem structures wrapped up within this container.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom CSS classes to style or change the outer borders, background colors, and alignment of the entire accordion container.",
    },
    {
      name: "AccordionItem.value",
      type: "string",
      description:
        "A strict unique label or ID matching this specific section. Tells the layout controller which piece is open or closed.",
    },
    {
      name: "AccordionTrigger.disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "When switched on, it greys out the tab title and stops clicks from expanding or collapsing that box.",
    },
  ],
};