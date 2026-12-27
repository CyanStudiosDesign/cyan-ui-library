import type { ComponentMeta } from "@/registry/types";

export const themeToggleMeta: ComponentMeta = {
  "slug": "theme-toggle",
  "title": "Theme Toggle",
  "category": "display",
  "description": "A simple toggle button that switches your application appearance back and forth between light and dark visual themes.",
  "installation": {
    "command": "cyan ui theme-toggle",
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
    "exampleCode": "import { ThemeToggle } from \"@/components/ui/theme-toggle\";\n\nexport default function ThemeToggleDemo() {\n  return <ThemeToggle />;\n}"
  },
  "examples": [
    {
      "id": "theme-toggle-arrangements",
      "title": "Icon Toggle",
      "description": "Minimalist Moon/Sun icon toggle with radial page color transition.",
      "demo": "ThemeToggleVariantsPreview",
      "code": "import { ThemeToggle } from \"@/components/ui/theme-toggle\";\n\nexport default function ThemeToggleDemo() {\n  return <ThemeToggle />;\n}"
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
