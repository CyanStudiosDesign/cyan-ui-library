import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function CardDemo() {
  return (
    <Card size="md" variant="default">
      <CardMedia 
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60" 
        alt="Developer Workspace" 
      />
      <CardHeader>
        <CardTitle>Web Development 101</CardTitle>
        <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>
      </CardHeader>
      <CardContent>
        Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.
      </CardContent>
      <CardFooter>
        <CardAction>Get Started</CardAction>
      </CardFooter>
    </Card>
  );
}`;

export const cardDoc: ComponentDoc = {
  slug: "card",
  title: "Card",
  description:
    "A content box system built with simple modules like headers, media images, and custom footer action buttons to present structured text and visuals cleanly.",

  installation: {
    command: "cyan add card",
    manual: [
      "Copy the card component file into your local components/ui directory.",
      "Ensure you have configured your core background, surface, and border tokens inside your global CSS stylesheet.",
    ],
  },

  usage: {
    importCode: `import {
  Card,
  CardMedia,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Card",
    children: [
      { name: "CardMedia" },
      {
        name: "CardHeader",
        children: [
          { name: "CardTitle" },
          { name: "CardDescription" },
        ],
      },
      { name: "CardContent" },
      {
        name: "CardFooter",
        children: [{ name: "CardAction" }],
      },
    ],
  },

  examples: [
    {
      id: "card-default",
      title: "Default Card Content Showcase",
      description: "Standard layout stacking media layers perfectly on top of header text layouts and footer items.",
      previewKey: "card-default",
      code: `import {
  Card,
  CardMedia,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";

export default function CardDefaultDemo() {
  return (
    <div className="w-full max-w-md mx-auto">
      <Card size="md" variant="default">
        <CardMedia 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60" 
          alt="Developer Workspace" 
        />
        <CardHeader>
          <CardTitle>Web Development 101</CardTitle>
          <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>
        </CardHeader>
        <CardContent>
          Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.
        </CardContent>
        <CardFooter>
          <CardAction>Get Started</CardAction>
        </CardFooter>
      </Card>
    </div>
  );
}`,
    },
    {
      id: "card-interactive",
      title: "Interactive Pressable Frame",
      description: "Configures responsive micro-interactions introducing layout lifts alongside deep press spring feedback.",
      previewKey: "card-interactive",
      code: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function CardInteractiveDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Card size="sm" isPressable hoverEffect="lift">
        <CardHeader>
          <CardTitle>Interactive Frame</CardTitle>
          <CardDescription>Click or tap to interact.</CardDescription>
        </CardHeader>
        <CardContent className="text-xs">
          Features an active scaling transformation along with a high-emphasis hovering lift animation.
        </CardContent>
      </Card>
    </div>
  );
}`,
    },
    {
      id: "card-glass",
      title: "Glassmorphism Display Panel",
      description: "Blends frosted translucent surfaces together with ambient container outline glows.",
      previewKey: "card-glass",
      code: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function CardGlassDemo() {
  return (
    <div className="w-full max-w-md p-6 bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-xl mx-auto">
      <Card size="md" variant="glass" hoverEffect="glow">
        <CardHeader>
          <CardTitle>Glass Effect</CardTitle>
          <CardDescription>Backdrop blur panel styling.</CardDescription>
        </CardHeader>
        <CardContent>
          Blends into vibrant color layers with ambient glowing outlines upon hovering indicators.
        </CardContent>
      </Card>
    </div>
  );
}`,
    },
    {
      id: "card-horizontal",
      title: "Horizontal Feed Arrangement",
      description: "Swaps row alignment mechanics to sit visual media items flush alongside descriptive details.",
      previewKey: "card-horizontal",
      code: `import {
  Card,
  CardMedia,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function CardHorizontalDemo() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card size="lg" layout="horizontal" variant="bordered">
        <CardMedia 
          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60" 
          alt="Code on Monitor"
          aspectRatio="square" 
        />
        <div className="flex flex-col flex-1">
          <CardHeader>
            <CardTitle>Feed View</CardTitle>
            <CardDescription>Side-by-side content orientation.</CardDescription>
          </CardHeader>
          <CardContent>
            Optimized block composition built for search dashboard rows.
          </CardContent>
        </div>
      </Card>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description:
        "Controls max-width bounds, interior element padding scales, and nested typography size layouts.",
    },
    {
      name: "variant",
      type: '"default" | "bordered" | "ghost" | "glass"',
      defaultValue: '"default"',
      description:
        "Changes background styling matrices, ranging from solid sheets, minimalist outlines, clean empty borders, or translucent frosted surfaces.",
    },
    {
      name: "layout",
      type: '"vertical" | "horizontal"',
      defaultValue: '"vertical"',
      description:
        "Changes the layout direction. Set to vertical to stack items from top to bottom, or horizontal to align media and text side-by-side.",
    },
    {
      name: "hoverEffect",
      type: '"none" | "lift" | "zoom" | "glow"',
      defaultValue: '"none"',
      description:
        "Applies subtle cursor hover animations like vertical floating heights, inner zooming metrics, or edge glow borders.",
    },
    {
      name: "isPressable",
      type: "boolean",
      defaultValue: "false",
      description:
        "Turns the card body into a click target, swapping pointer cursors and turning on compression shrink feedback transitions upon touch.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Blocks click events, turns off hover behaviors, and overlays an opaque grayscale mask across structural contents.",
    },
    {
      name: "CardMedia.aspectRatio",
      type: '"video" | "square" | "auto"',
      defaultValue: '"video"',
      description:
        "Configures the fixed bounding proportions of the graphic container (16:9 widescreen, 1:1 square, or natural content bounds).",
    },
  ],
};