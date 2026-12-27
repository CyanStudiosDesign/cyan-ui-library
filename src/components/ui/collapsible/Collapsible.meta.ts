import type { ComponentMeta } from "@/registry/types";

export const collapsibleMeta: ComponentMeta = {
  "slug": "collapsible",
  "title": "Collapsible",
  "category": "layout",
  "description": "An expandable drawer box panel that lets users click to show or hide details, keeping busy dashboard layouts tidy and readable.",
  "installation": {
    "command": "cyan ui collapsible",
    "manual": [
      "Copy the collapsible component files directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to handle the toggle chevron arrows."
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
    "importCode": "import { \n  Collapsible, \n  CollapsibleTrigger, \n  CollapsibleContent \n} from \"@/components/ui/collapsible\";",
    "exampleCode": "export default function CollapsibleDemo() {\n  return (\n    <Collapsible>\n      <div className=\"flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl\">\n        <span className=\"font-medium text-sm text-fg\">Advanced Repository Settings</span>\n        <CollapsibleTrigger />\n      </div>\n      <CollapsibleContent>\n        <div className=\"p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl\">\n          <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>\n        </div>\n      </CollapsibleContent>\n    </Collapsible>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "boolean",
        "name": "wavy",
        "label": "Wavy",
        "defaultValue": true
      }
    ],
    "code": (values, importCode) => {
      const props = values.wavy === "false" ? " wavy={false}" : "";
      return `${importCode}\n\n<Collapsible${props}>\n  <div className="flex items-center justify-between p-3 border border-border rounded-t-xl">\n    <span>Repository Settings</span>\n    <CollapsibleTrigger />\n  </div>\n  <CollapsibleContent>\n    <div className="p-4 border-x border-b border-border rounded-b-xl">\n      Details\n    </div>\n  </CollapsibleContent>\n</Collapsible>`;
    }
  },
  "composition": {
    "name": "Collapsible",
    "children": [
      {
        "name": "CollapsibleTrigger"
      },
      {
        "name": "CollapsibleContent"
      }
    ]
  },
  "examples": [
    {
      "id": "collapsible-default",
      "title": "Persistent Summary Layer Layout",
      "description": "Features a permanent content preview summary row on display alongside conditional dropdown metadata.",
      "demo": "CollapsibleDefaultPreview",
      "code": "import { useState } from \"react\";\nimport { ChevronDown } from \"lucide-react\";\nimport { \n  Collapsible, \n  CollapsibleTrigger, \n  CollapsibleContent \n} from \"@/components/ui/collapsible\";\nimport { cn } from \"@/lib/cn\";\n\nexport function CollapsibleDefaultPreview() {\n  const [isOpen, setIsOpen] = useState(false);\n\n  return (\n    <div className=\"w-full max-w-xl mx-auto\">\n      <Collapsible \n        open={isOpen} \n        onOpenChange={setIsOpen}\n        className=\"overflow-hidden rounded-xl border border-border bg-surface\"\n      >\n        <div className=\"flex items-center justify-between p-3 transition-colors duration-200\">\n          <span className=\"font-medium text-sm text-fg\">Billing Profile Overview</span>\n          <CollapsibleTrigger />\n        </div>\n        \n        <div className=\"p-3 border-t border-border text-xs font-mono text-primary flex items-center justify-between\">\n          <span>Current Plan: Premium Enterprise</span>\n          <span className=\"font-bold\">$49.00/mo</span>\n        </div>\n\n        <CollapsibleContent>\n          <div className=\"p-4 border-t border-border bg-subtle/40 text-xs text-fg-muted flex flex-col gap-1.5\">\n            <p>Next automatic renewal date: July 3, 2026</p>\n            <p>Payment Method: Visa ending in 4242</p>\n          </div>\n        </CollapsibleContent>\n      </Collapsible>\n    </div>\n  );\n}"
    },
    {
      "id": "collapsible-standard",
      "title": "Standard Toggle Reveal Panel",
      "description": "A clean header trigger component that expands directly down into structural system option layouts.",
      "demo": "CollapsibleStandardPreview",
      "code": "import { useState } from \"react\";\nimport { ChevronDown } from \"lucide-react\";\nimport { \n  Collapsible, \n  CollapsibleTrigger, \n  CollapsibleContent \n} from \"@/components/ui/collapsible\";\nimport { cn } from \"@/lib/cn\";\n\nexport default function CollapsibleStandardDemo() {\n  const [isOpen, setIsOpen] = useState(false);\n\n  return (\n    <div className=\"w-full max-w-xl mx-auto\">\n      <Collapsible open={isOpen} onOpenChange={setIsOpen}>\n        <div\n          className={cn(\n            \"flex items-center justify-between p-3 bg-surface border border-border transition-all duration-200\",\n            isOpen ? \"rounded-t-xl border-b-transparent\" : \"rounded-xl\"\n          )}\n        >\n          <span className=\"font-medium text-sm text-fg\">Advanced Repository Settings</span>\n          \n          <CollapsibleTrigger className=\"p-1 w-8 h-8 hover:bg-subtle rounded-md transition-colors focus-ring-visible\">\n            <ChevronDown className={cn(\"h-4 w-4 text-fg-muted transition-transform duration-200\", isOpen && \"rotate-180\")} />\n          </CollapsibleTrigger>\n        </div>\n        <CollapsibleContent>\n          <div className=\"p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl\">\n            <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>\n          </div>\n        </CollapsibleContent>\n      </Collapsible>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "wavy",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Applies a springy wavy overshoot curve when expanding and collapsing the panel."
    },
    {
      "name": "CollapsibleContent.alwaysVisible",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When turned on, it ignores the toggle switch and keeps that container permanently visible on screen."
    },
    {
      "name": "Collapsible.children",
      "type": "React.ReactNode",
      "description": "The collection of trigger buttons and hidden details elements placed inside the wrapper layer."
    },
    {
      "name": "CollapsibleTrigger.children",
      "type": "React.ReactNode",
      "description": "An optional slot to swap out the default chevron graphics for your own custom icon or text indicators."
    }
  ]
};
