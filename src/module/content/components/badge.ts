import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex flex-wrap gap-2">
  <Badge variant="neutral">Neutral</Badge>
  <Badge variant="info">New Feature</Badge>
  <Badge variant="success">Active</Badge>
  <Badge variant="warning">Pending</Badge>
  <Badge variant="error">Failed</Badge>
</div>`;

const severityExampleCode = `<div className="flex flex-wrap gap-2">
  <Badge variant="success" severity="solid">Active</Badge>
  <Badge variant="success" severity="subtle">Active</Badge>
  <Badge variant="success" severity="outline">Active</Badge>
</div>`;

const iconCompositionExampleCode = `<div className="flex flex-wrap gap-3">
  {/* Left Icon (Lucide React Pattern) */}
  <Badge 
    variant="success" 
    severity="subtle"
    icon={
      <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    }
  >
    Verified
  </Badge>

  {/* Right Icon Layout */}
  <Badge 
    variant="info" 
    severity="outline"
    iconPosition="right"
    icon={
      <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
      </svg>
    }
  >
    Learn More
  </Badge>
</div>`;

const advancedSpinnerExampleCode = `<Badge
  variant="warning"
  size="md"
  className="bg-warning-subtle dark:bg-warning-subtle/30 text-warning-strong border border-warning/20 font-semibold shadow-sm"
  icon={
    <div className="size-3.5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
  }
>
  In Review
</Badge>`;

export const badgeDoc: ComponentDoc = {
  slug: "badge",
  title: "Badge",
  description:
    "A highly composable, variant-driven inline label component used to flag statuses, categorize elements, or display icon-supported structural metadata tags.",

  installation: {
    command: "cyan add badge",
    manual: [
      "Copy the badge component file into your components/ui directory.",
      "Ensure your utility theme system exports the semantic token matrices (e.g., bg-success-subtle, text-danger-strong).",
    ],
  },

  usage: {
    importCode: `import Badge from "@/components/ui/badge";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "semantic-variants",
      title: "Semantic Variants",
      description: "Maps specific visual colors to system statuses like generic metadata, completed states, warnings, errors, or announcements.",
      previewKey: "badge-semantic",
      code: defaultExampleCode,
    },
    {
      id: "visual-severities",
      title: "Visual Severities",
      description: "Separates semantic meaning from visual styling layer depth, using solid fills for high emphasis, subtle blocks for dashboards, or minimal outlines.",
      previewKey: "badge-severities",
      code: severityExampleCode,
    },
    {
      id: "icon-positioning",
      title: "Icon Composition",
      description: "Demonstrates third-party icon engine injection via generic composition slots with flexible left or right placement settings.",
      previewKey: "badge-icons",
      code: iconCompositionExampleCode,
    },
    {
      id: "spinner-integration",
      title: "Spinner Integration",
      description: "An advanced design-system use case showing a warning-state badge overlaid with a spinning contextual loading micro-indicator.",
      previewKey: "badge-spinner",
      code: advancedSpinnerExampleCode,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"neutral" | "info" | "success" | "warning" | "error"',
      defaultValue: '"neutral"',
      description: "Sets the contextual background color family token and matching font visibility states.",
    },
    {
      name: "severity",
      type: '"solid" | "subtle" | "outline"',
      defaultValue: '"subtle"',
      description: "Determines structural visual weight by altering solid backdrops against soft color fills or transparent border skins.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description: "Scales element typographic bounds, baseline spacing gutters, and target padding blocks.",
    },
    {
      name: "icon",
      type: "React.ReactNode",
      description: "Accepts any custom graphic node layer, SVG matrix, or asset node package injected beside the label text via layout composition.",
    },
    {
      name: "iconPosition",
      type: '"left" | "right"',
      defaultValue: '"left"',
      description: "Flips the structural alignment flow direction axis side for the accompanying icon element.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Applies gray opacity layer styling filters and completely strips away underlying hover interaction events.",
    },
  ],
};