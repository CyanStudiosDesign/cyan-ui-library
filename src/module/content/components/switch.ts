import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto">
  <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
    System Preferences
  </span>
  <Switch switchText="Dark Mode Option" />
  <Switch switchText="Enable Real-Time Logs" />
  <Switch switchText="Auto-Save Drafts" />
</div>`;

export const switchDoc: ComponentDoc = {
  slug: "switch",
  title: "Switch",
  description:
    "A self-contained boolean toggle choice component featuring smooth kinetic track slide translations and distinct high-contrast theme status changes.",

  installation: {
    command: "cyan add switch",
    manual: [
      "Copy the switch component primitive file into your components/ui directory space.",
      "Verify that your layout configuration supports focus-ring-visible layers to secure native keyboard access paths.",
    ],
  },

  usage: {
    importCode: `import Switch from "@/components/ui/switch";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "toggle-settings",
      title: "Control Configuration Matrix",
      description: "Demonstrates multiple parallel option blocks. Pairs isolated button frames with structural typography labels to handle system flags cleanly.",
      previewKey: "switch-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "switchText",
      type: "string",
      description: "The persistent indicator text copy printed right beside the interactive slider toggle, preserving intent clarity regardless of state value updates.",
    },
  ],
};