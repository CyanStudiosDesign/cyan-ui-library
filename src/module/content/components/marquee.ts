import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import Marquee from "@/components/ui/marquee";

export default function MarqueeDemo() {
  return (
    <Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-6">
      <span className="text-xl font-bold uppercase tracking-wider text-fg">Infinite Scrolling Strip</span>
    </Marquee>
  );
}`;

const angledScrollExampleCode = `import Marquee from "@/components/ui/marquee";

export default function SlantedMarqueeDemo() {
  return (
    <div className="py-12 bg-canvas overflow-hidden w-full">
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
    </div>
  );
}`;

export const marqueeDoc: ComponentDoc = {
  slug: "marquee",
  title: "Marquee",
  description:
    "An infinite looping scrolling ribbon component used to draw animated announcement text banners, brand logo walls, or product tickers across the page window smoothly.",

  installation: {
    command: "cyan add marquee",
    manual: [
      "Copy the marquee component file directly into your local components/ui directory.",
      "Ensure you have mapped your background and surface text design variables cleanly within your global style sheet setup.",
    ],
  },

  usage: {
    importCode: `import Marquee from "@/components/ui/marquee";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "marquee-arrangements",
      title: "Motion Layout Configurations",
      description: "Bundled layouts displaying flat horizontal scrolling ribbons alongside angled scroll-reactive display choices.",
      previewKey: "marquee-variants",
      code: `import Marquee from "@/components/ui/marquee";

export default function MarqueeVariantsGroup() {
  return (
    <div className="flex flex-col gap-10 w-full overflow-hidden">
      {/* Category 1: Flat Horizontal Loop Moving Left */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Standard Flat Ribbon</span>
        <Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-4">
          <span className="text-lg font-bold uppercase tracking-wider text-fg mx-4">Continuous Scrolling Stream</span>
          <span className="text-lg text-primary">✦</span>
        </Marquee>
      </div>

      {/* Category 2: Slanted Ribbon that Reverses Direction on Page Scroll */}
      <div className="flex flex-col gap-2 py-6">
        <span className="text-xs font-semibold text-fg-muted">Slanted Scroll-Reactive Ribbon</span>
        <Marquee
          reverseOnScroll
          angle={-3}
          speed={2.5}
          pauseOnHover
          gap={60}
          className="bg-primary text-white py-4 font-semibold shadow-md"
        >
          <span className="text-xl uppercase tracking-widest">Interactive Motion Track</span>
          <span className="text-xl">⚡</span>
        </Marquee>
      </div>
    </div>
  );
}`,
    },
    {
      id: "marquee-directions",
      title: "Flow Alignment Directions",
      description: "Examples covering opposite streaming alignment directions in one clustered block.",
      previewKey: "marquee-directions",
      code: `import Marquee from "@/components/ui/marquee";

export default function MarqueeDirectionsGroup() {
  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Category 1: Leftward Streaming Path */}
      <Marquee direction="left" speed={1.2} gap={40} className="bg-surface py-2 border-b border-border">
        <span className="text-sm font-medium text-fg-muted">Streaming Towards Left Side</span>
      </Marquee>

      {/* Category 2: Rightward Streaming Path */}
      <Marquee direction="right" speed={1.2} gap={40} className="bg-surface py-2 border-b border-border">
        <span className="text-sm font-medium text-fg-muted">Streaming Towards Right Side</span>
      </Marquee>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "direction",
      type: '"left" | "right"',
      defaultValue: '"left"',
      description:
        "Controls whether the ribbon elements stream towards the left side or float towards the right side of the screen viewport.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description:
        "The pixel displacement stride added per frame. Higher numbers make the banner loop zip by faster.",
    },
    {
      name: "angle",
      type: "number",
      defaultValue: "0",
      description:
        "Rotates the entire banner bar container in degrees (such as -4 or 4) to produce slanting stylistic layouts.",
    },
    {
      name: "gap",
      type: "number",
      defaultValue: "0",
      description:
        "The internal layout gutter spacing (in pixels) injected between repeated content groups inside the track.",
    },
    {
      name: "reverseOnScroll",
      type: "boolean",
      defaultValue: "false",
      description:
        "When active, listens to the user's mouse scroll direction. Scrolling up flips the streaming trajectory path automatically.",
    },
    {
      name: "pauseOnHover",
      type: "boolean",
      defaultValue: "false",
      description:
        "Freezes the loop animation movement temporarily whenever a user hovers their mouse pointer over the ribbon path.",
    },
    {
      name: "respectReducedMotion",
      type: "boolean",
      defaultValue: "true",
      description:
        "When checked, halts loop transitions entirely for users who have enabled reduced motion options inside their operating system settings.",
    },
  ],
};