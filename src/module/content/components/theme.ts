import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function ThemeToggleDemo() {
  return (
    <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto">
      <span className="text-sm font-medium text-fg">Interface Theme</span>
      <ThemeToggle />
    </div>
  );
}`;

export const themeToggleDoc: ComponentDoc = {
  slug: "theme-toggle",
  title: "Theme Toggle",
  description:
    "A simple toggle button that switches your application appearance back and forth between light and dark visual themes.",

  installation: {
    command: "cyan add theme-toggle",
    manual: [
      "Copy the theme-toggle component file directly into your local components/ui directory.",
      "Ensure you have a valid ThemeProvider initialized at the root layout level of your Next.js application tree.",
    ],
  },

  usage: {
    importCode: `import { ThemeToggle } from "@/components/ui/theme-toggle";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "theme-toggle-arrangements",
      title: "Header Menu Placements",
      description: "Bundled layouts displaying the standard theme selection action row inside a card workspace setting module.",
      previewKey: "theme-toggle-variants",
      code: `import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function ThemeToggleVariantsGroup() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xs mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Symmetrical Dashboard Preferences Row */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-fg">Display Appearance</span>
          <span className="text-xs text-fg-muted">Switch between dark and light themes</span>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
}`,
    },
  ],

  props: [],
};