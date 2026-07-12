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
      id: "nested",
      title: "Nested Trees",
      description:
        "Supports accordion trees inside accordion content. Nested roots receive indentation by default.",
      previewKey: "accordion-nested",
      code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AccordionNestedDemo() {
  return (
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
    </Accordion>
  );
}`,
    },
    {
      id: "collapsed",
      title: "Completely Closed",
      description: "Keeps everything cleanly tucked away and shows custom open and closed icons on the trigger.",
      previewKey: "accordion-collapsed",
      code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown, ChevronRight } from "lucide-react";

export default function AccordionClosedDemo() {
  return (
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
    {
      name: "AccordionTrigger.icon",
      type: "React.ReactNode | ({ isOpen }) => React.ReactNode",
      defaultValue: "undefined",
      description:
        "Optional static icon or render function for complete control over the trigger icon.",
    },
    {
      name: "AccordionTrigger.openIcon",
      type: "React.ReactNode",
      defaultValue: "undefined",
      description:
        "Icon shown when the accordion item is open. Falls back to the default plus/minus icon pair when omitted.",
    },
    {
      name: "AccordionTrigger.closedIcon",
      type: "React.ReactNode",
      defaultValue: "undefined",
      description:
        "Icon shown when the accordion item is closed. Falls back to the default plus/minus icon pair when omitted.",
    },
    {
      name: "AccordionTrigger.hideIcon",
      type: "boolean",
      defaultValue: "false",
      description:
        "Removes the icon area for projects that need a text-only accordion trigger.",
    },
    {
      name: "AccordionTrigger.iconClassName",
      type: "string",
      defaultValue: "undefined",
      description:
        "Adds classes to the icon wrapper. The icon inherits the trigger text color by default.",
    },
  ],
};
