import type { ComponentMeta } from "@/registry/types";

export const themeToggleMeta: ComponentMeta = {
  "slug": "theme-toggle",
  "title": "Theme Toggle",
  "category": "display",
  "description": "A simple toggle button that switches your application appearance back and forth between light and dark visual themes.",
  "installation": {
    "command": "cyan add theme-toggle",
    "manual": [
      "Copy the theme-toggle component file directly into your local components/ui directory.",
      "Ensure a valid ThemeProvider is initialized near the root of your React application."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "providers": [
      "theme-provider"
    ]
  },
  "usage": {
    "importCode": "import { ThemeToggle } from \"@/components/ui/theme-toggle\";",
    "exampleCode": "import { ThemeToggle } from \"@/components/ui/theme-toggle\";\n\nexport default function ThemeToggleDemo() {\n  return (\n    <div className=\"flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto\">\n      <span className=\"text-sm font-medium text-fg\">Interface Theme</span>\n      <ThemeToggle />\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "theme-toggle-arrangements",
      "title": "Header Menu Placements",
      "description": "Bundled layouts displaying the standard theme selection action row inside a card workspace setting module.",
      "demo": "ThemeToggleVariantsPreview",
      "code": "import { ThemeToggle } from \"@/components/ui/theme-toggle\";\n\nexport default function ThemeToggleVariantsGroup() {\n  return (\n    <div className=\"flex flex-col gap-6 w-full max-w-xs mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* Category 1: Symmetrical Dashboard Preferences Row */}\n      <div className=\"flex items-center justify-between\">\n        <div className=\"flex flex-col\">\n          <span className=\"text-sm font-semibold text-fg\">Display Appearance</span>\n          <span className=\"text-xs text-fg-muted\">Switch between dark and light themes</span>\n        </div>\n        <ThemeToggle />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Adds custom classes to the theme toggle button."
    },
    {
      "name": "aria-label",
      "type": "string",
      "defaultValue": "Generated from the target theme",
      "description": "Overrides the accessible label announced for the button."
    }
  ]
};
