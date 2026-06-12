import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto">
  <span className="text-sm font-medium text-fg">Interface Theme</span>
  <ThemeToggle />
</div>`;

export const themeToggleDoc: ComponentDoc = {
  slug: "theme-toggle",
  title: "Theme Toggle",
  description:
    "A client-side button interface element that reads core theme states from a global provider to smoothly toggle between light and dark viewport layers.",

  installation: {
    command: "cyan add theme-toggle",
    manual: [
      "Copy the theme-toggle component primitive file into your components/ui directory.",
      "Ensure you have a ThemeProvider initialized at the root layout level of your Next.js application tree.",
    ],
  },

  usage: {
    importCode: `import { ThemeToggle } from "@/components/ui/theme-toggle";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "navbar-toggle",
      title: "Header Action Placement",
      description: "Demonstrates standard alignment inside a workspace configuration container. Pairs text labels with the single interaction button node.",
      previewKey: "theme-toggle-basic",
      code: defaultExampleCode,
    },
  ],

  props: [],
};
