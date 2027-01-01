export type HomeComponent = {
  name: string;
  slug: string;
  symbol: string;
  description: string;
};

export type ComponentCategory = {
  number: string;
  title: string;
  description: string;
  slugs: string[];
};

export const homeComponents: HomeComponent[] = [
  { name: "Accordion", slug: "accordion", symbol: "AC", description: "Expandable content sections." },
  { name: "Alert", slug: "alert", symbol: "AL", description: "Contextual messages and states." },
  { name: "Aspect Ratio", slug: "aspect-ratio", symbol: "AR", description: "Consistent media proportions." },
  { name: "Avatar", slug: "avatar", symbol: "AV", description: "User images and fallbacks." },
  { name: "Badge", slug: "badge", symbol: "BG", description: "Compact labels and statuses." },
  { name: "Button", slug: "button", symbol: "BT", description: "Accessible interactive actions." },
  { name: "Calendar", slug: "calendar", symbol: "CA", description: "Date selection interfaces." },
  { name: "Fluid Card", slug: "fluid-card", symbol: "FC", description: "Refractive fluid glass containers." },
  { name: "Date Picker", slug: "date-picker", symbol: "DP", description: "Calendar popover selection." },
  { name: "Carousel", slug: "carousel", symbol: "CR", description: "Scrollable content collections." },
  { name: "Line Chart", slug: "line-chart", symbol: "LC", description: "Interactive data visualization." },
  { name: "Checkbox", slug: "checkbox", symbol: "CK", description: "Boolean selection controls." },
  { name: "Collapsible", slug: "collapsible", symbol: "CL", description: "Progressively disclosed content." },
  { name: "Command Menu", slug: "command-menu", symbol: "CM", description: "Keyboard-driven commands." },
  { name: "Context Menu", slug: "context-menu", symbol: "CX", description: "Contextual action menus." },
  { name: "Dialog", slug: "dialog", symbol: "DG", description: "Focused modal experiences." },
  { name: "Drawer", slug: "drawer", symbol: "DR", description: "Sliding contextual panels." },
  { name: "Dropdown Menu", slug: "dropdown-menu", symbol: "DM", description: "Menus for grouped actions." },
  { name: "Field Label", slug: "field-label", symbol: "FL", description: "Accessible form labels." },
  { name: "Input Group", slug: "input-group", symbol: "IG", description: "Connected input controls." },
  { name: "Input Number", slug: "input-number", symbol: "IN", description: "Numeric input controls." },
  { name: "Input OTP", slug: "input-otp", symbol: "OT", description: "One-time password fields." },
  { name: "Marquee", slug: "marquee", symbol: "MQ", description: "Continuously moving content." },
  { name: "Navigation Menu", slug: "navigation-menu", symbol: "NM", description: "Application navigation patterns." },
  { name: "Pagination", slug: "pagination", symbol: "PG", description: "Navigation through page sets." },
  { name: "Password", slug: "password", symbol: "PW", description: "Secure password inputs." },
  { name: "Progress", slug: "progress", symbol: "PR", description: "Task completion indicators." },
  { name: "Provider", slug: "provider", symbol: "PV", description: "Shared application context." },
  { name: "Range Slider", slug: "range-slider", symbol: "RS", description: "Numeric range selection." },
  { name: "Rating", slug: "rating", symbol: "RT", description: "Score and preference inputs." },
  { name: "Resizable", slug: "resizable", symbol: "RZ", description: "Adjustable layout panels." },
  { name: "Scroll Area", slug: "scroll-area", symbol: "SA", description: "Styled scrolling regions." },
  { name: "Select", slug: "select", symbol: "SE", description: "Selection from available options." },
  { name: "Separator", slug: "separator", symbol: "SP", description: "Visual content divisions." },
  { name: "Sheet", slug: "sheet", symbol: "SH", description: "Side-panel overlays." },
  { name: "Sidebar", slug: "sidebar", symbol: "SB", description: "Application side navigation." },
  { name: "Skeleton", slug: "skeleton", symbol: "SK", description: "Loading placeholders." },
  { name: "Spinner", slug: "spinner", symbol: "SR", description: "Animated loading feedback." },
  { name: "Switch", slug: "switch", symbol: "SW", description: "Immediate setting toggles." },
  { name: "Text Area", slug: "text-area", symbol: "TA", description: "Multi-line text input." },
  { name: "Theme", slug: "theme", symbol: "TH", description: "Light and dark appearance." },
  { name: "Timeline", slug: "timeline", symbol: "TL", description: "Chronological information." },
  { name: "Toast", slug: "toast", symbol: "TS", description: "Temporary notifications." },
  { name: "Toggle", slug: "toggle", symbol: "TG", description: "Two-state controls." },
  { name: "Tooltip", slug: "tooltip", symbol: "TP", description: "Short contextual guidance." },
  { name: "Tree View", slug: "tree-view", symbol: "TV", description: "Hierarchical navigation." },
  { name: "Typography", slug: "typography", symbol: "TY", description: "Consistent text styles." },
];

export const componentCategories: ComponentCategory[] = [
  {
    number: "01",
    title: "Foundations",
    description: "Core visual building blocks for consistent interfaces.",
    slugs: ["button", "fluid-card", "badge", "avatar", "typography", "theme"],
  },
  {
    number: "02",
    title: "Inputs",
    description: "Controls for collecting, validating and changing values.",
    slugs: ["checkbox", "date-picker", "input-group", "input-number", "input-otp", "range-slider"],
  },
  {
    number: "03",
    title: "Navigation",
    description: "Patterns that help users move through an application.",
    slugs: ["command-menu", "dropdown-menu", "navigation-menu", "pagination", "sidebar", "tree-view"],
  },
  {
    number: "04",
    title: "Overlays & Feedback",
    description: "Focused content, status and application feedback.",
    slugs: ["alert", "dialog", "drawer", "progress", "toast", "tooltip"],
  },
  {
    number: "05",
    title: "Layout & Display",
    description: "Flexible ways to organize and present information.",
    slugs: ["accordion", "carousel", "line-chart", "marquee", "resizable", "scroll-area"],
  },
];

export function getComponentsBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => homeComponents.find((item) => item.slug === slug))
    .filter((item): item is HomeComponent => Boolean(item));
}
