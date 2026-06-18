import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function CarouselDemo() {
  const slides = [
    <div key="1" className="h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl">Slide 1</div>,
    <div key="2" className="h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl">Slide 2</div>,
    <div key="3" className="h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl">Slide 3</div>
  ];

  return (
    <Carousel 
      slides={slides}
      navStyle="outside"
      indicator="dots"
    />
  );
}`;

export const carouselDoc: ComponentDoc = {
  slug: "carousel",
  title: "Carousel",
  description:
    "A flexible slide presentation system that handles swipe and click translations, supporting variable items per view, custom indicators, and smooth autoplay cycling frames.",

  installation: {
    command: "cyan add carousel",
    manual: [
      "Copy the carousel component files directly into your local components/ui directory.",
      "Ensure you have your layout utility configuration initialized for absolute tracker slide flows.",
    ],
  },

  usage: {
    importCode: `import { Carousel } from "@/components/ui/carousel";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "carousel-default",
      title: "Default Outside Controls Layout",
      description: "Standard slide rendering configuration featuring external navigation arrow sets paired with bottom status dots.",
      previewKey: "carousel-default",
      code: `import { Carousel } from "@/components/ui/carousel";

export default function CarouselDefaultDemo() {
  const basicSlides = [
    <div key="1" className="h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl">Slide 1</div>,
    <div key="2" className="h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl">Slide 2</div>,
    <div key="3" className="h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl">Slide 3</div>
  ];

  return (
    <div className="w-full max-w-xl px-12 mx-auto">
      <Carousel 
        slides={basicSlides}
        navStyle="outside"
        indicator="dots"
      />
    </div>
  );
}`,
    },
    {
      id: "carousel-multi-item",
      title: "Multi-Item Grid Track",
      description: "Displays multiple slide cards inside the viewport tracks concurrently, advancing in custom batches.",
      previewKey: "carousel-multi-item",
      code: `import { Carousel } from "@/components/ui/carousel";

export default function CarouselMultiItemDemo() {
  const productSlides = [
    <div key="A" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product A</div>,
    <div key="B" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product B</div>,
    <div key="C" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product C</div>,
    <div key="D" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product D</div>,
    <div key="E" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product E</div>,
    <div key="F" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product F</div>
  ];

  return (
    <div className="w-full max-w-4xl px-12 mx-auto">
      <Carousel 
        slides={productSlides}
        perView={3}
        scrollBy={3}
        gap={16}
        navStyle="outside"
        indicator="numbers"
      />
    </div>
  );
}`,
    },
    {
      id: "carousel-gallery",
      title: "Inline Media Gallery",
      description: "Overlays clean visual pointer overlays directly inside asset bounds while hiding bottom indicator tags.",
      previewKey: "carousel-gallery",
      code: `import { Carousel } from "@/components/ui/carousel";

export default function CarouselGalleryDemo() {
  const imageSlides = [
    <img key="img1" src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" alt="Gallery 1" className="h-72 w-full object-cover rounded-lg" />,
    <img key="img2" src="https://images.unsplash.com/photo-1472214222541-d510753a4707?w=800&auto=format&fit=crop&q=60" alt="Gallery 2" className="h-72 w-full object-cover rounded-lg" />,
    <img key="img3" src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60" alt="Gallery 3" className="h-72 w-full object-cover rounded-lg" />
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Carousel 
        slides={imageSlides}
        navStyle="inside"
        indicator="none"
      />
    </div>
  );
}`,
    },
    {
      id: "carousel-autoplay",
      title: "Autoplay Announcement Banner",
      description: "Auto-cycling presentation block tracking without navigation elements, featuring a linear progress timeline bar.",
      previewKey: "carousel-autoplay",
      code: `import { Carousel } from "@/components/ui/carousel";

export default function CarouselAutoplayDemo() {
  const bannerSlides = [
    <div key="b1" className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner One</div>,
    <div key="b2" className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner Two</div>,
    <div key="b3" className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner Three</div>
  ];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <Carousel 
        slides={bannerSlides}
        autoplay
        interval={3000}
        speedFactor={0.06}
        navStyle="none"
        indicator="progress"
      />
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "slides",
      type: "React.ReactNode[]",
      description:
        "An array of elements or image nodes mapped directly onto individual container sliding tracks.",
    },
    {
      name: "perView",
      type: "number",
      defaultValue: "1",
      description:
        "Configures how many slides display concurrently inside the primary window framework layout.",
    },
    {
      name: "scrollBy",
      type: "number",
      defaultValue: "1",
      description:
        "Controls the steps advanced upon trigger clicks (e.g., jump 3 elements forward at a time).",
    },
    {
      name: "gap",
      type: "number",
      defaultValue: "0",
      description:
        "Sets the pixel gutter clearance space separating structural layout slide nodes.",
    },
    {
      name: "navStyle",
      type: '"none" | "inside" | "outside"',
      defaultValue: '"outside"',
      description:
        "Changes where control arrows are placed. Use inside to float overlays, outside to pad borders, or none to deactivate.",
    },
    {
      name: "indicator",
      type: '"none" | "dots" | "numbers" | "progress"',
      defaultValue: '"dots"',
      description:
        "Sets the style of the index tracking nodes at the base of the carousel box frame.",
    },
    {
      name: "autoplay",
      type: "boolean",
      defaultValue: "false",
      description:
        "When turned on, cyclically shifts active slider views forward automatically without user intervention.",
    },
    {
      name: "interval",
      type: "number",
      defaultValue: "3000",
      description:
        "The timeline millisecond buffer delay used between automated slide transition cycles.",
    },
  ],
};