import type { ComponentMeta } from "@/registry/types";

const importCode = `import { CometDial } from "@/components/ui/comet-dial";`;
const exampleCode = `<CometDial
  defaultValue={62}
  size={250}
  sweep={320}
  thickness={5}
  speed={25}
  momentum={1}
  tapBounce={0.2}
/>`;

export const cometDialMeta: ComponentMeta = {
  slug: "comet-dial",
  title: "Comet Dial",
  category: "inputs",
  isNew: true,
  description:
    "An odometer-inspired rotary dial with major/minor tick marks, spring physics, flick momentum, tap bounce, and a velocity-driven comet-tail arc.",
  installation: { command: "cyan ui comet-dial" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "value",
        label: "Value",
        defaultValue: 62,
        min: 0,
        max: 100,
        step: 1,
      },
      {
        type: "range",
        name: "size",
        label: "Size",
        defaultValue: 250,
        min: 160,
        max: 320,
        step: 10,
      },
      {
        type: "range",
        name: "sweep",
        label: "Sweep",
        defaultValue: 320,
        min: 180,
        max: 350,
        step: 10,
      },
      {
        type: "range",
        name: "thickness",
        label: "Thickness",
        defaultValue: 5,
        min: 2,
        max: 12,
        step: 1,
      },
      {
        type: "range",
        name: "speed",
        label: "Speed",
        defaultValue: 25,
        min: 5,
        max: 100,
        step: 5,
      },
      {
        type: "range",
        name: "momentum",
        label: "Momentum",
        defaultValue: 1,
        min: 0,
        max: 2,
        step: 0.1,
      },
      {
        type: "range",
        name: "tapBounce",
        label: "Tap Bounce",
        defaultValue: 0.2,
        min: 0,
        max: 0.8,
        step: 0.05,
      },
      {
        type: "boolean",
        name: "disabled",
        label: "Disabled",
        defaultValue: false,
      },
    ],
    code: (values, imports) => {
      const value = Number(values.value ?? 62);
      const size = Number(values.size ?? 250);
      const sweep = Number(values.sweep ?? 320);
      const thickness = Number(values.thickness ?? 5);
      const speed = Number(values.speed ?? 25);
      const momentum = Number(values.momentum ?? 1);
      const tapBounce = Number(values.tapBounce ?? 0.2);
      const disabled = values.disabled === "true";

      return `${imports}

<CometDial
  value={${value}}
  size={${size}}
  sweep={${sweep}}
  thickness={${thickness}}
  speed={${speed}}
  momentum={${momentum}}
  tapBounce={${tapBounce}}${disabled ? "\n  disabled" : ""}
/>`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode },
  ],
  props: [
    {
      name: "value",
      type: "number",
      defaultValue: "-",
      description: "Controlled numeric value.",
    },
    {
      name: "defaultValue",
      type: "number",
      defaultValue: "62",
      description: "Initial uncontrolled value.",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "250",
      description: "Diameter of the dial in pixels.",
    },
    {
      name: "sweep",
      type: "number",
      defaultValue: "320",
      description: "Total arc sweep in degrees.",
    },
    {
      name: "thickness",
      type: "number",
      defaultValue: "5",
      description: "Stroke thickness of the dial track and lit arc.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "25",
      description: "Spring stiffness speed (0–100).",
    },
    {
      name: "momentum",
      type: "number",
      defaultValue: "1",
      description: "Flick momentum multiplier on pointer release.",
    },
    {
      name: "tapBounce",
      type: "number",
      defaultValue: "0.2",
      description: "Spring bounce factor on tap or keyboard step.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disable pointer and keyboard interaction.",
    },
  ],
};
