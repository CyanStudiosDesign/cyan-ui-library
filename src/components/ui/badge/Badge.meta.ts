import type { ComponentMeta } from "@/registry/types";

export const badgeMeta: ComponentMeta = {
  "slug": "badge",
  "title": "Badge",
  "category": "display",
  "description": "A small, compact label used to highlight statuses, tag items into categories, or show count updates at a quick glance.",
  "installation": {
    "command": "cyan add badge",
    "manual": [
      "Copy the badge component file into your local components/ui directory.",
      "Make sure your global CSS exposes the design system color tokens used by the badge variants."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Badge } from \"@/components/ui/badge\";",
    "exampleCode": "import {\n  Archive,\n  Check,\n  Circle,\n  ClipboardList,\n  Minus,\n  Plus,\n  X,\n} from \"lucide-react\";\nimport { Badge } from \"@/components/ui/badge\";\n\nexport default function BadgeDemo() {\n  return (\n    <div className=\"flex flex-wrap gap-3\">\n      <Badge variant=\"info\" icon={<Circle className=\"size-3\" />}>\n        In progress\n      </Badge>\n      <Badge variant=\"info\" severity=\"outline\" icon={<Plus className=\"size-3\" />}>\n        To-do\n      </Badge>\n      <Badge variant=\"warning\" icon={<ClipboardList className=\"size-3\" />}>\n        In Review\n      </Badge>\n      <Badge variant=\"success\" icon={<Check className=\"size-3\" />}>\n        Done\n      </Badge>\n      <Badge variant=\"error\" icon={<Minus className=\"size-3\" />}>\n        Not Started\n      </Badge>\n      <Badge variant=\"error\" severity=\"outline\" icon={<X className=\"size-3\" />}>\n        Blocked\n      </Badge>\n      <Badge variant=\"neutral\" severity=\"solid\" icon={<Archive className=\"size-3\" />}>\n        Archived\n      </Badge>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "variant",
        "label": "Variant",
        "defaultValue": "neutral",
        "options": [
          ["neutral", "Neutral"],
          ["info", "Info"],
          ["success", "Success"],
          ["warning", "Warning"],
          ["error", "Error"]
        ]
      },
      {
        "type": "select",
        "name": "severity",
        "label": "Severity",
        "defaultValue": "subtle",
        "options": [
          ["subtle", "Subtle"],
          ["solid", "Solid"],
          ["outline", "Outline"]
        ]
      },
      {
        "type": "select",
        "name": "size",
        "label": "Size",
        "defaultValue": "md",
        "options": [
          ["sm", "Small (sm)"],
          ["md", "Medium (md)"],
          ["lg", "Large (lg)"],
          ["xl", "Extra large (xl)"]
        ]
      },
      {
        "type": "boolean",
        "name": "disabled",
        "label": "Disabled",
        "defaultValue": false
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.variant && values.variant !== "neutral" ? `variant="${values.variant}"` : "",
        values.severity && values.severity !== "subtle" ? `severity="${values.severity}"` : "",
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.disabled === "true" ? "disabled" : "",
      ].filter(Boolean);
      const attrs = props.length ? ` ${props.join(" ")}` : "";
      return `${importCode}\n\n<Badge${attrs}>Status</Badge>`;
    }
  },
  "examples": [
    {
      "id": "semantic-and-severities",
      "title": "Color Meanings and Style Weights",
      "description": "A showcase grouping basic background colors next to their style variations (Solid fills, Subtle backgrounds, or clean Outlines).",
      "demo": "BadgeColorsStylesPreview",
      "code": "import { Badge } from \"@/components/ui/badge\";\n\nexport default function BadgeStylesGroup() {\n  return (\n    <div className=\"flex flex-col gap-6\">\n      {/* Category 1: Context Meanings (Default Subtle) */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Context Types</span>\n        <div className=\"flex flex-wrap gap-2\">\n          <Badge variant=\"neutral\">Gray Info</Badge>\n          <Badge variant=\"info\">Announcement</Badge>\n          <Badge variant=\"success\">Completed</Badge>\n          <Badge variant=\"warning\">Action Needed</Badge>\n          <Badge variant=\"error\">System Error</Badge>\n        </div>\n      </div>\n\n      {/* Category 2: Styling Fills (Using Success Color as Example) */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Style Choices</span>\n        <div className=\"flex flex-wrap gap-2\">\n          <Badge variant=\"success\" severity=\"solid\">High Impact (Solid)</Badge>\n          <Badge variant=\"success\" severity=\"subtle\">Standard (Subtle)</Badge>\n          <Badge variant=\"success\" severity=\"outline\">Minimalist (Outline)</Badge>\n        </div>\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "sizes-and-states",
      "title": "Sizing Options and Disabled State",
      "description": "Bundled examples illustrating the small, medium, large, and extra-large layouts alongside the grayed-out locked view.",
      "demo": "BadgeSizesStatesPreview",
      "code": "import { Badge } from \"@/components/ui/badge\";\n\nexport default function BadgeSizesGroup() {\n  return (\n    <div className=\"flex flex-col gap-6\">\n      {/* Category 1: Scaling Sizes */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Available Sizes</span>\n        <div className=\"flex items-center flex-wrap gap-2\">\n          <Badge size=\"sm\" variant=\"info\">Small (sm)</Badge>\n          <Badge size=\"md\" variant=\"info\">Medium (md)</Badge>\n          <Badge size=\"lg\" variant=\"info\">Large (lg)</Badge>\n          <Badge size=\"xl\" variant=\"info\">Extra Large (xl)</Badge>\n        </div>\n      </div>\n\n      {/* Category 2: Turned Off / Deactivated */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Deactivated Label</span>\n        <div>\n          <Badge disabled variant=\"success\">Unavailable Tab</Badge>\n        </div>\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "icon-layouts",
      "title": "Icons and Loading Indicators",
      "description": "Shows how to tuck inside third-party graphical icons on either the left or right side, or inject custom animation loading spinners.",
      "demo": "BadgeIconsLoadersPreview",
      "code": "import { Badge } from \"@/components/ui/badge\";\n\nexport default function BadgeIconsGroup() {\n  return (\n    <div className=\"flex flex-col gap-6\">\n      {/* Category 1: Left and Right Placements */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Icon Side Placement</span>\n        <div className=\"flex flex-wrap gap-3\">\n          {/* Icon on Left Side */}\n          <Badge \n            variant=\"success\" \n            severity=\"subtle\"\n            icon={\n              <svg className=\"size-3.5\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" strokeWidth=\"2.5\">\n                <path strokeLinecap=\"round\" strokeLinejoin=\"round\" d=\"M4.5 12.75l6 6 9-13.5\" />\n              </svg>\n            }\n          >\n            Verified Profile\n          </Badge>\n\n          {/* Icon on Right Side */}\n          <Badge \n            variant=\"info\" \n            severity=\"outline\"\n            iconPosition=\"right\"\n            icon={\n              <svg className=\"size-3.5\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" strokeWidth=\"2.5\">\n                <path strokeLinecap=\"round\" strokeLinejoin=\"round\" d=\"M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3\" />\n              </svg>\n            }\n          >\n            View More\n          </Badge>\n        </div>\n      </div>\n\n      {/* Category 2: Interactive Loading Spinners */}\n      <div className=\"flex flex-col gap-2\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Processing Animation</span>\n        <div>\n          <Badge\n            variant=\"warning\"\n            size=\"md\"\n            className=\"bg-warning-subtle text-warning-strong border border-warning/20 font-semibold\"\n            icon={\n              <div className=\"size-3.5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent\" />\n            }\n          >\n            Syncing Records...\n          </Badge>\n        </div>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "variant",
      "type": "\"neutral\" | \"info\" | \"success\" | \"warning\" | \"error\"",
      "defaultValue": "\"neutral\"",
      "description": "Selects the color theme to reflect the status meaning (e.g., green for positive success, red for an alert error)."
    },
    {
      "name": "severity",
      "type": "\"solid\" | \"subtle\" | \"outline\"",
      "defaultValue": "\"subtle\"",
      "description": "Controls the overall visual depth. Switch between full dark backgrounds, light pastel tones, or empty framed outlines."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "\"md\"",
      "description": "Changes the height, width padding spaces, and font sizing of the label container."
    },
    {
      "name": "icon",
      "type": "React.ReactNode",
      "description": "Accepts a graphic image asset or custom SVG illustration to be rendered right beside your text label."
    },
    {
      "name": "iconPosition",
      "type": "\"left\" | \"right\"",
      "defaultValue": "\"left\"",
      "description": "Chooses which side of the text label the icon asset should sit on."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Turns the tag gray and switches off any hovering response or click properties."
    }
  ]
};
