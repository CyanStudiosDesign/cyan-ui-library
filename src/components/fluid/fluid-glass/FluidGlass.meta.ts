import type { ComponentMeta } from "@/registry/types";

const importCode = `import { FluidGlass } from "@/components/fluid/fluid-glass";`;

const exampleCode = `<div className="glass-stage relative grid h-[480px] place-items-center overflow-hidden rounded-xl bg-black">
  <img
    src="/images/liquid-glass/prism-scene.jpg"
    alt=""
    className="absolute inset-0 size-full object-cover"
  />
  <h2 className="relative z-0 text-6xl font-bold text-white">optic warp</h2>
  <FluidGlass variant="prism-warp" backdrop=".glass-stage" />
</div>`;

export const fluidGlassMeta: ComponentMeta = {
  slug: "fluid-glass",
  title: "Fluid Glass",
  category: "fluid",
  isNew: true,
  gridSpan: "2x2",
  description:
    "Unified refractive glass lens system with four optical presets (Prism Warp, Deep Dome, Clear Crystal, Frost Veil), configurable roundness, cached displacement maps, and separable pre-blur.",
  installation: {
    command: "cyan ui fluid-glass",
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
      "Switch between the four optical material presets, tune corner roundness, mix across four hero scenes, or override every optical parameter individually.",
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Preset Variant",
        defaultValue: "prism-warp",
        options: [
          ["prism-warp", "Prism Warp"],
          ["deep-dome", "Deep Dome"],
          ["clear-crystal", "Clear Crystal"],
          ["frost-veil", "Frost Veil"],
        ],
      },
      {
        type: "select",
        name: "scene",
        label: "Backdrop Scene",
        defaultValue: "auto",
        options: [
          ["auto", "Match Preset"],
          ["prism", "Prism Spectrum (Black)"],
          ["organic", "Pelagic Organic Photo"],
          ["crystal", "Travertine Caustics"],
          ["frost", "Nordic Frost Foliage"],
        ],
      },
      {
        type: "range",
        name: "roundness",
        label: "Roundness",
        defaultValue: 0.25,
        min: 0,
        max: 0.5,
        step: 0.01,
      },
      {
        type: "boolean",
        name: "handle",
        label: "Show Grab Handle",
        defaultValue: false,
      },
      {
        type: "range",
        name: "sizeFraction",
        label: "Lens Width Fraction",
        defaultValue: 0.3,
        min: 0.18,
        max: 0.45,
        step: 0.02,
      },
      {
        type: "boolean",
        name: "custom",
        label: "Custom Optic Overrides",
        defaultValue: false,
      },
      {
        type: "range",
        name: "bevel",
        label: "Bevel Width (side fraction)",
        defaultValue: 0.22,
        min: 0.02,
        max: 0.45,
        step: 0.01,
        when: (v) => v.custom === "true",
      },
      {
        type: "range",
        name: "displacement",
        label: "Displacement Strength",
        defaultValue: 0.22,
        min: 0,
        max: 0.4,
        step: 0.01,
        when: (v) => v.custom === "true",
      },
      {
        type: "range",
        name: "blur",
        label: "Pre-Displacement Blur",
        defaultValue: 0,
        min: 0,
        max: 0.2,
        step: 0.01,
        when: (v) => v.custom === "true",
      },
      {
        type: "range",
        name: "dispersion",
        label: "R/B Dispersion Scale",
        defaultValue: 0.15,
        min: 0,
        max: 0.35,
        step: 0.005,
        when: (v) => v.custom === "true",
      },
      {
        type: "range",
        name: "tint",
        label: "Tint Opacity",
        defaultValue: 0,
        min: 0,
        max: 0.6,
        step: 0.02,
        when: (v) => v.custom === "true",
      },
      {
        type: "range",
        name: "rim",
        label: "Rim Highlight",
        defaultValue: 0.85,
        min: 0,
        max: 1.5,
        step: 0.05,
        when: (v) => v.custom === "true",
      },
      {
        type: "range",
        name: "shadow",
        label: "Drop Shadow",
        defaultValue: 0.15,
        min: 0,
        max: 0.8,
        step: 0.05,
        when: (v) => v.custom === "true",
      },
      {
        type: "boolean",
        name: "squircle",
        label: "Squircle Geometry",
        defaultValue: true,
        when: (v) => v.custom === "true",
      },
    ],
    code: (values, imports) => {
      const variant = values.variant || "prism-warp";
      const lines = [`variant="${variant}"`, `backdrop=".glass-stage"`];
      if (values.roundness && values.roundness !== "0.25") {
        lines.push(`roundness={${values.roundness}}`);
      }
      if (values.handle !== "true") lines.push("handle={false}");
      if (values.sizeFraction && values.sizeFraction !== "0.3") {
        lines.push(`sizeFraction={${values.sizeFraction}}`);
      }
      if (values.custom === "true") {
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
      return `${imports}\n\n<FluidGlass\n  ${lines.join("\n  ")}\n/>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Interactive Material Presets",
      demo: "DefaultPreview",
      code: exampleCode,
    },
    {
      id: "matrix",
      title: "Four Material Presets Side-by-Side",
      description:
        "All four optical presets rendered by one component over high-contrast black spectrum, soft organic marine photography, sunlit travertine caustics, and warm/cool frosted foliage.",
      demo: "FluidGlassMatrix",
      code: `import { FluidGlass } from "@/components/fluid/fluid-glass";

<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
  <FluidGlass variant="prism-warp" backdrop=".stage-1" handle={false} />
  <FluidGlass variant="deep-dome" backdrop=".stage-2" handle={false} />
  <FluidGlass variant="clear-crystal" backdrop=".stage-3" handle={false} />
  <FluidGlass variant="frost-veil" backdrop=".stage-4" handle={false} />
</div>`,
    },
  ],
  props: [
    {
      name: "variant",
      type: "\"prism-warp\" | \"deep-dome\" | \"clear-crystal\" | \"frost-veil\"",
      defaultValue: "\"prism-warp\"",
      description: "Optical material preset selecting bevel, displacement, blur, dispersion, and tint defaults.",
    },
    {
      name: "roundness",
      type: "number",
      defaultValue: "0.25",
      description: "Corner roundness as a fraction of the lens side (`0..0.5`, where `0` is square and `0.5` is circular).",
    },
    {
      name: "bevel",
      type: "number",
      defaultValue: "Preset (0.10–0.22)",
      description: "Edge bevel width as a fraction of the lens side.",
    },
    {
      name: "displacement",
      type: "number",
      defaultValue: "Preset (0.05–0.22)",
      description: "Maximum rim displacement pull as a fraction of the lens side.",
    },
    {
      name: "blur",
      type: "number",
      defaultValue: "Preset (0–0.09)",
      description: "Pre-displacement Gaussian blur sigma as a fraction of the lens side.",
    },
    {
      name: "dispersion",
      type: "number",
      defaultValue: "Preset (0–0.15)",
      description: "Symmetric R/B chromatic dispersion scale applied inside displaced bevels.",
    },
    {
      name: "tint",
      type: "number",
      defaultValue: "Preset (0–0.10)",
      description: "Veil tint opacity applied after displacement.",
    },
    {
      name: "tintColor",
      type: "string",
      defaultValue: "\"#ffffff\"",
      description: "CSS color used for the translucent tint veil.",
    },
    {
      name: "rim",
      type: "number",
      defaultValue: "Preset (~0.88)",
      description: "Directional ~1px bright specular rim highlight intensity.",
    },
    {
      name: "shadow",
      type: "number",
      defaultValue: "Preset (0.08–0.28)",
      description: "Outer contact and drop shadow intensity.",
    },
    {
      name: "cornerRadius",
      type: "number",
      defaultValue: "0.25",
      description: "Alias for `roundness` as a fraction of the lens side.",
    },
    {
      name: "squircle",
      type: "boolean",
      defaultValue: "true",
      description: "Uses continuous-curvature squircle geometry instead of circular corners.",
    },
    {
      name: "sizeFraction",
      type: "number",
      defaultValue: "0.3",
      description: "Lens width relative to parent container width when `size` is omitted.",
    },
    {
      name: "draggable",
      type: "boolean",
      defaultValue: "true",
      description: "Allows soft-spring pointer dragging and keyboard arrow movement.",
    },
    {
      name: "handle",
      type: "boolean",
      defaultValue: "true",
      description: "Renders the small translucent grab handle below and right of center.",
    },
    {
      name: "backdrop",
      type: "string",
      description: "CSS selector for the ancestor container captured and refracted live.",
    },
  ],
};
