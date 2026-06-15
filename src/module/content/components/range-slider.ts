import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<RangeSlider min={0} max={100} defaultValue={[40]}>
  <RangeSliderContent />
  <RangeSliderThumb index={0} />
</RangeSlider>`;

const dualThumbExampleCode = `<RangeSlider min={0} max={1000} step={50} defaultValue={[250, 750]}>
  <RangeSliderContent />
  <RangeSliderThumb index={0} />
  <RangeSliderThumb index={1} />
</RangeSlider>`;

const controlledExampleCode = `const ControlledRangeExample = () => {
  const [range, setRange] = React.useState([20, 80]);

  return (
    <div className="w-full max-w-sm p-6 bg-surface border border-border rounded-xl shadow-sm space-y-4 mx-auto">
      <div className="flex justify-between text-xs font-mono text-fg-muted">
        <span>Selected Bound Constraints:</span>
        <span className="font-bold text-primary">[{range.join(" - ")}]</span>
      </div>
      <RangeSlider min={0} max={100} step={5} defaultValue={range} onChange={setRange}>
        <RangeSliderContent />
        <RangeSliderThumb index={0} />
        <RangeSliderThumb index={1} />
      </RangeSlider>
    </div>
  );
};`;

export const rangeSliderDoc: ComponentDoc = {
  slug: "range-slider",
  title: "Range Slider",
  description:
    "A highly composable range slider supporting single value inputs or dual-thumb range boundaries, complete with step quantization, swipe gestures, and active collision containment.",

  installation: {
    command: "cyan add range-slider",
    manual: [
      "Copy the range-slider files into your components/ui directory tree.",
      "Verify that your design system colors include mapping setups for var(--color-primary) layers.",
    ],
  },

  usage: {
    importCode: `import { RangeSlider, RangeSliderContent, RangeSliderThumb } from "@/components/ui/range-slider";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "RangeSlider",
  children: [
    { name: "RangeSliderContent" },
    { name: "RangeSliderThumb" },
    { name: "RangeSliderThumb" },
  ],
},

  examples: [
    {
      id: "single-thumb",
      title: "Single Value Control",
      description: "A clean horizontal track containing a solitary control node, ideal for setting linear scalar variables like volume levels or asset ratings.",
      previewKey: "slider-single",
      code: defaultExampleCode,
    },
    {
      id: "dual-thumb",
      title: "Dual Bound Selection",
      description: "Instantiates a pair of slider handles mapped to calculate interval distributions. Best utilized on budget forms, age brackets, or complex database search filters.",
      previewKey: "slider-dual",
      code: dualThumbExampleCode,
    },
    {
      id: "controlled-state",
      title: "State Integration Hub",
      description: "Demonstrates controlled integration behavior. Syncs handle arrays into local state records to drive active text nodes or external layout graphs dynamically.",
      previewKey: "slider-controlled",
      code: controlledExampleCode,
    },
  ],

  props: [
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "The baseline floor value threshold limit established at the absolute left edge coordinate of the slider viewport container structure.",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "The absolute ceiling variable boundary value locked to the terminal right margin node point.",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "The strict delta interval constraint used to clamp drag math results and round coordinate points to precise increments.",
    },
    {
      name: "defaultValue",
      type: "number[]",
      defaultValue: "[20, 80]",
      description: "An array parameter configuring track indices. Array lengths determine whether the instance is treated as a single handle or standard range bar.",
    },
    {
      name: "colorScheme",
      type: "string",
      defaultValue: '"var(--color-primary)"',
      description: "Determines the background inline color applied over active track highlight fill areas and thumb perimeter borders.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Strips out pointer events, locks global click event captures, drops opacity layout depths, and removes nodes from focus chains.",
    },
    {
      name: "onChange",
      type: "(values: number[]) => void",
      description: "State update interceptor fired with the updated collection array immediately after structural pointer mutations complete calculation checks.",
    },
  ],
};