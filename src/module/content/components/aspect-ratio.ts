import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9}>
      <img 
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" 
        alt="Landscape" 
        className="h-full w-full object-cover" 
      />
    </AspectRatio>
  );
}`;

export const aspectRatioDoc: ComponentDoc = {
  slug: "aspect-ratio",
  title: "Aspect Ratio",
  description:
    "A smart framing tool that locks images, videos, maps, or frames into a fixed proportional size so they scale smoothly without getting stretched or squeezed.",

  installation: {
    command: "cyan add aspect-ratio",
    manual: [
      "Copy the aspect-ratio component file into your local components/ui directory.",
      "Ensure you have the cn layout utility configured in your project setup.",
    ],
  },

  usage: {
    importCode: `import { AspectRatio } from "@/components/ui/aspect-ratio";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "widescreen",
      title: "Widescreen (16:9)",
      description:
        "The standard modern layout ratio for video streams, hero headers, and digital screen projections.",
      previewKey: "aspect-ratio-default",
      code: `import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function WidescreenDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={16 / 9}>
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" 
          alt="Landscape" 
          className="h-full w-full object-cover" 
        />
      </AspectRatio>
    </div>
  );
}`,
    },
//     {
//       id: "standard",
//       title: "Standard (4:3)",
//       description:
//         "Classic photography and traditional presentation presentation track framing formats.",
//       previewKey: "aspect-ratio-standard",
//       code: `import { AspectRatio } from "@/components/ui/aspect-ratio";

// export default function StandardDemo() {
//   return (
//     <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card mx-auto">
//       <AspectRatio ratio={4 / 3}>
//         <img 
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKIVw6RGCv5Tq5yRoVVDjqk8jGLC53hcC7g&s" 
//           alt="Nature shot" 
//           className="h-full w-full object-cover" 
//         />
//       </AspectRatio>
//     </div>
//   );
// }`,
//     },
    {
      id: "square",
      title: "Square (1:1)",
      description:
        "Perfect proportional balancing rules built specifically for avatar frames or product grid tracks.",
      previewKey: "aspect-ratio-square",
      code: `import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function SquareDemo() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={1}>
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60" 
          alt="Avatar portrait" 
          className="h-full w-full object-cover" 
        />
      </AspectRatio>
    </div>
  );
}`,
    },
    {
      id: "video-embed",
      title: "Video Embed (16:9)",
      description: "An interactive video player layout showing safe framing of absolute-positioned iframes.",
      previewKey: "aspect-ratio-video",
      code: `import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function VideoEmbedDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={16 / 9}>
        <iframe
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="Video Player"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </AspectRatio>
    </div>
  );
}`,
    },
    {
      id: "cinema",
      title: "Cinema (21:9)",
      description:
        "Ultrawide cinematic horizontal scope framing perfect for wide landscape presentations or panoramic views.",
      previewKey: "aspect-ratio-cinema",
      code: `import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function CinemaDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={21 / 9}>
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" 
          alt="Ultrawide presentation layout" 
          className="h-full w-full object-cover" 
        />
      </AspectRatio>
    </div>
  );
}`,
    },
    
  ],

  props: [
    {
      name: "ratio",
      type: "number",
      defaultValue: "16 / 9",
      description:
        "The layout math rule written as width divided by height (like 16/9 for widescreen, 4/3 for photo look, or 1 for squares).",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description:
        "The element or image asset loaded inside the absolute container framing block.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style rules passed onto the outer element frame to swap out rounded corners, tweak background colors, or toggle borders.",
    },
  ],
};
