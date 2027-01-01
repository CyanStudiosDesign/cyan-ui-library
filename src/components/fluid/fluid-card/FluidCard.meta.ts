import type { ComponentMeta } from "@/registry/types";

const importCode = `import {
  FluidCard,
  FluidCardHeader,
  FluidCardTitle,
  FluidCardDescription,
  FluidCardFooter,
} from "@/components/fluid/fluid-card";`;

const exampleCode = `<div className="fluid-stage relative grid min-h-[380px] place-items-center overflow-hidden rounded-xl bg-[#14222c] p-6">
  <img
    src="/images/liquid-glass/frost-scene.jpg"
    alt=""
    className="absolute inset-0 size-full object-cover"
  />
  <FluidCard variant="frost-veil" backdrop=".fluid-stage" roundness={0.12} className="max-w-sm text-white">
    <FluidCardHeader>
      <FluidCardTitle>Balanced Everyday Veil</FluidCardTitle>
      <FluidCardDescription>
        Live Fluid Glass optics with selectable Frost Veil, Prism Warp, Deep Dome, Clear Crystal, or None.
      </FluidCardDescription>
    </FluidCardHeader>
    <FluidCardFooter>
      <span className="text-xs font-mono opacity-80">variant="frost-veil"</span>
    </FluidCardFooter>
  </FluidCard>
</div>`;

export const fluidCardMeta: ComponentMeta = {
  slug: "fluid-card",
  title: "Fluid Card",
  category: "fluid",
  isNew: true,
  gridSpan: "2x2",
  description:
    "Composable UI card powered by reusable Fluid Glass optics with instant switching between Prism Warp, Deep Dome, Clear Crystal, Frost Veil, and None.",
  installation: {
    command: "cyan ui fluid-card",
  },
  dependencies: {
    packages: [],
  },
  usage: {
    importCode,
    exampleCode,
  },
  playground: {
    description:
      "Switch between the four Fluid Glass presets or None, adjust card roundness and density, or customize optical parameters.",
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Fluid Glass",
        defaultValue: "frost-veil",
        options: [
          ["frost-veil", "Frost Veil"],
          ["prism-warp", "Prism Warp"],
          ["deep-dome", "Deep Dome"],
          ["clear-crystal", "Clear Crystal"],
          ["none", "None"],
        ],
      },
      {
        type: "select",
        name: "scene",
        label: "Backdrop Scene",
        defaultValue: "frost",
        options: [
          ["frost", "Nordic Frost Foliage"],
          ["auto", "Match Preset"],
          ["prism", "Prism Spectrum (Black)"],
          ["organic", "Pelagic Organic Photo"],
          ["crystal", "Travertine Caustics"],
        ],
      },
      {
        type: "range",
        name: "roundness",
        label: "Roundness",
        defaultValue: 0.12,
        min: 0,
        max: 0.5,
        step: 0.01,
      },
      {
        type: "select",
        name: "size",
        label: "Density",
        defaultValue: "md",
        options: [
          ["sm", "Small"],
          ["md", "Medium"],
          ["lg", "Large"],
        ],
      },
      {
        type: "boolean",
        name: "custom",
        label: "Custom Optic Overrides",
        defaultValue: false,
        when: (v) => v.variant !== "none",
      },
      {
        type: "range",
        name: "bevel",
        label: "Bevel Width (side fraction)",
        defaultValue: 0.1,
        min: 0.02,
        max: 0.45,
        step: 0.01,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "range",
        name: "displacement",
        label: "Displacement Strength",
        defaultValue: 0.05,
        min: 0,
        max: 0.4,
        step: 0.01,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "range",
        name: "blur",
        label: "Pre-Displacement Blur",
        defaultValue: 0.03,
        min: 0,
        max: 0.2,
        step: 0.01,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "range",
        name: "dispersion",
        label: "R/B Dispersion Scale",
        defaultValue: 0,
        min: 0,
        max: 0.35,
        step: 0.005,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "range",
        name: "tint",
        label: "Tint Opacity",
        defaultValue: 0.1,
        min: 0,
        max: 0.6,
        step: 0.02,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "range",
        name: "rim",
        label: "Rim Highlight",
        defaultValue: 0.85,
        min: 0,
        max: 1.5,
        step: 0.05,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "range",
        name: "shadow",
        label: "Drop Shadow",
        defaultValue: 0.15,
        min: 0,
        max: 0.8,
        step: 0.05,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
      {
        type: "boolean",
        name: "squircle",
        label: "Squircle Geometry",
        defaultValue: true,
        when: (v) => v.variant !== "none" && v.custom === "true",
      },
    ],
    code: (values, imports) => {
      const variant = values.variant || "frost-veil";
      const lines = [`variant="${variant}"`, `backdrop=".fluid-stage"`];
      if (values.roundness && values.roundness !== "0.12") {
        lines.push(`roundness={${values.roundness}}`);
      }
      if (values.size && values.size !== "md") {
        lines.push(`size="${values.size}"`);
      }
      if (variant !== "none" && values.custom === "true") {
        for (const k of [
          "bevel",
          "displacement",
          "blur",
          "dispersion",
          "tint",
          "rim",
          "shadow",
        ]) {
          if (values[k] !== undefined) lines.push(`${k}={${values[k]}}`);
        }
        if (values.squircle === "false") lines.push("squircle={false}");
      }
      return `${imports}\n\n<FluidCard\n  ${lines.join("\n  ")}\n>\n  <FluidCardHeader>\n    <FluidCardTitle>Fluid Card</FluidCardTitle>\n    <FluidCardDescription>Reusable Fluid Glass surface optics.</FluidCardDescription>\n  </FluidCardHeader>\n</FluidCard>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Interactive Fluid Glass Card",
      demo: "DefaultPreview",
      code: exampleCode,
    },
    {
      id: "variants",
      title: "All Fluid Glass Presets + None",
      description:
        "Compare Prism Warp, Deep Dome, Clear Crystal, Frost Veil, and None (solid surface fallback) side by side, or apply FluidSurface / useFluidGlass to any custom component.",
      demo: "FluidCardVariants",
      code: `import { FluidSurface } from "@/lib/liquid-glass";

<FluidSurface variant="clear-crystal" backdrop=".stage" className="rounded-2xl p-6">
  Custom panel wrapped with reusable Fluid Glass optics
</FluidSurface>`,
    },
  ],
  props: [
    {
      name: "variant",
      type: "\"prism-warp\" | \"deep-dome\" | \"clear-crystal\" | \"frost-veil\" | \"none\"",
      defaultValue: "\"frost-veil\"",
      description: "Selects the Fluid Glass optical material preset, or `none` to render a crisp solid fallback card.",
    },
    {
      name: "roundness",
      type: "number",
      defaultValue: "CSS radius",
      description: "Optional corner roundness fraction (`0..0.5`). Omit to automatically match the card's CSS `border-radius`.",
    },
    {
      name: "size",
      type: "\"sm\" | \"md\" | \"lg\"",
      defaultValue: "\"md\"",
      description: "Internal spacing and typography density scale.",
    },
    {
      name: "bevel",
      type: "number",
      defaultValue: "Preset",
      description: "Edge bevel width as a fraction of the shorter card side.",
    },
    {
      name: "displacement",
      type: "number",
      defaultValue: "Preset",
      description: "Rim displacement strength as a fraction of the shorter card side.",
    },
    {
      name: "blur",
      type: "number",
      defaultValue: "Preset",
      description: "Pre-displacement Gaussian blur sigma as a fraction of the shorter card side.",
    },
    {
      name: "dispersion",
      type: "number",
      defaultValue: "Preset",
      description: "Symmetric R/B chromatic dispersion scale applied inside displaced bevels.",
    },
    {
      name: "tint",
      type: "number",
      defaultValue: "Preset",
      description: "Veil tint opacity applied after displacement.",
    },
    {
      name: "rim",
      type: "number",
      defaultValue: "Preset",
      description: "Directional ~1px bright specular rim highlight intensity.",
    },
    {
      name: "shadow",
      type: "number",
      defaultValue: "Preset",
      description: "Outer contact and drop shadow intensity.",
    },
    {
      name: "squircle",
      type: "boolean",
      defaultValue: "true",
      description: "Uses continuous-curvature squircle geometry instead of circular arcs.",
    },
    {
      name: "backdrop",
      type: "string",
      description: "CSS selector for the ancestor container captured and refracted behind the card.",
    },
  ],
};
