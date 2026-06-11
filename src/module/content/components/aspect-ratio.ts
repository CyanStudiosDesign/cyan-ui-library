import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<AspectRatio ratio={16 / 9}>
  <img 
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" 
    alt="Landscape" 
    className="h-full w-full object-cover" 
  />
</AspectRatio>`;

const squareExampleCode = `<AspectRatio ratio={1}>
  <img 
    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60" 
    alt="Avatar" 
    className="h-full w-full object-cover" 
  />
</AspectRatio>`;

const photoExampleCode = `<AspectRatio ratio={4 / 3}>
  <img 
    src="https://images.unsplash.com/photo-1472214222541-d510753a4707?w=800&auto=format&fit=crop&q=60" 
    alt="Photo" 
    className="h-full w-full object-cover" 
  />
</AspectRatio>`;

const videoExampleCode = `<AspectRatio ratio={16 / 9}>
  <iframe
    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
    className="h-full w-full"
    allowFullScreen
  />
</AspectRatio>`;

export const aspectRatioDoc: ComponentDoc = {
  slug: "aspect-ratio",
  title: "Aspect Ratio",
  description:
    "A lightweight wrapper component that constrains its children to a fixed aspect ratio.",

  installation: {
    command: "cyan add aspect-ratio",
    manual: [
      "Copy the aspect-ratio component file into your components/ui directory.",
      "Ensure you have the cn utility configured in your project.",
    ],
  },

  usage: {
    importCode: `import { AspectRatio } from "@/components/ui/aspect-ratio";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "default",
      title: "Default (16:9)",
      description: "The standard widescreen aspect ratio, ideal for video and banner images.",
      previewKey: "aspect-ratio-default",
      code: defaultExampleCode,
    },
    {
      id: "square",
      title: "Square (1:1)",
      description: "A perfect 1:1 box ratio, commonly used for profile avatars and product grids.",
      previewKey: "aspect-ratio-square",
      code: squareExampleCode,
    },
    {
      id: "classic",
      title: "Classic Photo (4:3)",
      description: "The standard older television and legacy photograph dimension ratio.",
      previewKey: "aspect-ratio-classic",
      code: photoExampleCode,
    },
    {
      id: "video",
      title: "Video Embed",
      description: "Maintains a clean widescreen box container for responsive iframes or media players.",
      previewKey: "aspect-ratio-video",
      code: videoExampleCode,
    },
  ],

  props: [
    {
      name: "ratio",
      type: "number",
      defaultValue: "16 / 9",
      description: "Aspect ratio expressed as width / height (e.g. 16/9, 4/3, 1).",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description: "Content to render inside the constrained absolute layer wrapper.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS classes merged onto the outer responsive block container via cn().",
    },
  ],
};