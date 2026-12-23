import type { ComponentMeta } from "@/registry/types";

export const carouselMeta: ComponentMeta = {
  "slug": "carousel",
  "title": "Carousel",
  "category": "layout",
  "description": "A flexible slide presentation system that handles swipe and click translations, supporting variable items per view, custom indicators, and smooth autoplay cycling frames.",
  "installation": {
    "command": "cyan add carousel",
    "manual": [
      "Copy the carousel component files directly into your local components/ui directory.",
      "Ensure you have your layout utility configuration initialized for absolute tracker slide flows."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Carousel } from \"@/components/ui/carousel\";",
    "exampleCode": "export default function CarouselDemo() {\n  const slides = [\n    <div key=\"1\" className=\"h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl\">Slide 1</div>,\n    <div key=\"2\" className=\"h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl\">Slide 2</div>,\n    <div key=\"3\" className=\"h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl\">Slide 3</div>\n  ];\n\n  return (\n    <Carousel \n      slides={slides}\n      navStyle=\"outside\"\n      indicator=\"dots\"\n    />\n  );\n}"
  },
  "examples": [
    {
      "id": "carousel-default",
      "title": "Default Outside Controls Layout",
      "description": "Standard slide rendering configuration featuring external navigation arrow sets paired with bottom status dots.",
      "demo": "CarouselDefaultPreview",
      "code": "import { Carousel } from \"@/components/ui/carousel\";\n\nexport default function CarouselDefaultDemo() {\n  const basicSlides = [\n    <div key=\"1\" className=\"h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl\">Slide 1</div>,\n    <div key=\"2\" className=\"h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl\">Slide 2</div>,\n    <div key=\"3\" className=\"h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl\">Slide 3</div>\n  ];\n\n  return (\n    <div className=\"w-full max-w-xl px-12 mx-auto\">\n      <Carousel \n        slides={basicSlides}\n        navStyle=\"outside\"\n        indicator=\"dots\"\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "carousel-multi-item",
      "title": "Multi-Item Grid Track",
      "description": "Displays multiple slide cards inside the viewport tracks concurrently, advancing in custom batches.",
      "demo": "CarouselMultiItemPreview",
      "code": "import { Carousel } from \"@/components/ui/carousel\";\n\nexport default function CarouselMultiItemDemo() {\n  const productSlides = [\n    <div key=\"A\" className=\"p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium\">Product A</div>,\n    <div key=\"B\" className=\"p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium\">Product B</div>,\n    <div key=\"C\" className=\"p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium\">Product C</div>,\n    <div key=\"D\" className=\"p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium\">Product D</div>,\n    <div key=\"E\" className=\"p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium\">Product E</div>,\n    <div key=\"F\" className=\"p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium\">Product F</div>\n  ];\n\n  return (\n    <div className=\"w-full max-w-4xl px-12 mx-auto\">\n      <Carousel \n        slides={productSlides}\n        perView={3}\n        scrollBy={3}\n        gap={16}\n        navStyle=\"outside\"\n        indicator=\"numbers\"\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "carousel-gallery",
      "title": "Inline Media Gallery",
      "description": "Overlays clean visual pointer overlays directly inside asset bounds while hiding bottom indicator tags.",
      "demo": "CarouselGalleryPreview",
      "code": "import { Carousel } from \"@/components/ui/carousel\";\n\nexport default function CarouselGalleryDemo() {\n  const imageSlides = [\n    <img key=\"img1\" src=\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60\" alt=\"Gallery 1\" className=\"h-72 w-full object-cover rounded-lg\" />,\n    <img key=\"img2\" src=\"https://images.unsplash.com/photo-1472214222541-d510753a4707?w=800&auto=format&fit=crop&q=60\" alt=\"Gallery 2\" className=\"h-72 w-full object-cover rounded-lg\" />,\n    <img key=\"img3\" src=\"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60\" alt=\"Gallery 3\" className=\"h-72 w-full object-cover rounded-lg\" />\n  ];\n\n  return (\n    <div className=\"w-full max-w-2xl mx-auto\">\n      <Carousel \n        slides={imageSlides}\n        navStyle=\"inside\"\n        indicator=\"none\"\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "carousel-autoplay",
      "title": "Autoplay Announcement Banner",
      "description": "Auto-cycling presentation block tracking without navigation elements, featuring a linear progress timeline bar.",
      "demo": "CarouselAutoplayPreview",
      "code": "import { Carousel } from \"@/components/ui/carousel\";\n\nexport default function CarouselAutoplayDemo() {\n  const bannerSlides = [\n    <div key=\"b1\" className=\"h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl\">Announcements Banner One</div>,\n    <div key=\"b2\" className=\"h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl\">Announcements Banner Two</div>,\n    <div key=\"b3\" className=\"h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl\">Announcements Banner Three</div>\n  ];\n\n  return (\n    <div className=\"w-full max-w-3xl mx-auto\">\n      <Carousel \n        slides={bannerSlides}\n        autoplay\n        interval={3000}\n        speedFactor={0.06}\n        navStyle=\"none\"\n        indicator=\"progress\"\n      />\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "slides",
      "type": "React.ReactNode[]",
      "description": "An array of elements or image nodes mapped directly onto individual container sliding tracks."
    },
    {
      "name": "perView",
      "type": "number",
      "defaultValue": "1",
      "description": "Configures how many slides display concurrently inside the primary window framework layout."
    },
    {
      "name": "scrollBy",
      "type": "number",
      "defaultValue": "1",
      "description": "Controls the steps advanced upon trigger clicks (e.g., jump 3 elements forward at a time)."
    },
    {
      "name": "gap",
      "type": "number",
      "defaultValue": "0",
      "description": "Sets the pixel gutter clearance space separating structural layout slide nodes."
    },
    {
      "name": "navStyle",
      "type": "\"none\" | \"inside\" | \"outside\"",
      "defaultValue": "\"outside\"",
      "description": "Changes where control arrows are placed. Use inside to float overlays, outside to pad borders, or none to deactivate."
    },
    {
      "name": "indicator",
      "type": "\"none\" | \"dots\" | \"numbers\" | \"progress\"",
      "defaultValue": "\"dots\"",
      "description": "Sets the style of the index tracking nodes at the base of the carousel box frame."
    },
    {
      "name": "autoplay",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When turned on, cyclically shifts active slider views forward automatically without user intervention."
    },
    {
      "name": "interval",
      "type": "number",
      "defaultValue": "3000",
      "description": "The timeline millisecond buffer delay used between automated slide transition cycles."
    }
  ]
};
