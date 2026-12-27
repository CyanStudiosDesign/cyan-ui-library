import type { ComponentMeta } from "@/registry/types";

export const accordionMeta: ComponentMeta = {
  "slug": "accordion",
  "title": "Accordion",
  "category": "layout",
  "gridSpan": "1x2",
  "description": "A clean layout tool for creating collapsible menus. Perfect for FAQs, nested settings, or hiding long text areas to save space on your page.",
  "installation": {
    "command": "cyan ui accordion",
    "manual": [
      "Copy the accordion component files into your UI directory.",
      "Import the accordion components from the accordion index file."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from \"@/components/ui/accordion\";",
    "exampleCode": "export default function AccordionDemo() {\n  return (\n    <Accordion\n      type=\"single\"\n      defaultValue=\"shipping\"\n    >\n      <AccordionItem value=\"shipping\">\n        <AccordionTrigger>\n          How does shipping work?\n        </AccordionTrigger>\n\n        <AccordionContent>\n          Orders are packed within 24 hours, and tracking details\n          are shared by email.\n        </AccordionContent>\n      </AccordionItem>\n\n      <AccordionItem value=\"returns\">\n        <AccordionTrigger>\n          Can I return my order?\n        </AccordionTrigger>\n\n        <AccordionContent>\n          You can return unused items within 30 days of delivery.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}"
  },
  "composition": {
    "name": "Accordion",
    "children": [
      {
        "name": "AccordionItem",
        "children": [
          {
            "name": "AccordionTrigger"
          },
          {
            "name": "AccordionContent"
          }
        ]
      },
      {
        "name": "AccordionItem",
        "children": [
          {
            "name": "AccordionTrigger"
          },
          {
            "name": "AccordionContent"
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "default",
      "title": "Single Open Mode",
      "description": "Only one section can be open at a time. Opening a new one automatically shuts the previous one.",
      "demo": "AccordionDefaultPreview",
      "code": "import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from \"@/components/ui/accordion\";\n\nexport default function AccordionDemo() {\n  return (\n    <Accordion\n      type=\"single\"\n      defaultValue=\"shipping\"\n    >\n      <AccordionItem value=\"shipping\">\n        <AccordionTrigger>\n          How does shipping work?\n        </AccordionTrigger>\n\n        <AccordionContent>\n          Orders are packed within 24 hours, and tracking details\n          are shared by email.\n        </AccordionContent>\n      </AccordionItem>\n\n      <AccordionItem value=\"returns\">\n        <AccordionTrigger>\n          Can I return my order?\n        </AccordionTrigger>\n\n        <AccordionContent>\n          You can return unused items within 30 days of delivery.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}"
    },
    {
      "id": "multiple",
      "title": "Multiple Open Mode",
      "description": "Allows users to expand as many rows as they want simultaneously.",
      "demo": "AccordionMultiplePreview",
      "code": "import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from \"@/components/ui/accordion\";\n\nexport default function AccordionMultipleDemo() {\n  return (\n    <Accordion\n      type=\"multiple\"\n      defaultValue={[\"shipping\", \"returns\"]}\n    >\n      <AccordionItem value=\"shipping\">\n        <AccordionTrigger>\n          Shipping information\n        </AccordionTrigger>\n\n        <AccordionContent>\n          Orders are normally shipped within one business day.\n        </AccordionContent>\n      </AccordionItem>\n\n      <AccordionItem value=\"returns\">\n        <AccordionTrigger>\n          Return policy\n        </AccordionTrigger>\n\n        <AccordionContent>\n          Unused items can be returned within 30 days.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}"
    },
    {
      "id": "nested",
      "title": "Nested Trees",
      "description": "Supports accordion trees inside accordion content. Nested roots receive indentation by default.",
      "demo": "AccordionNestedPreview",
      "code": "import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from \"@/components/ui/accordion\";\n\nexport default function AccordionNestedDemo() {\n  return (\n    <Accordion type=\"multiple\" defaultValue={[\"project\"]}>\n      <AccordionItem value=\"project\">\n        <AccordionTrigger>Project setup</AccordionTrigger>\n        <AccordionContent>\n          <Accordion type=\"multiple\" defaultValue={[\"frontend\"]}>\n            <AccordionItem value=\"frontend\">\n              <AccordionTrigger>Frontend tasks</AccordionTrigger>\n              <AccordionContent>\n                Install dependencies, configure tokens, and wire the app shell.\n              </AccordionContent>\n            </AccordionItem>\n\n            <AccordionItem value=\"backend\">\n              <AccordionTrigger>Backend tasks</AccordionTrigger>\n              <AccordionContent>\n                Prepare endpoints, environment variables, and deployment checks.\n              </AccordionContent>\n            </AccordionItem>\n          </Accordion>\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}"
    },
    {
      "id": "collapsed",
      "title": "Completely Closed",
      "description": "Keeps everything cleanly tucked away and shows custom open and closed icons on the trigger.",
      "demo": "AccordionCollapsedPreview",
      "code": "import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from \"@/components/ui/accordion\";\nimport { ChevronDown, ChevronRight } from \"lucide-react\";\n\nexport default function AccordionClosedDemo() {\n  return (\n    <Accordion type=\"single\">\n      <AccordionItem value=\"item-1\">\n        <AccordionTrigger\n          closedIcon={<ChevronRight className=\"size-4\" />}\n          openIcon={<ChevronDown className=\"size-4\" />}\n        >\n          Click to open\n        </AccordionTrigger>\n        <AccordionContent>Surprise! Here is your content.</AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}"
    },
    {
      "id": "disabled",
      "title": "Disabled Option",
      "description": "Locks a section completely so users cannot click or look inside it.",
      "demo": "AccordionDisabledPreview",
      "code": "import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from \"@/components/ui/accordion\";\n\nexport default function AccordionDisabledDemo() {\n  return (\n    <Accordion type=\"single\">\n      <AccordionItem value=\"disabled\">\n        <AccordionTrigger disabled>\n          Locked Section\n        </AccordionTrigger>\n        <AccordionContent>\n          This text can never be revealed because the header is turned off.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "type",
      "type": "\"single\" | \"multiple\"",
      "defaultValue": "\"single\"",
      "description": "Decides whether users can open just one section at a time or expand multiple sections simultaneously."
    },
    {
      "name": "defaultValue",
      "type": "string | string[]",
      "defaultValue": "undefined",
      "description": "Chooses which section(s) should start open on page load. Pass a single string ID for 'single' mode, or a list of IDs for 'multiple' mode."
    },
    {
      "name": "children",
      "type": "React.ReactNode",
      "description": "The collection of AccordionItem structures wrapped up within this container."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom CSS classes to style or change the outer borders, background colors, and alignment of the entire accordion container."
    },
    {
      "name": "AccordionItem.value",
      "type": "string",
      "description": "A strict unique label or ID matching this specific section. Tells the layout controller which piece is open or closed."
    },
    {
      "name": "AccordionTrigger.disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When switched on, it greys out the tab title and stops clicks from expanding or collapsing that box."
    },
    {
      "name": "AccordionTrigger.icon",
      "type": "React.ReactNode | ({ isOpen }) => React.ReactNode",
      "defaultValue": "undefined",
      "description": "Optional static icon or render function for complete control over the trigger icon."
    },
    {
      "name": "AccordionTrigger.openIcon",
      "type": "React.ReactNode",
      "defaultValue": "undefined",
      "description": "Icon shown when the accordion item is open. Falls back to the default plus/minus icon pair when omitted."
    },
    {
      "name": "AccordionTrigger.closedIcon",
      "type": "React.ReactNode",
      "defaultValue": "undefined",
      "description": "Icon shown when the accordion item is closed. Falls back to the default plus/minus icon pair when omitted."
    },
    {
      "name": "AccordionTrigger.hideIcon",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Removes the icon area for projects that need a text-only accordion trigger."
    },
    {
      "name": "AccordionTrigger.iconClassName",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Adds classes to the icon wrapper. The icon inherits the trigger text color by default."
    }
  ]
};
