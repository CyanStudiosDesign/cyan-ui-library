import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function SwitchDemo() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
          System Preferences
        </span>
        <Switch switchText="Dark Mode Option" />
        <Switch switchText="Enable Real-Time Logs" />
        <Switch switchText="Auto-Save Drafts" />
      </div>
    </div>
  );
}`;

export const switchDoc: ComponentDoc = {
  slug: "switch",
  title: "Switch",
  description:
    "A self-contained toggle button that flips between on and off selections with a smooth sliding animation, perfect for handling form settings or binary configurations.",

  installation: {
    command: "cyan add switch",
    manual: [
      "Copy the switch component file directly into your local components/ui directory.",
      "Verify that your layout configuration supports focus-ring-visible utility rules to secure native keyboard accessibility paths.",
    ],
  },

  usage: {
    importCode: `import Switch from "@/components/ui/switch/Switch";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "switch-default",
      title: "System Preferences Configuration",
      description: "Standard layout showcasing group settings parameters tracking core system operational defaults.",
      previewKey: "switch-default",
      code: `import Switch from "@/components/ui/switch/Switch";

export default function SwitchDefaultDemo() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
          System Preferences
        </span>

        <Switch switchText="Dark Mode Option" />
        <Switch switchText="Enable Real-Time Logs" />
        <Switch switchText="Auto-Save Drafts" />
      </div>
    </div>
  );
}`,
    },
   
  ],

  props: [
    {
      name: "switchText",
      type: "string",
      description: "The description text label displayed immediately to the right of the sliding button switch.",
    },
  ],
};