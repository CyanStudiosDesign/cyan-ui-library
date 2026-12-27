import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { DepthCarousel } from "@/components/ui/depth-carousel";

const slides = [
  { id: "1", badge: "01", title: "Fluid Motion", subtitle: "Spring physics and velocity-aware surfaces." },
  { id: "2", badge: "02", title: "Soft Sound", subtitle: "Web Audio micro-interactions with volume tokens." },
  { id: "3", badge: "03", title: "Glass Optics", subtitle: "Refraction and pointer-tracked highlights." },
];

export default function DepthCarouselDemo() {
  return <DepthCarousel items={slides} />;
}`;

export const depthCarouselMeta: ComponentMeta = {
  slug: "depth-carousel",
  title: "Depth Carousel",
  category: "layout",
  gridSpan: "2x2",
  description:
    "3D perspective depth carousel that stacks slides along the Z-axis with smooth tilt, drag gestures, and keyboard navigation.",
  installation: {
    command: "cyan ui depth-carousel",
  },
  dependencies: {
    packages: ["clsx", "lucide-react", "tailwind-merge"],
  },
  usage: {
    importCode: `import { DepthCarousel } from "@/components/ui/depth-carousel";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "boolean", name: "autoPlay", label: "Auto Play", defaultValue: false },
      { type: "boolean", name: "loop", label: "Loop", defaultValue: true },
      { type: "boolean", name: "showControls", label: "Show Arrows", defaultValue: true },
      { type: "boolean", name: "showIndicators", label: "Show Dots", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.autoPlay === "true" ? "autoPlay" : "",
        values.loop === "false" ? "loop={false}" : "",
        values.showControls === "false" ? "showControls={false}" : "",
        values.showIndicators === "false" ? "showIndicators={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<DepthCarousel items={slides}${props ? ` ${props}` : ""} />`;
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
    { name: "items", type: "DepthCarouselItem[]", description: "Array of slide objects with id, title, optional badge, subtitle, and content." },
    { name: "initialIndex", type: "number", defaultValue: "0", description: "Initial active slide index." },
    { name: "autoPlay", type: "boolean", defaultValue: "false", description: "Automatically advances slides on an interval." },
    { name: "interval", type: "number", defaultValue: "3500", description: "Auto-play interval in milliseconds." },
    { name: "loop", type: "boolean", defaultValue: "true", description: "Wraps around seamlessly from last slide to first." },
    { name: "showControls", type: "boolean", defaultValue: "true", description: "Displays previous and next navigation buttons." },
    { name: "showIndicators", type: "boolean", defaultValue: "true", description: "Displays pagination indicator dots." },
  ],
};
