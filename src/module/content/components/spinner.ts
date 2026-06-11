import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex items-center justify-center p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xs mx-auto">
  <Spinner size="lg" label="Syncing database cores..." />
</div>`;

const customIconExampleCode = `const CustomIconSpinnerExample = () => {
  // Utilizing a custom Lucide icon context replacement frame
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xs mx-auto">
      <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">Custom Engine Core</span>
      <Spinner 
        size={40} 
        speed="fast" 
        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>} 
      />
    </div>
  );
};`;

export const spinnerDoc: ComponentDoc = {
  slug: "spinner",
  title: "Spinner",
  description:
    "An intricate, hardware-accelerated SVG indicator system supporting independent stroke calculation steps, velocity scaling layers, and custom replacement nodes.",

  installation: {
    command: "cyan add spinner",
    manual: [
      "Copy the spinner component primitive file into your components/ui directory.",
      "Ensure your Tailwind layer presets support custom dynamic arbitrary transitions seamlessly.",
    ],
  },

  usage: {
    importCode: `import Spinner from "@/components/ui/spinner";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "labeled-loader",
      title: "Text Labeled Loader",
      description: "The standard loading state mapping a high-contrast segmented SVG loop alongside an accessible, semantic status label string.",
      previewKey: "spinner-basic",
      code: defaultExampleCode,
    },
    {
      id: "custom-icon",
      title: "Custom Icon Rotation",
      description: "Demonstrates node replacement architecture. Injecting a custom vector path completely overrides the default line ticks while perfectly inheriting size dimensions and rotational speed scales.",
      previewKey: "spinner-custom-icon",
      code: customIconExampleCode,
    },
  ],

  props: [
    {
      name: "size",
      type: 'number | "sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description: "Dictates the absolute width and height footprint dimensions of the loader. Accepts layout system keys or explicit arbitrary pixel numbers.",
    },
    {
      name: "thickness",
      type: 'number | "sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description: "Governs the stroke width profile of the rendered vector segments, empowering developers to create thin large rings or dense small dots.",
    },
    {
      name: "speed",
      type: '"normal" | "medium" | "fast"',
      defaultValue: '"normal"',
      description: "Alters the CSS animation duration cycles to step up or slow down rotational visual metrics.",
    },
    {
      name: "label",
      type: "string",
      description: "Supporting structural text readouts printed right beside the loading loop indicator, providing clear intent context.",
    },
    {
      name: "icon",
      type: "React.ReactNode",
      description: "An optional custom react node node component passed to override default path layers while absorbing rotational transformations cleanly.",
    },
    {
      name: "color",
      type: "string",
      defaultValue: '"currentColor"',
      description: "Determines vector stroke tint marks. Accepts hex configurations, literal names, or local design system custom theme properties.",
    },
  ],
};