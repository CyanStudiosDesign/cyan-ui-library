import type { ComponentMeta } from "@/registry/types";

export const marqueeMeta: ComponentMeta = {
  "slug": "marquee",
  "title": "Marquee",
  "category": "layout",
  "description": "An infinite looping scrolling ribbon component used to draw animated announcement text banners, brand logo walls, or product tickers across the page window smoothly.",
  "installation": {
    "command": "cyan ui marquee",
    "manual": [
      "Copy the marquee component file directly into your local components/ui directory.",
      "Ensure you have mapped your background and surface text design variables cleanly within your global style sheet setup."
    ]
  },
  "usage": {
    "importCode": "import { Marquee } from \"@/components/ui/marquee\";",
    "exampleCode": "import { Marquee } from \"@/components/ui/marquee\";\n\nexport default function MarqueeDemo() {\n  return (\n    <Marquee speed={1.5} gap={48} className=\"bg-surface border-y border-border py-3\">\n      <span className=\"text-lg font-semibold uppercase tracking-wider text-fg\">Infinite Scrolling Strip</span>\n    </Marquee>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "range",
        "name": "speed",
        "label": "Speed",
        "defaultValue": 1.5,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "type": "range",
        "name": "gap",
        "label": "Gap (px)",
        "defaultValue": 48,
        "min": 16,
        "max": 96,
        "step": 8
      },
      {
        "type": "select",
        "name": "direction",
        "label": "Direction",
        "defaultValue": "left",
        "options": [
          ["left", "Left"],
          ["right", "Right"]
        ]
      },
      {
        "type": "boolean",
        "name": "pauseOnHover",
        "label": "Pause on Hover",
        "defaultValue": false
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.speed && values.speed !== "1.5" ? `speed={${values.speed}}` : "speed={1.5}",
        values.gap && values.gap !== "48" ? `gap={${values.gap}}` : "gap={48}",
        values.direction === "right" ? 'direction="right"' : "",
        values.pauseOnHover === "true" ? "pauseOnHover" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Marquee ${props} className="border-y border-border bg-surface py-3">\n  <span className="text-lg font-semibold uppercase tracking-wider text-fg">\n    Infinite Scrolling Strip\n  </span>\n</Marquee>`;
    }
  },
  "examples": [
    {
      "id": "marquee-arrangements",
      "title": "Scrolling Ribbon",
      "description": "Continuous horizontal scrolling ribbon with configurable speed, gap, direction, and hover pause.",
      "demo": "MarqueeVariantsPreview",
      "code": "import { Marquee } from \"@/components/ui/marquee\";\n\nexport default function MarqueeDemo() {\n  return (\n    <Marquee speed={1.5} gap={48} className=\"bg-surface border-y border-border\">\n      <span className=\"text-xl font-bold uppercase tracking-wider text-fg\">Infinite Scrolling Strip</span>\n    </Marquee>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "direction",
      "type": "\"left\" | \"right\"",
      "defaultValue": "\"left\"",
      "description": "Controls whether the ribbon elements stream towards the left side or float towards the right side of the screen viewport."
    },
    {
      "name": "speed",
      "type": "number",
      "defaultValue": "1",
      "description": "The pixel displacement stride added per frame. Higher numbers make the banner loop zip by faster."
    },
    {
      "name": "angle",
      "type": "number",
      "defaultValue": "0",
      "description": "Rotates the entire banner bar container in degrees (such as -4 or 4) to produce slanting stylistic layouts."
    },
    {
      "name": "gap",
      "type": "number",
      "defaultValue": "0",
      "description": "The internal layout gutter spacing (in pixels) injected between repeated content groups inside the track."
    },
    {
      "name": "reverseOnScroll",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When active, listens to the user's mouse scroll direction. Scrolling up flips the streaming trajectory path automatically."
    },
    {
      "name": "pauseOnHover",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Freezes the loop animation movement temporarily whenever a user hovers their mouse pointer over the ribbon path."
    },
    {
      "name": "respectReducedMotion",
      "type": "boolean",
      "defaultValue": "true",
      "description": "When checked, halts loop transitions entirely for users who have enabled reduced motion options inside their operating system settings."
    }
  ]
};
