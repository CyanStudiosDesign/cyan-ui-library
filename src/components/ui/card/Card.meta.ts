import type { ComponentMeta } from "@/registry/types";

export const cardMeta: ComponentMeta = {
  "slug": "card",
  "title": "Card",
  "category": "layout",
  "gridSpan": "2x1",
  "description": "A content box system built with simple modules like headers, media images, and custom footer action buttons to present structured text and visuals cleanly.",
  "installation": {
    "command": "cyan ui card",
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
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "variant",
        "label": "Variant",
        "defaultValue": "default",
        "options": [
          ["default", "Default"],
          ["bordered", "Bordered"],
          ["ghost", "Ghost"],
          ["glass", "Glass"]
        ]
      },
      {
        "type": "select",
        "name": "size",
        "label": "Size",
        "defaultValue": "md",
        "options": [
          ["sm", "Small"],
          ["md", "Medium"],
          ["lg", "Large"]
        ]
      },
      {
        "type": "boolean",
        "name": "fluid",
        "label": "Fluid Glass",
        "defaultValue": false
      },
      {
        "type": "select",
        "name": "hoverEffect",
        "label": "Hover Effect",
        "defaultValue": "lift",
        "options": [
          ["none", "None"],
          ["lift", "Lift"],
          ["zoom", "Zoom"],
          ["glow", "Glow"]
        ]
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.variant && values.variant !== "default"
          ? `variant="${values.variant}"`
          : "",
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.fluid === "true" ? "fluid" : "",
        values.hoverEffect && values.hoverEffect !== "none"
          ? `hoverEffect="${values.hoverEffect}"`
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Card${props ? ` ${props}` : ""}>\n  <CardHeader>\n    <CardTitle>Fluid Interface</CardTitle>\n    <CardDescription>Tactile surfaces with shared feel tokens.</CardDescription>\n  </CardHeader>\n</Card>`;
    }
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
      "title": "Default Card",
      "description": "Clean card layout with header, description, content, and footer action.",
      "demo": "CardDefaultPreview",
      "code": "import {\n  Card,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n  CardFooter,\n  CardAction,\n} from \"@/components/ui/card\";\n\nexport default function CardDefaultDemo() {\n  return (\n    <Card size=\"md\" variant=\"default\">\n      <CardHeader>\n        <CardTitle>Deployments</CardTitle>\n        <CardDescription>Manage edge regions and release channels.</CardDescription>\n      </CardHeader>\n      <CardContent>\n        All 12 edge nodes are online with zero failed health checks.\n      </CardContent>\n      <CardFooter className=\"justify-between\">\n        <span className=\"text-xs text-fg-subtle\">Updated 2m ago</span>\n        <CardAction>View Logs</CardAction>\n      </CardFooter>\n    </Card>\n  );\n}"
    },
    {
      "id": "card-fluid",
      "title": "Fluid Glass Card",
      "description": "Optical liquid-glass card with cursor light and tactile press spring.",
      "demo": "CardFluidPreview",
      "code": "import {\n  Card,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n  CardFooter,\n  CardAction,\n} from \"@/components/ui/card\";\n\nexport default function CardFluidDemo() {\n  return (\n    <Card fluid variant=\"glass\" size=\"md\">\n      <CardHeader>\n        <CardTitle>Fluid Glass</CardTitle>\n        <CardDescription>Optical refraction with live pointer light.</CardDescription>\n      </CardHeader>\n      <CardContent>\n        Move your pointer across the surface or press to feel the spring response.\n      </CardContent>\n      <CardFooter>\n        <CardAction>Explore</CardAction>\n      </CardFooter>\n    </Card>\n  );\n}"
    },
    {
      "id": "card-interactive",
      "title": "Interactive Lift Card",
      "description": "Pressable card with hover lift and tactile compression.",
      "demo": "CardInteractivePreview",
      "code": "import {\n  Card,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n} from \"@/components/ui/card\";\n\nexport default function CardInteractiveDemo() {\n  return (\n    <Card size=\"sm\" isPressable hoverEffect=\"lift\">\n      <CardHeader>\n        <CardTitle>Interactive Frame</CardTitle>\n        <CardDescription>Click or tap to interact.</CardDescription>\n      </CardHeader>\n      <CardContent className=\"text-xs\">\n        Subtle elevation lift on hover with tactile press compression.\n      </CardContent>\n    </Card>\n  );\n}"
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
