import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Collapsible>
  <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
    <span className="font-medium text-sm text-fg">Advanced Repository Settings</span>
    <CollapsibleTrigger />
  </div>
  <CollapsibleContent>
    <div className="p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl">
      <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>
    </div>
  </CollapsibleContent>
</Collapsible>`;

const permanentVisibilityExampleCode = `<Collapsible>
  <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
    <span className="font-medium text-sm text-fg">Billing Profile Overview</span>
    <CollapsibleTrigger />
  </div>
  
  {/* Always Visible Summary Layer */}
  <CollapsibleContent alwaysVisible>
    <div className="p-3 border-x border-border bg-surface text-xs font-mono text-primary flex items-center justify-between">
      <span>Current Plan: Premium Enterprise</span>
      <span className="font-bold">$49.00/mo</span>
    </div>
  </CollapsibleContent>

  {/* Conditional Expanded Meta Layer */}
  <CollapsibleContent>
    <div className="p-4 border-x border-b border-border bg-subtle/40 text-xs text-fg-muted rounded-b-xl flex flex-col gap-1.5">
      <p>Next automatic renewal date: July 3, 2026</p>
      <p>Payment Method: Visa ending in 4242</p>
    </div>
  </CollapsibleContent>
</Collapsible>`;

export const collapsibleDoc: ComponentDoc = {
  slug: "collapsible",
  title: "Collapsible",
  description:
    "A lightweight, fully composable compound panel ecosystem managed by structural state contexts to cleanly hide or reveal expansive content sheets.",

  installation: {
    command: "cyan add collapsible",
    manual: [
      "Copy the collapsible modular files into your components/ui directory.",
      "Ensure lucide-react is installed to support the structural ChevronsUpDown toggle icon animations.",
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

  composition: {
  name: "Collapsible",
  children: [
    { name: "CollapsibleTrigger" },
    { name: "CollapsibleContent" },
  ],
},

  examples: [
    {
      id: "basic-toggle",
      title: "Standard Toggle Panel",
      description: "A clean column-stacked block where header metadata is paired directly beside an animated rotation trigger hook to expand a concealed information container.",
      previewKey: "collapsible-basic",
      code: defaultExampleCode,
    },
    {
      id: "always-visible",
      title: "Persistent Summary Row",
      description: "Demonstrates advanced layer stacking using alwaysVisible props. Combines an always-on key data metrics row with deeply nested configuration logs.",
      previewKey: "collapsible-visible",
      code: permanentVisibilityExampleCode,
    },
  ],

  props: [
    {
      name: "CollapsibleContent.alwaysVisible",
      type: "boolean",
      defaultValue: "false",
      description: "When true, forces the content container to completely bypass context state filtering and remain visible on screen layout graphs.",
    },
    {
      name: "Collapsible.children",
      type: "React.ReactNode",
      description: "Accepts compound structural child instances and sets up the central ambient state context provider tree.",
    },
    {
      name: "CollapsibleTrigger.children",
      type: "React.ReactNode",
      description: "Optional slot override to inject custom elements inside the native click-capturing layout button frame.",
    },
  ],
};