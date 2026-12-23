import type { ComponentMeta } from "@/registry/types";

export const marqueeMeta: ComponentMeta = {
  "slug": "marquee",
  "title": "Marquee",
  "category": "layout",
  "description": "An infinite looping scrolling ribbon component used to draw animated announcement text banners, brand logo walls, or product tickers across the page window smoothly.",
  "installation": {
    "command": "cyan add marquee",
    "manual": [
      "Copy the marquee component file directly into your local components/ui directory.",
      "Ensure you have mapped your background and surface text design variables cleanly within your global style sheet setup."
    ]
  },
  "usage": {
    "importCode": "import { Marquee } from \"@/components/ui/marquee\";",
    "exampleCode": "import { Marquee } from \"@/components/ui/marquee\";\n\nexport default function MarqueeDemo() {\n  return (\n    <Marquee speed={1.5} gap={48} className=\"bg-surface border-y border-border py-6\">\n      <span className=\"text-xl font-bold uppercase tracking-wider text-fg\">Infinite Scrolling Strip</span>\n    </Marquee>\n  );\n}"
  },
  "examples": [
    {
      "id": "marquee-arrangements",
      "title": "Motion Layout Configurations",
      "description": "Bundled layouts displaying flat horizontal scrolling ribbons alongside angled scroll-reactive display choices.",
      "demo": "MarqueeVariantsPreview",
      "code": "import { Marquee } from \"@/components/ui/marquee\";\n\nexport default function MarqueeVariantsGroup() {\n  return (\n    <div className=\"flex flex-col gap-10 w-full overflow-hidden\">\n      {/* Category 1: Flat Horizontal Loop Moving Left */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Standard Flat Ribbon</span>\n        <Marquee speed={1.5} gap={48} className=\"bg-surface border-y border-border py-4\">\n          <span className=\"text-lg font-bold uppercase tracking-wider text-fg\">Continuous Scrolling Stream</span>\n          <span className=\"text-lg text-primary\">✦</span>\n        </Marquee>\n      </div>\n\n      {/* Category 2: Slanted Ribbon that Reverses Direction on Page Scroll */}\n      <div className=\"flex flex-col gap-2 py-6\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Slanted Scroll-Reactive Ribbon</span>\n        <Marquee\n          reverseOnScroll\n          angle={-3}\n          speed={2.5}\n          pauseOnHover\n          gap={60}\n          className=\"bg-primary text-primary-fg py-4 font-semibold shadow-md\"\n        >\n          <span className=\"text-xl uppercase tracking-widest\">Interactive Motion Track</span>\n          <span className=\"text-xl\">⚡</span>\n        </Marquee>\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "marquee-directions",
      "title": "Flow Alignment Directions",
      "description": "Examples covering opposite streaming alignment directions in one clustered block.",
      "demo": "MarqueeDirectionsPreview",
      "code": "import { Marquee } from \"@/components/ui/marquee\";\n\nexport default function MarqueeDirectionsGroup() {\n  return (\n    <div className=\"flex flex-col gap-4 w-full\">\n      {/* Category 1: Leftward Streaming Path */}\n      <Marquee direction=\"left\" speed={1.2} gap={40} className=\"bg-surface py-2 border-b border-border\">\n        <span className=\"text-sm font-medium text-fg-muted\">Streaming Towards Left Side</span>\n      </Marquee>\n\n      {/* Category 2: Rightward Streaming Path */}\n      <Marquee direction=\"right\" speed={1.2} gap={40} className=\"bg-surface py-2 border-b border-border\">\n        <span className=\"text-sm font-medium text-fg-muted\">Streaming Towards Right Side</span>\n      </Marquee>\n    </div>\n  );\n}"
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
