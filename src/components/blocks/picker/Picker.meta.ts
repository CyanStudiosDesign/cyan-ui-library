import type { ComponentMeta } from "@/registry/types";

export const pickerMeta: ComponentMeta = {
  slug: "picker",
  title: "Picker",
  category: "blocks",
  isNew: true,
  description:
    "An overlapping-avatar people picker with a multi-select popover, smooth stack transitions, and tactile Web Audio feedback.",
  installation: {
    command: "cyan ui picker",
    manual: [
      "Copy src/components/blocks/picker and src/lib/sound-engine.ts into your project.",
      "Ensure lucide-react, clsx, and tailwind-merge are installed.",
    ],
  },
  dependencies: {
    packages: ["lucide-react", "clsx", "tailwind-merge"],
  },
  usage: {
    importCode: 'import { Picker } from "@/components/blocks/picker";',
    exampleCode: `import { Picker } from "@/components/blocks/picker";

export default function PickerDemo() {
  return <Picker overlap={10} volume={0.6} />;
}`,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "align",
        label: "Popup Align",
        defaultValue: "center",
        options: [
          ["start", "Left (Start)"],
          ["center", "Center"],
          ["end", "Right (End)"],
        ],
      },
      {
        type: "range",
        name: "overlap",
        label: "Overlap (px)",
        defaultValue: 10,
        min: 0,
        max: 18,
        step: 1,
      },
      {
        type: "range",
        name: "volume",
        label: "Volume",
        defaultValue: 0.6,
        min: 0,
        max: 1,
        step: 0.1,
      },
      {
        type: "range",
        name: "maxAvatars",
        label: "Max Avatars",
        defaultValue: 4,
        min: 1,
        max: 6,
        step: 1,
      },
      {
        type: "boolean",
        name: "multiple",
        label: "Multiple",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "disabled",
        label: "Disabled",
        defaultValue: false,
      },
    ],
    code: (values, importCode) => {
      const props = [
        values.align && values.align !== "start" ? `align="${values.align}"` : "",
        values.overlap !== "10" ? `overlap={${values.overlap}}` : "",
        values.volume !== "0.6" ? `volume={${values.volume}}` : "",
        values.maxAvatars !== "4" ? `maxAvatars={${values.maxAvatars}}` : "",
        values.multiple === "false" ? "multiple={false}" : "",
        values.disabled === "true" ? "disabled" : "",
      ]
        .filter(Boolean)
        .join(" ");

      const jsx = props ? `<Picker ${props} />` : "<Picker />";
      return `${importCode}\n\nexport default function PickerDemo() {\n  return ${jsx};\n}`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Default Picker",
      description:
        "Overlapping avatar pill trigger with a multi-select team checklist and tactile sound feedback.",
      demo: "PickerDefaultPreview",
      code: `import { Picker } from "@/components/blocks/picker";

export default function PickerDemo() {
  return <Picker overlap={10} volume={0.6} />;
}`,
    },
    {
      id: "single",
      title: "Single Select & Custom Overlap",
      description:
        "Restrict selection to a single person with looser avatar spacing and muted sound.",
      demo: "PickerSinglePreview",
      code: `import { Picker } from "@/components/blocks/picker";

export default function SinglePickerDemo() {
  return (
    <Picker
      multiple={false}
      defaultValue={["priya-raman"]}
      overlap={4}
      volume={0}
    />
  );
}`,
    },
  ],
  props: [
    {
      name: "items",
      type: "PickerItem[]",
      defaultValue: "DEFAULT_PICKER_ITEMS",
      description: "Selectable items rendered in the dropdown list.",
    },
    {
      name: "value",
      type: "string[]",
      defaultValue: "undefined",
      description: "Controlled selected item IDs.",
    },
    {
      name: "defaultValue",
      type: "string[]",
      defaultValue: '["marco-bellini", "adam-marsh", "priya-raman"]',
      description: "Initial selected item IDs when uncontrolled.",
    },
    {
      name: "onValueChange",
      type: "(value: string[]) => void",
      defaultValue: "undefined",
      description: "Callback invoked when selected IDs change.",
    },
    {
      name: "overlap",
      type: "number",
      defaultValue: "10",
      description: "Pixel overlap between stacked avatars in the trigger pill.",
    },
    {
      name: "volume",
      type: "number",
      defaultValue: "0.6",
      description:
        "Interaction sound volume from 0 (muted) to 1, scaled by the global SoundEngine.",
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "true",
      description: "Enables multi-select checkboxes when true.",
    },
    {
      name: "maxAvatars",
      type: "number",
      defaultValue: "4",
      description:
        "Maximum avatars shown in the trigger pill before displaying a +N overflow badge.",
    },
    {
      name: "avatarSize",
      type: "number",
      defaultValue: "28",
      description: "Diameter in pixels of avatars inside the trigger pill.",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select people"',
      description: "Label shown in the trigger pill when nothing is selected.",
    },
    {
      name: "align",
      type: '"start" | "center" | "end"',
      defaultValue: '"start"',
      description: "Horizontal alignment of the dropdown panel.",
    },
    {
      name: "side",
      type: '"bottom" | "top"',
      defaultValue: '"bottom"',
      description: "Vertical placement of the dropdown panel.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables the picker trigger and interactions.",
    },
  ],
};
