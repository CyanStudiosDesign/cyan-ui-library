export type ComponentDependencies = {
  components?: readonly string[];
  packages?: readonly string[];
};

export const componentDependencies: Record<string, ComponentDependencies> = {
  breadcrumb: { packages: ["@radix-ui/react-slot"] },
  "date-picker": { components: ["button", "calendar"] },
  footer: { components: ["button"] },
  sidebar: {
    components: ["collapsible"],
    packages: ["next"],
  },
  "terminal-code": { packages: ["lucide-react"] },
  "theme-toggle": { components: ["theme-provider"] },
};

export function getComponentDependencies(
  slug: string,
): ComponentDependencies {
  return componentDependencies[slug] ?? {};
}
