import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Carousel 
  slides={[
    <div className="h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl">Slide 1</div>,
    <div className="h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl">Slide 2</div>,
    <div className="h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl">Slide 3</div>
  ]}
  navStyle="outside"
  indicator="dots"
/>`;

const multiItemGridExampleCode = `<Carousel 
  slides={[
    <div className="p-6 bg-surface border border-border rounded-xl text-center shadow-sm">Product A</div>,
    <div className="p-6 bg-surface border border-border rounded-xl text-center shadow-sm">Product B</div>,
    <div className="p-6 bg-surface border border-border rounded-xl text-center shadow-sm">Product C</div>,
    <div className="p-6 bg-surface border border-border rounded-xl text-center shadow-sm">Product D</div>,
    <div className="p-6 bg-surface border border-border rounded-xl text-center shadow-sm">Product E</div>,
    <div className="p-6 bg-surface border border-border rounded-xl text-center shadow-sm">Product F</div>
  ]}
  perView={3}
  scrollBy={3}
  gap={16}
  navStyle="outside"
  indicator="numbers"
/>`;

const insideNavigationExampleCode = `<Carousel 
  slides={[
    <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" alt="Gallery 1" className="h-72 w-full object-cover rounded-lg" />,
    <img src="https://images.unsplash.com/photo-1472214222541-d510753a4707?w=800&auto=format&fit=crop&q=60" alt="Gallery 2" className="h-72 w-full object-cover rounded-lg" />,
    <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60" alt="Gallery 3" className="h-72 w-full object-cover rounded-lg" />
  ]}
  navStyle="inside"
  indicator="none"
/>`;

const autoplayProgressExampleCode = `<Carousel 
  slides={[
    <div className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner One</div>,
    <div className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner Two</div>,
    <div className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner Three</div>
  ]}
  autoplay
  interval={3000}
  speedFactor={0.06}
  navStyle="none"
  indicator="progress"
/>`;

export const carouselDoc: ComponentDoc = {
  slug: "carousel",
  title: "Carousel",
  description:
    "A smooth, hardware-accelerated slider engine powered by custom Linear Interpolation (LERP) physics, built to handle fluid multi-item touch and mouse dragging gestures natively.",

  installation: {
    command: "cyan add carousel",
    manual: [
      "Copy the carousel component file into your components/ui directory.",
      "Ensure lucide-react is installed for rendering control arrows.",
    ],
  },

  usage: {
    importCode: `import { Carousel } from "@/components/ui/carousel";`,
    exampleCode: defaultExampleCode,
  },

  

  examples: [
    {
      id: "default-slider",
      title: "Default Configuration",
      description: "A standard viewport layout showing one full-width slide block at a time paired with outside navigation links and structural tracking dots.",
      previewKey: "carousel-default",
      code: defaultExampleCode,
    },
    {
      id: "multi-item-grid",
      title: "Product Grid (Multi-Item)",
      description: "Displays several column nodes at once using multi-view math calculations. Navigates in chunks using identical perView and scrollBy metrics.",
      previewKey: "carousel-grid",
      code: multiItemGridExampleCode,
    },
    {
      id: "inside-gallery",
      title: "Gallery Frame (Inside Navigation)",
      description: "Positions clickable interaction buttons inside the relative bounding viewport overlay layer, an optimized layout framework for image galleries.",
      previewKey: "carousel-gallery",
      code: insideNavigationExampleCode,
    },
    {
      id: "autoplay-progress",
      title: "Autoplay Banner & Progress",
      description: "Enables programmatic slide shifting loops backed by mouse hover tracking listeners and a continuous linear visual timing strip at the baseline.",
      previewKey: "carousel-autoplay",
      code: autoplayProgressExampleCode,
    },
  ],

  props: [
    {
      name: "slides",
      type: "React.ReactNode[]",
      defaultValue: "[]",
      description: "An array of custom template nodes or child components populated onto the internal sliding presentation layout.",
    },
    {
      name: "perView",
      type: "number",
      defaultValue: "1",
      description: "Controls the absolute density footprint slice allocated to calculate active card element flex-basis metrics.",
    },
    {
      name: "scrollBy",
      type: "number",
      defaultValue: "1",
      description: "Specifies the numerical index jump distance offset applied to the viewport when tracking shifts are executed.",
    },
    {
      name: "gap",
      type: "number",
      defaultValue: "16",
      description: "Sets the row gutter separation spacing metric (in pixels) assigned to grid tracking layers and absolute slide frames.",
    },
    {
      name: "navStyle",
      type: '"outside" | "inside" | "none"',
      defaultValue: '"outside"',
      description: "Determines whether standard navigation chevron hooks map past slider bounds, float over active media content layers, or remain hidden.",
    },
    {
      name: "indicator",
      type: '"dots" | "numbers" | "progress" | "none"',
      defaultValue: '"none"',
      description: "Switches the contextual footer feedback display format between active pagination bullets, fractional text numbers, or dynamic timing meters.",
    },
    {
      name: "autoplay",
      type: "boolean",
      defaultValue: "false",
      description: "When true, kicks off cyclic interval step increments that are temporarily halted when mouse pointer hover overrides register.",
    },
    {
      name: "interval",
      type: "number",
      defaultValue: "2500",
      description: "The execution countdown tracking timer metric expressed in milliseconds used to advance active frame indexes during autoplay mode.",
    },
    {
      name: "speedFactor",
      type: "number",
      defaultValue: "0.08",
      description: "Alters the strict numerical LERP loop coefficient matrix. Lower parameters make the sliding momentum feel heavy and smooth; higher metrics generate snap responses.",
    },
  ],
};