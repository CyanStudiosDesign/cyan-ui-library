import type { ComponentMeta } from "@/registry/types";

export const spinnerMeta: ComponentMeta = {
  "slug": "spinner",
  "title": "Spinner",
  "category": "feedback",
  "description": "An animated loading indicator built with crisp vector SVGs. It supports text label pairs, variable rotation velocities, customizable stroke thicknesses, and custom icon overrides.",
  "installation": {
    "command": "cyan add spinner",
    "manual": [
      "Copy the spinner component file directly into your local components/ui directory.",
      "Ensure your Tailwind layers preset configs support custom dynamic arbitrary animation utilities smoothly."
    ]
  },
  "usage": {
    "importCode": "import { Spinner } from \"@/components/ui/spinner\";",
    "exampleCode": "import { Spinner } from \"@/components/ui/spinner\";\n\nexport default function SpinnerDemo() {\n  return (\n    <div className=\"flex items-center justify-center p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xs mx-auto\">\n      <Spinner size=\"lg\" label=\"Syncing database cores...\" />\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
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
        "type": "select",
        "name": "thickness",
        "label": "Thickness",
        "defaultValue": "md",
        "options": [
          ["sm", "Thin (sm)"],
          ["md", "Default (md)"],
          ["lg", "Thick (lg)"],
          ["xl", "Extra thick (xl)"]
        ]
      },
      {
        "type": "select",
        "name": "speed",
        "label": "Speed",
        "defaultValue": "normal",
        "options": [
          ["normal", "Normal"],
          ["medium", "Medium"],
          ["fast", "Fast"]
        ]
      },
      {
        "type": "text",
        "name": "label",
        "label": "Label",
        "defaultValue": ""
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.thickness && values.thickness !== "md" ? `thickness="${values.thickness}"` : "",
        values.speed && values.speed !== "normal" ? `speed="${values.speed}"` : "",
        values.label ? `label="${values.label}"` : "",
      ].filter(Boolean);
      const attrs = props.length ? ` ${props.join(" ")}` : "";
      return `${importCode}\n\n<Spinner${attrs} />`;
    }
  },
  "examples": [
    {
      "id": "spinner-arrangements",
      "title": "Loading State Layouts",
      "description": "Bundled layouts displaying standard text-labeled loading lines beside a custom structural vector icon override.",
      "demo": "SpinnerVariantsPreview",
      "code": "import { Spinner } from \"@/components/ui/spinner\";\n\nexport default function SpinnerVariantsGroup() {\n  return (\n    <div className=\"flex flex-wrap gap-8 items-center justify-center w-full\">\n      {/* Category 1: Classic Progress Indicator accompanied by Text Label */}\n      <div className=\"flex flex-col items-center gap-2 p-4 bg-surface border border-border rounded-xl max-w-xs\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Accessible Labeled Status</span>\n        <Spinner size=\"md\" label=\"Loading dashboard assets...\" />\n      </div>\n\n      {/* Category 2: Node Replacement utilizing a custom rotating SVG shape */}\n      <div className=\"flex flex-col items-center gap-2 p-4 bg-surface border border-border rounded-xl max-w-xs\">\n        <span className=\"text-xs font-semibold text-fg-muted\">Custom Vector Core Override</span>\n        <Spinner \n          size={36} \n          speed=\"fast\" \n          icon={\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2\">\n              <path d=\"M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67\"/>\n            </svg>\n          } \n        />\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "spinner-scales",
      "title": "Sizing Scale Configurations",
      "description": "Examples of varied preset loading ring footprints collected together inside one group wrapper.",
      "demo": "SpinnerScalesPreview",
      "code": "import { Spinner } from \"@/components/ui/spinner\";\n\nexport default function SpinnerScalesGroup() {\n  return (\n    <div className=\"flex items-center gap-4 p-4 bg-surface border border-border rounded-xl w-max mx-auto\">\n      <Spinner size=\"sm\" />\n      <Spinner size=\"md\" />\n      <Spinner size=\"lg\" />\n      <Spinner size=\"xl\" />\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "size",
      "type": "number | \"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "\"md\"",
      "description": "Alters the spatial pixel height and width bounds of the loading circle. Accepts structured system presets or explicit numeric coordinates."
    },
    {
      "name": "thickness",
      "type": "number | \"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "\"md\"",
      "description": "Dictates the stroke width profile of the rendered graphic tracks, supporting ultra-fine lines or heavyweight indicators."
    },
    {
      "name": "speed",
      "type": "\"normal\" | \"medium\" | \"fast\"",
      "defaultValue": "\"normal\"",
      "description": "Adjusts the underlying CSS rotation transition timeline framework to spin lines fast or keep a normal pace."
    },
    {
      "name": "label",
      "type": "string",
      "description": "An optional side info text string placed beside the progress track, announcing current actions to users explicitly."
    },
    {
      "name": "icon",
      "type": "React.ReactNode",
      "description": "Pass a custom element or third-party vector node structure here to replace the default lines while seamlessly maintaining size and speed properties."
    },
    {
      "name": "color",
      "type": "string",
      "defaultValue": "\"currentColor\"",
      "description": "Sets the vector path fill hex rule or literal name string, defaulting to absorb your wrapper layout theme colors safely."
    }
  ]
};
