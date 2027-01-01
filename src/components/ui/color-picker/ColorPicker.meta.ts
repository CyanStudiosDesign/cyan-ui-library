import type { ComponentMeta } from "@/registry/types";

const importCode = `import { ColorPicker } from "@/components/ui/color-picker";`;
const exampleCode = `const [color, setColor] = useState("#38bdf8");

<ColorPicker
  label="Accent Color"
  value={color}
  onChange={setColor}
/>`;

export const colorPickerMeta: ComponentMeta = {
  slug: "color-picker",
  title: "Color Picker",
  category: "inputs",
  isNew: true,
  description:
    "An accessible color picker with a 2D saturation/brightness plane, hue slider, hex input, and preset swatches.",
  installation: { command: "cyan ui color-picker" },
  dependencies: { packages: ["lucide-react", "clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        defaultValue: "inline",
        options: [
          ["inline", "Inline"],
          ["popover", "Popover"],
        ],
      },
      {
        type: "color",
        name: "value",
        label: "Color",
        defaultValue: "#38bdf8",
      },
      {
        type: "boolean",
        name: "showSwatches",
        label: "Show Swatches",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "showHexInput",
        label: "Show Hex Input",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "disabled",
        label: "Disabled",
        defaultValue: false,
      },
    ],
    code: (values, imports) => {
      const variant = values.variant ?? "inline";
      const color = values.value ?? "#38bdf8";
      const showSwatches = values.showSwatches !== "false";
      const showHexInput = values.showHexInput !== "false";
      const disabled = values.disabled === "true";
      return `${imports}

<ColorPicker
  variant="${variant}"
  defaultValue="${color}"
  showSwatches={${showSwatches}}
  showHexInput={${showHexInput}}
  disabled={${disabled}}
/>`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    { name: "value", type: "string", defaultValue: "-", description: "Controlled hex color value (e.g. #38bdf8)." },
    { name: "defaultValue", type: "string", defaultValue: "\"#38bdf8\"", description: "Initial hex color for uncontrolled mode." },
    { name: "onChange", type: "(color: string) => void", defaultValue: "-", description: "Callback fired when the color changes." },
    { name: "label", type: "string", defaultValue: "-", description: "Optional label displayed above the picker." },
    { name: "variant", type: "\"popover\" | \"inline\"", defaultValue: "\"popover\"", description: "Render as a trigger with popover or inline panel." },
    { name: "swatches", type: "string[]", defaultValue: "DEFAULT_COLOR_SWATCHES", description: "Preset hex swatches rendered below the hex input." },
    { name: "showSwatches", type: "boolean", defaultValue: "true", description: "Toggle visibility of preset swatches." },
    { name: "showHexInput", type: "boolean", defaultValue: "true", description: "Toggle visibility of the hex input row." },
    { name: "size", type: "\"sm\" | \"md\"", defaultValue: "\"md\"", description: "Trigger button size in popover mode." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Disable all color picker interactions." },
  ],
};
