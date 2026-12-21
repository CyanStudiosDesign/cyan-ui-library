import type { ComponentDoc } from "@/registry/types";

const importCode = "import { GlassButton } from \"@/components/blocks/glass-button\";";
const exampleCode = "<GlassButton>Save changes</GlassButton>";

export const glassButtonDoc: ComponentDoc = {
  slug: "glass-button",
  title: "Glass Button",
  description: "A frosted button with an animated label and optional pointer pull.",
  installation: { manual: ["Copy src/components/blocks/glass-button plus src/lib/glass-light.ts and src/lib/GlassLight.module.css. Use Cyan’s Tailwind CSS setup."] },
  usage: { importCode, exampleCode },
  examples: [{ id: "default", title: "Default preview", previewKey: "glass-button-default", code: exampleCode }],
  props: [
    { name: "material", type: "\"clear\" | \"tinted\"", defaultValue: "\"clear\"", description: "Clear glass refracts the backdrop in Chromium and falls back to blur. Tinted glass uses your own background color." },
    { name: "size", type: "\"sm\" | \"md\" | \"lg\" | \"xl\"", defaultValue: "\"md\"", description: "Sets the button height to 32, 40, 48, or 64 pixels." },
    { name: "tempo", type: "\"default\" | \"quick\"", defaultValue: "Page default", description: "Controls label transition speed. Omit to inherit setGlassTempo." },
    { name: "tint", type: "number", defaultValue: "0.6", description: "Dark tint opacity in clear mode, from 0 to 1." },
    { name: "icon", type: "ReactNode", description: "Optional decorative icon." },
    { name: "iconPosition", type: "\"start\" | \"end\"", defaultValue: "\"end\"", description: "Icon placement." },
    { name: "asChild", type: "boolean", defaultValue: "false", description: "Apply the glass style to one existing element, such as a link." },
    { name: "pull", type: "boolean", defaultValue: "true", description: "Stretch on drag and spring back on release." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables activation." },
    { name: "className", type: "string", description: "Classes applied to the rendered button or child." },
  ],
};
