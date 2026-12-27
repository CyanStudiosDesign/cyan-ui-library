import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { FuzzyText } from "@/components/text/fuzzy-text";

export default function FuzzyTextDemo() {
  return <FuzzyText fontSize={44}>404 SIGNAL</FuzzyText>;
}`;

export const fuzzyTextMeta: ComponentMeta = {
  slug: "fuzzy-text",
  title: "Fuzzy Text",
  category: "text",
  description:
    "Canvas-rendered scanline displacement effect that creates a live analog static distortion and intensifies on hover.",
  installation: {
    command: "cyan ui fuzzy-text",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { FuzzyText } from "@/components/text/fuzzy-text";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "text", name: "text", label: "Text", defaultValue: "404 SIGNAL" },
      { type: "range", name: "baseIntensity", label: "Base Intensity", defaultValue: 0.16, min: 0, max: 0.8, step: 0.04 },
      { type: "range", name: "hoverIntensity", label: "Hover Intensity", defaultValue: 0.55, min: 0.1, max: 1, step: 0.05 },
      { type: "range", name: "fuzzRange", label: "Fuzz Range (px)", defaultValue: 28, min: 8, max: 60, step: 4 },
      { type: "boolean", name: "enableHover", label: "Enable Hover", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        "fontSize={44}",
        values.baseIntensity && values.baseIntensity !== "0.16"
          ? `baseIntensity={${values.baseIntensity}}`
          : "",
        values.hoverIntensity && values.hoverIntensity !== "0.55"
          ? `hoverIntensity={${values.hoverIntensity}}`
          : "",
        values.fuzzRange && values.fuzzRange !== "28"
          ? `fuzzRange={${values.fuzzRange}}`
          : "",
        values.enableHover === "false" ? "enableHover={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<FuzzyText ${props}>${values.text || "404 SIGNAL"}</FuzzyText>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Default",
      demo: "DefaultPreview",
      code: defaultExampleCode,
    },
  ],
  props: [
    { name: "children", type: "ReactNode", description: "Text content rendered with scanline fuzz." },
    { name: "fontSize", type: "number | string", defaultValue: '"clamp(2rem, 5vw, 4rem)"', description: "Font size of the rendered canvas text." },
    { name: "fontWeight", type: "number | string", defaultValue: "800", description: "Font weight of the text." },
    { name: "baseIntensity", type: "number", defaultValue: "0.16", description: "Baseline horizontal scanline jitter intensity." },
    { name: "hoverIntensity", type: "number", defaultValue: "0.55", description: "Scanline jitter intensity when hovered." },
    { name: "fuzzRange", type: "number", defaultValue: "28", description: "Maximum pixel displacement per scanline." },
    { name: "enableHover", type: "boolean", defaultValue: "true", description: "Increases fuzz intensity on pointer hover." },
  ],
};
