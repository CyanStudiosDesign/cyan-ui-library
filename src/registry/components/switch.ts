import type { ComponentDoc } from "@/registry/types";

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
    importCode: `import { Switch } from "@/components/ui/switch";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "switch-default",
      title: "System Preferences Configuration",
      description: "Standard layout showcasing group settings parameters tracking core system operational defaults.",
      previewKey: "switch-default",
      code: `import { Switch } from "@/components/ui/switch";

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
    {name: "pressAnimation",type: "boolean",defaultValue: "true",description: "Enables the thumb stretch, hover squish, and spring on toggle."},
    {name: "label",type: "string",description: "Visible label. Also accepts the existing switchText prop."},
    {name: "onChange",type: "(checked: boolean) => void",description: "Alias for onCheckedChange."},
    {name: "trackColor",type: "string",defaultValue: "Theme subtle",description: "Track color when off."},
    {name: "trackOnColor",type: "string",defaultValue: "Theme primary",description: "Track color when on."},
    {name: "thumbColor",type: "string",defaultValue: "Theme canvas",description: "Thumb color when off."},
    {name: "thumbOnColor",type: "string",defaultValue: "Theme primary foreground",description: "Thumb color when on."},
    {name: "width",type: "number",defaultValue: "48",description: "Track width in pixels."},
    {name: "height",type: "number",defaultValue: "28",description: "Track height in pixels."},
    {name: "radius",type: "number",defaultValue: "Theme pill",description: "Corner radius in pixels."},
    {name: "speed",type: "number",defaultValue: "50",description: "Higher values make the thumb settle faster."},
    {name: "stretch",type: "number",defaultValue: "36",description: "Extra thumb width on press, as a percentage."},
    {name: "hoverScale",type: "number",defaultValue: "1.035",description: "Track scale on hover."},
    {name: "colorDuration",type: "number",defaultValue: "200",description: "Color transition time in milliseconds."},
    {
      name: "switchText",
      type: "string",
      description: "The description text label displayed immediately to the right of the sliding button switch.",
    },
  ],
};