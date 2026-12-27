import type { ComponentMeta } from "@/registry/types";

export const glassButtonMeta: ComponentMeta = {
  "slug": "glass-button",
  "title": "Fluid Button",
  "category": "blocks",
  "isNew": true,
  "gridSpan": "1x2",
  "description": "A refractive glass button with pointer lighting, a water-like spring, and proximity merging through WavyMergeGroup.",
  "installation": {
    "manual": [
      "Copy src/components/blocks/glass-button, src/lib/GlassEffects.module.css, src/lib/glass-optics.tsx, src/lib/glass-tempo.ts, and src/motion/{wavy.ts,useWavyMotion.ts,WavyMergeGroup.tsx}. Use Cyan’s Tailwind CSS setup."
    ]
  },
  "usage": {
    "importCode": "import { FluidButton } from \"@/components/blocks/glass-button\";",
    "exampleCode": `<div className="flex flex-wrap items-center gap-3">
  <FluidButton material="clear">New Chat</FluidButton>
  <FluidButton material="tinted" color="#e11d48">Read More</FluidButton>
</div>`
  },
  "playground": {
    "controls": [
      {
        "type": "text",
        "name": "label",
        "label": "Label",
        "defaultValue": "Read More"
      },
      {
        "type": "select",
        "name": "material",
        "label": "Material",
        "defaultValue": "tinted",
        "options": [
          ["tinted", "Tinted"],
          ["clear", "Clear"]
        ]
      },
      {
        "type": "color",
        "name": "color",
        "label": "Color",
        "defaultValue": "#e11d48"
      },
      {
        "type": "select",
        "name": "size",
        "label": "Size",
        "defaultValue": "md",
        "options": [
          ["sm", "Small"],
          ["md", "Medium"],
          ["lg", "Large"],
          ["xl", "Extra Large"]
        ]
      },
      {
        "type": "select",
        "name": "interaction",
        "label": "Interaction",
        "defaultValue": "drag",
        "options": [
          ["drag", "Drag"],
          ["follow", "Follow"],
          ["static", "Static"]
        ]
      },
      {
        "type": "range",
        "name": "tint",
        "label": "Tint",
        "defaultValue": 0.6,
        "min": 0,
        "max": 1,
        "step": 0.05
      }
    ],
    "code": (values, importCode) => {
      const props = [
        `material="${values.material || "tinted"}"`,
        values.color ? `color="${values.color}"` : "",
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.interaction && values.interaction !== "drag"
          ? `interaction="${values.interaction}"`
          : "",
        values.material === "clear" && values.tint !== "0.6"
          ? `tint={${values.tint}}`
          : "",
      ]
        .filter(Boolean)
        .join(" ");

      return `${importCode}\n\n<FluidButton ${props}>\n  ${values.label || "Read More"}\n</FluidButton>`;
    }
  },
  "examples": [
    {
      "id": "default",
      "title": "Default preview",
      "demo": "GlassButtonPreview",
      "code": `<div className="flex flex-wrap items-center gap-3">
  <FluidButton material="clear">New Chat</FluidButton>
  <FluidButton material="tinted" color="#e11d48">Read More</FluidButton>
</div>`
    },
    {
      "id": "variations",
      "title": "Colors, Sizes & Interactions",
      "description": "Clear and tinted color options, size scales from sm to xl, and drag, follow, or static pointer interactions.",
      "demo": "GlassButtonVariations",
      "code": `import { GlassButton } from "@/components/blocks/glass-button";

export default function GlassButtonVariations() {
  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-radius border border-border bg-surface p-6">
      {/* Colors & Materials */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="clear">Clear</GlassButton>
        <GlassButton material="clear" color="#6366f1" tint={0.35}>Clear Indigo</GlassButton>
        <GlassButton material="tinted" color="#0284c7">Tinted Sky</GlassButton>
        <GlassButton material="tinted" color="#e11d48">Tinted Rose</GlassButton>
        <GlassButton material="tinted" color="#059669">Tinted Emerald</GlassButton>
      </div>

      {/* Sizes */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton size="sm">Small</GlassButton>
        <GlassButton size="md">Medium</GlassButton>
        <GlassButton size="lg">Large</GlassButton>
        <GlassButton size="xl">Extra Large</GlassButton>
      </div>

      {/* Pointer Interaction */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton interaction="drag">Pointer Drag</GlassButton>
        <GlassButton interaction="follow">Pointer Follow</GlassButton>
        <GlassButton interaction="static">Static Light</GlassButton>
      </div>
    </div>
  );
}`
    }
  ],
  "props": [
    {
      "name": "material",
      "type": "\"clear\" | \"tinted\"",
      "defaultValue": "\"clear\"",
      "description": "Clear glass bends a supplied image or the live backdrop where supported and falls back to frost. Tinted glass uses your own background color."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "\"md\"",
      "description": "Sets the button height to 32, 40, 48, or 64 pixels."
    },
    {
      "name": "tempo",
      "type": "\"default\" | \"quick\"",
      "defaultValue": "Page default",
      "description": "Controls label transition speed. Omit to inherit setGlassTempo."
    },
    {
      "name": "tint",
      "type": "number",
      "defaultValue": "0.6",
      "description": "Tint opacity in clear mode, from 0 to 1."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Optional decorative icon."
    },
    {
      "name": "iconPosition",
      "type": "\"start\" | \"end\"",
      "defaultValue": "\"end\"",
      "description": "Icon placement."
    },
    {
      "name": "asChild",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Apply the glass style to one existing element, such as a link."
    },
    {
      "name": "pull",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Stretch on drag and spring back on release."
    },
    {
      "name": "interaction",
      "type": "\"follow\" | \"drag\" | \"static\"",
      "defaultValue": "Derived from pull",
      "description": "Follow moves the reflection, drag also pulls the glass, and static holds the reflection still."
    },
    {
      "name": "src",
      "type": "string",
      "description": "Same-origin or CORS-enabled image to sample in clear mode. Display the same image on the backdrop element."
    },
    {
      "name": "fit",
      "type": "\"cover\" | \"contain\"",
      "defaultValue": "\"cover\"",
      "description": "How the image is centered and sized on the backdrop element."
    },
    {
      "name": "backdropRef",
      "type": "RefObject<HTMLElement | null>",
      "defaultValue": "Button parent",
      "description": "Element that positions and sizes the sampled image."
    },
    {
      "name": "refraction",
      "type": "number",
      "defaultValue": "1",
      "description": "Strength of the bevel displacement, from 0 to 2."
    },
    {
      "name": "dispersion",
      "type": "number",
      "defaultValue": "0.35",
      "description": "Color separation around the rim when sampling an image, from 0 to 1."
    },
    {
      "name": "reflection",
      "type": "number",
      "defaultValue": "1",
      "description": "Strength of the rim and pointer light, from 0 to 1."
    },
    {
      "name": "frost",
      "type": "number",
      "defaultValue": "0",
      "description": "Softens the transmitted image or live backdrop, from 0 to 1."
    },
    {
      "name": "color",
      "type": "string",
      "defaultValue": "Black (clear), #0041c2 (tinted)",
      "description": "CSS color for the clear tint or the tinted surface."
    },
    {
      "name": "highlightColor",
      "type": "string",
      "defaultValue": "\"#00bbff\"",
      "description": "CSS tint visible while holding the button down."
    },
    {
      "name": "shadow",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Contact shadow strength, from 0 to 1."
    },
    {
      "name": "elevation",
      "type": "number",
      "defaultValue": "0.4",
      "description": "Glass depth and shadow offset, from 0 to 1."
    },
    {
      "name": "smoothness",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Higher values give the spring a slower response, from 0 to 1."
    },
    {
      "name": "wobble",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Amount of spring oscillation and velocity-based stretch, from 0 to 1."
    },
    {
      "name": "maxDevicePixelRatio",
      "type": "number",
      "defaultValue": "2",
      "description": "Rendering resolution cap for image refraction, from 1 to 3."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables activation."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Classes applied to the rendered button or child."
    }
  ]
};
