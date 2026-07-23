export const componentCategories = {
  blocks: ["footer", "terminal-code"],
  inputs: [
    "calendar",
    "checkbox",
    "date-picker",
    "field",
    "field-label",
    "input-group",
    "input-number",
    "input-otp",
    "password",
    "range-slider",
    "rating",
    "select",
    "switch",
    "text-area",
    "toggle-chip",
    "upload",
  ],
  navigation: [
    "breadcrumb",
    "command-menu",
    "dropdown-menu",
    "navigation-menu",
    "pagination",
    "search-command",
    "sidebar",
    "tabs",
  ],
  feedback: [
    "alert",
    "dialog",
    "drawer",
    "progress",
    "sheet",
    "skeleton",
    "spinner",
    "toast",
    "tooltip",
  ],
  layout: [
    "accordion",
    "aspect-ratio",
    "card",
    "carousel",
    "collapsible",
    "context-menu",
    "marquee",
    "resizable",
    "scroll-area",
    "separator",
    "table",
    "timeline",
    "tree-view",
  ],
  display: ["avatar", "badge", "button", "chart", "theme-toggle", "typography"],
} as const;

export type ComponentCategory = keyof typeof componentCategories;

export function getComponentCategory(slug: string): ComponentCategory | undefined {
  return (Object.entries(componentCategories) as [
    ComponentCategory,
    readonly string[],
  ][]).find(([, slugs]) => slugs.includes(slug))?.[0];
}
