import type { ComponentMeta } from "@/registry/types";

export const aspectRatioMeta: ComponentMeta = {
  "slug": "aspect-ratio",
  "title": "Aspect Ratio",
  "category": "layout",
  "description": "A smart framing tool that locks images, videos, maps, or frames into a fixed proportional size so they scale smoothly without getting stretched or squeezed.",
  "installation": {
    "command": "cyan add aspect-ratio",
    "manual": [
      "Copy the aspect-ratio component file into your local components/ui directory.",
      "Ensure you have the cn layout utility configured in your project setup."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { AspectRatio } from \"@/components/ui/aspect-ratio\";",
    "exampleCode": "export default function AspectRatioDemo() {\n  return (\n    <AspectRatio ratio={16 / 9}>\n      <img \n        src=\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60\" \n        alt=\"Landscape\" \n        className=\"h-full w-full object-cover\" \n      />\n    </AspectRatio>\n  );\n}"
  },
  "examples": [
    {
      "id": "widescreen",
      "title": "Widescreen (16:9)",
      "description": "The standard modern layout ratio for video streams, hero headers, and digital screen projections.",
      "demo": "AspectRatioLandscapePreview",
      "code": "import { AspectRatio } from \"@/components/ui/aspect-ratio\";\n\nexport default function WidescreenDemo() {\n  return (\n    <div className=\"w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto\">\n      <AspectRatio ratio={16 / 9}>\n        <img \n          src=\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60\" \n          alt=\"Landscape\" \n          className=\"h-full w-full object-cover\" \n        />\n      </AspectRatio>\n    </div>\n  );\n}"
    },
    {
      "id": "square",
      "title": "Square (1:1)",
      "description": "Perfect proportional balancing rules built specifically for avatar frames or product grid tracks.",
      "demo": "AspectRatioSquarePreview",
      "code": "import { AspectRatio } from \"@/components/ui/aspect-ratio\";\n\nexport default function SquareDemo() {\n  return (\n    <div className=\"w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card mx-auto\">\n      <AspectRatio ratio={1}>\n        <img \n          src=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60\" \n          alt=\"Avatar portrait\" \n          className=\"h-full w-full object-cover\" \n        />\n      </AspectRatio>\n    </div>\n  );\n}"
    },
    {
      "id": "video-embed",
      "title": "Video Embed (16:9)",
      "description": "An interactive video player layout showing safe framing of absolute-positioned iframes.",
      "demo": "AspectRatioVideoPreview",
      "code": "import { AspectRatio } from \"@/components/ui/aspect-ratio\";\n\nexport default function VideoEmbedDemo() {\n  return (\n    <div className=\"w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto\">\n      <AspectRatio ratio={16 / 9}>\n        <iframe\n          src=\"https://www.youtube.com/embed/dQw4w9WgXcQ\"\n          title=\"Video Player\"\n          className=\"h-full w-full border-0\"\n          allowFullScreen\n        />\n      </AspectRatio>\n    </div>\n  );\n}"
    },
    {
      "id": "cinema",
      "title": "Cinema (21:9)",
      "description": "Ultrawide cinematic horizontal scope framing perfect for wide landscape presentations or panoramic views.",
      "demo": "AspectRatioCinemaPreview",
      "code": "import { AspectRatio } from \"@/components/ui/aspect-ratio\";\n\nexport default function CinemaDemo() {\n  return (\n    <div className=\"w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto\">\n      <AspectRatio ratio={21 / 9}>\n        <img \n          src=\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60\" \n          alt=\"Ultrawide presentation layout\" \n          className=\"h-full w-full object-cover\" \n        />\n      </AspectRatio>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "ratio",
      "type": "number",
      "defaultValue": "16 / 9",
      "description": "The layout math rule written as width divided by height (like 16/9 for widescreen, 4/3 for photo look, or 1 for squares)."
    },
    {
      "name": "children",
      "type": "React.ReactNode",
      "description": "The element or image asset loaded inside the absolute container framing block."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style rules passed onto the outer element frame to swap out rounded corners, tweak background colors, or toggle borders."
    }
  ]
};
