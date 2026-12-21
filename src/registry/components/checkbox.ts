import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `export default function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <label htmlFor="terms" className="text-sm font-medium">
        Accept terms and conditions
      </label>
    </div>
  );
}`;

export const checkboxDoc: ComponentDoc = {
  slug: "checkbox",
  title: "Checkbox",
  description:
    "A form selection control that allows users to toggle binary options on or off, standalone or paired with structural descriptive labels.",

  installation: {
    command: "cyan add checkbox",
    manual: [
      "Copy the checkbox component file into your local components/ui directory.",
      "Ensure you have matching interactive focus-visible utilities configured in your global stylesheet layout.",
    ],
  },

  usage: {
    importCode: `import { Checkbox } from "@/components/ui/checkbox";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "checkbox-card-default",
      title: "Card Style Selector",
      description: "An enclosed interactive card wrapper containing an aligned checkbox control block.",
      previewKey: "checkbox-card-default",
      code: `import { Checkbox } from "@/components/ui/checkbox";

export default function CheckboxCardDefaultDemo() {
  return (
    <label className="flex items-center gap-3 p-4 max-w-sm bg-surface border border-border rounded-lg cursor-pointer select-none hover:bg-subtle/50 transition-colors duration-200">
      <Checkbox id="card-default" />
      <span className="text-base font-medium text-fg">Default Action</span>
    </label>
  );
}`,
    },
    {
      id: "checkbox-disabled",
      title: "Disabled Option State",
      description: "Demonstrates a deactivated non-interactive checked layout utilizing cursor feedback constraints.",
      previewKey: "checkbox-disabled",
      code: `import { Checkbox } from "@/components/ui/checkbox";

export default function CheckboxDisabledDemo() {
  return (
    <div className="max-w-md">
      <label className="flex items-center gap-3 cursor-not-allowed select-none opacity-60">
        <Checkbox id="disabled-state" disabled defaultChecked />
        <span className="text-sm font-medium text-fg">Disabled option state</span>
      </label>
    </div>
  );
}`,
    },
    {
      id: "checkbox-with-description",
      title: "Standard Layout with Description",
      description: "A dual-layer typography block matching secondary helper labels neatly alongside a checkbox control target.",
      previewKey: "checkbox-with-description",
      code: `import { Checkbox } from "@/components/ui/checkbox";

export default function CheckboxWithDescriptionDemo() {
  return (
    <div className="max-w-md">
      <div className="flex items-start gap-3">
        <Checkbox id="with-desc" />
        
        <label 
          htmlFor="with-desc" 
          className="flex flex-col gap-1 cursor-pointer select-none"
        >
          <span className="text-base font-medium text-fg leading-none">Enable Notifications</span>
          <span className="text-sm text-fg-muted font-normal">
            Receive real-time push alerts regarding automated software updates and system infrastructure events.
          </span>
        </label>
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {name: "label",type: "string",description: "Optional text label beside the box."},
    {name: "color",type: "string",description: "Label and resting outline color."},
    {name: "fillColor",type: "string",description: "Checked box fill."},
    {name: "checkColor",type: "string",description: "Color of the checkmark."},
    {name: "boxSize",type: "number",defaultValue: "20",description: "Box size in pixels."},
    {name: "boxRadius",type: "number",defaultValue: "Theme radius",description: "Corner radius in pixels."},
    {name: "fontSize",type: "number",description: "Optional label size in pixels."},
    {name: "bounce",type: "number",defaultValue: "0.2",description: "Amount of overshoot on the checkmark spring."},
    {name: "strikeLag",type: "number",defaultValue: "0.12",description: "Delay before the strike, in seconds."},
    {name: "doneOpacity",type: "number",defaultValue: "0.55",description: "Checked label opacity when it has a strike."},
    { name: "strike", type: '"left" | "right" | "center" | "none"', defaultValue: '"none"', description: "Direction of the optional label strike." },
    {
      name: "id",
      type: "string",
      description:
        "A unique text reference matching associated accessible HTML layout labels.",
    },
    {
      name: "checked",
      type: "boolean",
      defaultValue: "false",
      description:
        "Controls the active visual toggled state of the internal check indicator icon.",
    },
    {
      name: "onChange",
      type: "(checked: boolean) => void",
      defaultValue: "undefined",
      description:
        "Callback function fired when value updates, tracking changes to check parameters.",
    },
    {
      name: "defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description:
        "Sets the underlying default value parameter upon base initialization.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Blocks user click streams, updating visual parameters to match deactivated layout states.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom styling token targets injected onto the container box outline wrapper.",
    },
  ],
};
