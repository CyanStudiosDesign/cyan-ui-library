import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `const HorizontalExample = () => {
  const [value, setValue] = React.useState(1);
  return <InputNumber value={value} onChange={setValue} type="horizontal" />
};`;

const dynamicVariantsExampleCode = `<div className="flex flex-col gap-6 p-4 bg-surface border border-border rounded-xl max-w-sm shadow-sm">
  {/* Vertical Stack Variant */}
  <div className="space-y-1.5">
    <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">Vertical Control</span>
    <InputNumber value={10} onChange={(v) => console.log(v)} type="vertical" />
  </div>

  {/* Compact Table-Row Variant */}
  <div className="space-y-1.5">
    <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">Compact Layout</span>
    <InputNumber value={5} onChange={(v) => console.log(v)} type="compact" min={1} max={10} />
  </div>

  {/* Labeled Structural Variant */}
  <div>
    <InputNumber value={1} onChange={(v) => console.log(v)} type="labeled" step={5} />
  </div>
</div>`;

export const inputNumberDoc: ComponentDoc = {
  slug: "input-number",
  title: "Input Number",
  description:
    "A bounded numeric input component featuring multi-variant layout structures, automated stepping intervals, and high-contrast conditional tracking overrides.",

  installation: {
    command: "cyan add input-number",
    manual: [
      "Copy the input-number core, variants, and control sub-files into your components/ui directory.",
      "Verify that focus-ring-visible is configured within your global utility rules for semantic keyboard accessibility.",
    ],
  },

  usage: {
    importCode: `import { InputNumber } from "@/components/ui/input-number";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "horizontal-default",
      title: "Horizontal Layout",
      description: "The default row format placing symmetrical decrement and increment button tags directly on either side of the center text field grid.",
      previewKey: "input-number-horizontal",
      code: defaultExampleCode,
    },
    {
      id: "layout-variants",
      title: "Layout Structures",
      description: "Demonstrates specialized layout configurations—including space-saving stacked boxes, downscaled compact boundaries, and pre-labeled configurations.",
      previewKey: "input-number-variants",
      code: dynamicVariantsExampleCode,
    },
  ],

  props: [
    {
      name: "value",
      type: "number",
      description: "The live controlled value managed by the parent component or form container framework layer.",
    },
    {
      name: "onChange",
      type: "(value: number) => void",
      description: "Callback execution hook fired when math changes trigger, passing down the fully evaluated, bounded output integer.",
    },
    {
      name: "type",
      type: '"horizontal" | "vertical" | "compact" | "labeled"',
      defaultValue: '"horizontal"',
      description: "Switches the presentation design skin to alter control alignment tracking rules or layout scales completely.",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "The absolute minimum value threshold layer. Reaching this bound freezes input decreases and disables the minus tracking key.",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "10000",
      description: "The maximum value ceiling boundary. Reaching this bound disables plus operations.",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "The arithmetic interval offset added or subtracted from the active tracking state per button trigger event.",
    },
  ],
};