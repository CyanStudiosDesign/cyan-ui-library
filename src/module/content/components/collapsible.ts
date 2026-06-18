import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function CollapsibleDemo() {
  return (
    <Collapsible>
      <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
        <span className="font-medium text-sm text-fg">Advanced Repository Settings</span>
        <CollapsibleTrigger />
      </div>
      <CollapsibleContent>
        <div className="p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl">
          <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}`;

export const collapsibleDoc: ComponentDoc = {
  slug: "collapsible",
  title: "Collapsible",
  description:
    "An expandable drawer box panel that lets users click to show or hide details, keeping busy dashboard layouts tidy and readable.",

  installation: {
    command: "cyan add collapsible",
    manual: [
      "Copy the collapsible component files directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to handle the toggle chevron arrows.",
    ],
  },

  usage: {
    importCode: `import { 
  Collapsible, 
  CollapsibleTrigger, 
  CollapsibleContent 
} from "@/components/ui/collapsible";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Collapsible",
    children: [
      { name: "CollapsibleTrigger" },
      { name: "CollapsibleContent" },
    ],
  },

  examples: [
    {
      id: "collapsible-default",
      title: "Persistent Summary Layer Layout",
      description: "Features a permanent content preview summary row on display alongside conditional dropdown metadata.",
      previewKey: "collapsible-default",
      code: `import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { 
  Collapsible, 
  CollapsibleTrigger, 
  CollapsibleContent 
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function CollapsibleDefaultPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-xl mx-auto">
      <Collapsible 
        open={isOpen} 
        onOpenChange={setIsOpen}
        className="overflow-hidden rounded-xl border border-border bg-surface"
      >
        <div className="flex items-center justify-between p-3 transition-colors duration-200">
          <span className="font-medium text-sm text-fg">Billing Profile Overview</span>
          <CollapsibleTrigger />
        </div>
        
        <div className="p-3 border-t border-border text-xs font-mono text-primary flex items-center justify-between">
          <span>Current Plan: Premium Enterprise</span>
          <span className="font-bold">$49.00/mo</span>
        </div>

        <CollapsibleContent>
          <div className="p-4 border-t border-border bg-subtle/40 text-xs text-fg-muted flex flex-col gap-1.5">
            <p>Next automatic renewal date: July 3, 2026</p>
            <p>Payment Method: Visa ending in 4242</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}`,
    },
    {
      id: "collapsible-standard",
      title: "Standard Toggle Reveal Panel",
      description: "A clean header trigger component that expands directly down into structural system option layouts.",
      previewKey: "collapsible-standard",
      code: `import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { 
  Collapsible, 
  CollapsibleTrigger, 
  CollapsibleContent 
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export default function CollapsibleStandardDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-xl mx-auto">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div
          className={cn(
            "flex items-center justify-between p-3 bg-surface border border-border transition-all duration-200",
            isOpen ? "rounded-t-xl border-b-transparent" : "rounded-xl"
          )}
        >
          <span className="font-medium text-sm text-fg">Advanced Repository Settings</span>
          
          <CollapsibleTrigger className="p-1 w-8 h-8 hover:bg-subtle rounded-md transition-colors focus-ring-visible">
            <ChevronDown className={cn("h-4 w-4 text-fg-muted transition-transform duration-200", isOpen && "rotate-180")} />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <div className="p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl">
            <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "CollapsibleContent.alwaysVisible",
      type: "boolean",
      defaultValue: "false",
      description:
        "When turned on, it ignores the toggle switch and keeps that container permanently visible on screen.",
    },
    {
      name: "Collapsible.children",
      type: "React.ReactNode",
      description:
        "The collection of trigger buttons and hidden details elements placed inside the wrapper layer.",
    },
    {
      name: "CollapsibleTrigger.children",
      type: "React.ReactNode",
      description:
        "An optional slot to swap out the default chevron graphics for your own custom icon or text indicators.",
    },
  ],
};