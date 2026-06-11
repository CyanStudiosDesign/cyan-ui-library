import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-6">
  <span className="text-xl font-bold uppercase tracking-wider text-fg">Infinite Scrolling Strip</span>
</Marquee>`;

const angledScrollExampleCode = `<div className="py-12 bg-canvas overflow-hidden w-full">
  <Marquee
    reverseOnScroll
    angle={-4}
    speed={2}
    pauseOnHover
    gap={64}
    className="bg-primary text-primary-fg py-6 font-semibold shadow-md"
  >
    <span className="text-2xl uppercase tracking-widest">Available For Work</span>
    <span className="text-2xl">✦</span>
    <span className="text-2xl uppercase tracking-widest">Open to Projects</span>
    <span className="text-2xl">✦</span>
  </Marquee>
</div>`;

export const marqueeDoc: ComponentDoc = {
  slug: "marquee",
  title: "Marquee",
  description:
    "A smooth, hardware-accelerated infinite scrolling marquee engine powered by direct DOM transformations and custom trigonometric bounding height calculations.",

  installation: {
    command: "cyan add marquee",
    manual: [
      "Copy the marquee component file into your components/ui directory.",
      "Ensure you have mapped your background and surface text design variables cleanly within your global style sheet setup.",
    ],
  },

  usage: {
    importCode: `import Marquee from "@/components/ui/marquee";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "infinite-strip",
      title: "Standard Infinite Scroll",
      description: "A foundational text strip that automatically calculates needed cloning steps to generate continuous loops across standard viewport widths.",
      previewKey: "marquee-basic",
      code: defaultExampleCode,
    },
    {
      id: "angled-reactive",
      title: "Slanted Scroll-Reactive Frame",
      description: "Demonstrates advanced layout properties. Introduces a -4 degree slant math grid while intercepting global window scroll delta metrics to flip direction paths on-the-fly.",
      previewKey: "marquee-angled",
      code: angledScrollExampleCode,
    },
  ],

  props: [
    {
      name: "direction",
      type: '"left" | "right"',
      defaultValue: '"left"',
      description: "Sets the baseline travel alignment path axis for the content tracking loop.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description: "Sets the target visual displacement metric (expressed in pixels) applied per animation frame cycle refresh.",
    },
    {
      name: "angle",
      type: "number",
      defaultValue: "0",
      description: "Rotates the entire ribbon element canvas frame and scales bounds dynamically to safely hide layout corner gaps.",
    },
    {
      name: "gap",
      type: "number",
      defaultValue: "0",
      description: "Specifies the padding buffer gutter spacing scale separated between matching duplicate tracking data layers.",
    },
    {
      name: "reverseOnScroll",
      type: "boolean",
      defaultValue: "false",
      description: "When true, initializes global page scroll delta listeners to flip the running animation travel vector match.",
    },
    {
      name: "pauseOnHover",
      type: "boolean",
      defaultValue: "false",
      description: "Toggles a mutable pointer listener state that freezes layout transformation streams during user pointer entry blocks.",
    },
    {
      name: "respectReducedMotion",
      type: "boolean",
      defaultValue: "true",
      description: "When true, intercepts device media-query configurations and locks layout matrices to prevent kinetic movement stresses.",
    },
  ],
};