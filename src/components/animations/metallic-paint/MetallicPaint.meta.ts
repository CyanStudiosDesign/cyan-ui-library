import type { ComponentMeta } from "@/registry/types";

const importCode = `import { MetallicPaint } from "@/components/animations/metallic-paint";`;
const exampleCode = `<MetallicPaint label="CYAN" speed={0.6} patternScale={2.4} edge={1} liquid={0.35} />`;

export const metallicPaintMeta: ComponentMeta = {
  slug: "metallic-paint",
  title: "Metallic Paint",
  category: "animate",
  isNew: true,
  description:
    "A WebGL liquid chrome and metallic refraction shader rendered over custom typography, logos, or image masks.",
  installation: { command: "cyan ui metallic-paint" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "text",
        name: "label",
        label: "Label",
        defaultValue: "CYAN",
      },
      {
        type: "range",
        name: "speed",
        label: "Speed",
        defaultValue: 0.6,
        min: 0,
        max: 2,
        step: 0.1,
      },
      {
        type: "range",
        name: "patternScale",
        label: "Pattern Scale",
        defaultValue: 2.4,
        min: 1,
        max: 5,
        step: 0.2,
      },
      {
        type: "range",
        name: "liquid",
        label: "Liquid Flow",
        defaultValue: 0.35,
        min: 0,
        max: 1,
        step: 0.05,
      },
    ],
    code: (values, imports) => {
      const label = values.label ?? "CYAN";
      const speed = Number(values.speed ?? 0.6);
      const patternScale = Number(values.patternScale ?? 2.4);
      const liquid = Number(values.liquid ?? 0.35);
      return `${imports}

<MetallicPaint label="${label}" speed={${speed}} patternScale={${patternScale}} liquid={${liquid}} />`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    {
      name: "label",
      type: "string",
      defaultValue: '""',
      description: "Text rendered into the metallic mask when imageSrc is omitted.",
    },
    {
      name: "imageSrc",
      type: "string",
      defaultValue: "-",
      description: "Optional transparent PNG/SVG mask URL.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "0.6",
      description: "Liquid flow animation speed.",
    },
    {
      name: "patternScale",
      type: "number",
      defaultValue: "2.4",
      description: "Spatial scale of the chrome bands.",
    },
  ],
};
