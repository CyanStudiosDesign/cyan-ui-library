import type { ComponentMeta } from "@/registry/types";

export const cardMeta: ComponentMeta = {
  "slug": "card",
  "title": "Card",
  "category": "layout",
  "description": "A content box system built with simple modules like headers, media images, and custom footer action buttons to present structured text and visuals cleanly.",
  "installation": {
    "command": "cyan add card",
    "manual": [
      "Copy the card component file into your local components/ui directory.",
      "Ensure you have configured your core background, surface, and border tokens inside your global CSS stylesheet."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import {\n  Card,\n  CardMedia,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n  CardFooter,\n  CardAction,\n} from \"@/components/ui/card\";",
    "exampleCode": "export default function CardDemo() {\n  return (\n    <Card size=\"md\" variant=\"default\">\n      <CardMedia \n        src=\"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60\" \n        alt=\"Developer Workspace\" \n      />\n      <CardHeader>\n        <CardTitle>Web Development 101</CardTitle>\n        <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>\n      </CardHeader>\n      <CardContent>\n        Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.\n      </CardContent>\n      <CardFooter>\n        <CardAction>Get Started</CardAction>\n      </CardFooter>\n    </Card>\n  );\n}"
  },
  "composition": {
    "name": "Card",
    "children": [
      {
        "name": "CardMedia"
      },
      {
        "name": "CardHeader",
        "children": [
          {
            "name": "CardTitle"
          },
          {
            "name": "CardDescription"
          }
        ]
      },
      {
        "name": "CardContent"
      },
      {
        "name": "CardFooter",
        "children": [
          {
            "name": "CardAction"
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "card-default",
      "title": "Default Card Content Showcase",
      "description": "Standard layout stacking media layers perfectly on top of header text layouts and footer items.",
      "demo": "CardDefaultPreview",
      "code": "import {\n  Card,\n  CardMedia,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n  CardFooter,\n  CardAction,\n} from \"@/components/ui/card\";\n\nexport default function CardDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-md mx-auto\">\n      <Card size=\"md\" variant=\"default\">\n        <CardMedia \n          src=\"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60\" \n          alt=\"Developer Workspace\" \n        />\n        <CardHeader>\n          <CardTitle>Web Development 101</CardTitle>\n          <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>\n        </CardHeader>\n        <CardContent>\n          Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.\n        </CardContent>\n        <CardFooter>\n          <CardAction>Get Started</CardAction>\n        </CardFooter>\n      </Card>\n    </div>\n  );\n}"
    },
    {
      "id": "card-interactive",
      "title": "Interactive Pressable Frame",
      "description": "Configures responsive micro-interactions introducing layout lifts alongside deep press spring feedback.",
      "demo": "CardInteractivePreview",
      "code": "import {\n  Card,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n} from \"@/components/ui/card\";\n\nexport default function CardInteractiveDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <Card size=\"sm\" isPressable hoverEffect=\"lift\">\n        <CardHeader>\n          <CardTitle>Interactive Frame</CardTitle>\n          <CardDescription>Click or tap to interact.</CardDescription>\n        </CardHeader>\n        <CardContent className=\"text-xs\">\n          Features an active scaling transformation along with a high-emphasis hovering lift animation.\n        </CardContent>\n      </Card>\n    </div>\n  );\n}"
    },
    {
      "id": "card-glass",
      "title": "Glassmorphism Display Panel",
      "description": "Blends frosted translucent surfaces together with ambient container outline glows.",
      "demo": "CardGlassPreview",
      "code": "import {\n  Card,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n} from \"@/components/ui/card\";\n\nexport default function CardGlassDemo() {\n  return (\n    <div className=\"w-full max-w-md p-6 bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-xl mx-auto\">\n      <Card size=\"md\" variant=\"glass\" hoverEffect=\"glow\">\n        <CardHeader>\n          <CardTitle>Glass Effect</CardTitle>\n          <CardDescription>Backdrop blur panel styling.</CardDescription>\n        </CardHeader>\n        <CardContent>\n          Blends into vibrant color layers with ambient glowing outlines upon hovering indicators.\n        </CardContent>\n      </Card>\n    </div>\n  );\n}"
    },
    {
      "id": "card-horizontal",
      "title": "Horizontal Feed Arrangement",
      "description": "Swaps row alignment mechanics to sit visual media items flush alongside descriptive details.",
      "demo": "CardHorizontalPreview",
      "code": "import {\n  Card,\n  CardMedia,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n} from \"@/components/ui/card\";\n\nexport default function CardHorizontalDemo() {\n  return (\n    <div className=\"max-w-2xl mx-auto\">\n      <Card size=\"lg\" layout=\"horizontal\" variant=\"bordered\">\n        <CardMedia \n          src=\"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60\" \n          alt=\"Code on Monitor\"\n          aspectRatio=\"square\" \n        />\n        <div className=\"flex flex-col flex-1\">\n          <CardHeader>\n            <CardTitle>Feed View</CardTitle>\n            <CardDescription>Side-by-side content orientation.</CardDescription>\n          </CardHeader>\n          <CardContent>\n            Optimized block composition built for search dashboard rows.\n          </CardContent>\n        </div>\n      </Card>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "\"md\"",
      "description": "Controls max-width bounds, interior element padding scales, and nested typography size layouts."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"bordered\" | \"ghost\" | \"glass\"",
      "defaultValue": "\"default\"",
      "description": "Changes background styling matrices, ranging from solid sheets, minimalist outlines, clean empty borders, or translucent frosted surfaces."
    },
    {
      "name": "layout",
      "type": "\"vertical\" | \"horizontal\"",
      "defaultValue": "\"vertical\"",
      "description": "Changes the layout direction. Set to vertical to stack items from top to bottom, or horizontal to align media and text side-by-side."
    },
    {
      "name": "hoverEffect",
      "type": "\"none\" | \"lift\" | \"zoom\" | \"glow\"",
      "defaultValue": "\"none\"",
      "description": "Applies subtle cursor hover animations like vertical floating heights, inner zooming metrics, or edge glow borders."
    },
    {
      "name": "isPressable",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Turns the card body into a click target, swapping pointer cursors and turning on compression shrink feedback transitions upon touch."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Blocks click events, turns off hover behaviors, and overlays an opaque grayscale mask across structural contents."
    },
    {
      "name": "CardMedia.aspectRatio",
      "type": "\"video\" | \"square\" | \"auto\"",
      "defaultValue": "\"video\"",
      "description": "Configures the fixed bounding proportions of the graphic container (16:9 widescreen, 1:1 square, or natural content bounds)."
    }
  ]
};
