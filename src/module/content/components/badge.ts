import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import {
  Archive,
  Check,
  Circle,
  ClipboardList,
  Minus,
  Plus,
  X,
} from "lucide-react";
import Badge from "@/components/ui/badge/Badge";

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge variant="info" icon={<Circle className="size-3" />}>
        In progress
      </Badge>
      <Badge variant="info" severity="outline" icon={<Plus className="size-3" />}>
        To-do
      </Badge>
      <Badge variant="warning" icon={<ClipboardList className="size-3" />}>
        In Review
      </Badge>
      <Badge variant="success" icon={<Check className="size-3" />}>
        Done
      </Badge>
      <Badge variant="error" icon={<Minus className="size-3" />}>
        Not Started
      </Badge>
      <Badge variant="error" severity="outline" icon={<X className="size-3" />}>
        Blocked
      </Badge>
      <Badge variant="neutral" severity="solid" icon={<Archive className="size-3" />}>
        Archived
      </Badge>
    </div>
  );
}`;

export const badgeDoc: ComponentDoc = {
  slug: "badge",
  title: "Badge",
  description:
    "A small, compact label used to highlight statuses, tag items into categories, or show count updates at a quick glance.",

  installation: {
    command: "cyan add badge",
    manual: [
      "Copy the badge component file into your local components/ui directory.",
      "Make sure your global CSS exposes the design system color tokens used by the badge variants.",
    ],
  },

  usage: {
    importCode: `import Badge from "@/components/ui/badge/Badge";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "semantic-and-severities",
      title: "Color Meanings and Style Weights",
      description: "A showcase grouping basic background colors next to their style variations (Solid fills, Subtle backgrounds, or clean Outlines).",
      previewKey: "badge-colors-styles",
      code: `import Badge from "@/components/ui/badge/Badge";

export default function BadgeStylesGroup() {
  return (
    <div className="flex flex-col gap-6">
      {/* Category 1: Context Meanings (Default Subtle) */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Context Types</span>
        <div className="flex flex-wrap gap-2">
          <Badge variant="neutral">Gray Info</Badge>
          <Badge variant="info">Announcement</Badge>
          <Badge variant="success">Completed</Badge>
          <Badge variant="warning">Action Needed</Badge>
          <Badge variant="error">System Error</Badge>
        </div>
      </div>

      {/* Category 2: Styling Fills (Using Success Color as Example) */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Style Choices</span>
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" severity="solid">High Impact (Solid)</Badge>
          <Badge variant="success" severity="subtle">Standard (Subtle)</Badge>
          <Badge variant="success" severity="outline">Minimalist (Outline)</Badge>
        </div>
      </div>
    </div>
  );
}`,
    },
    {
      id: "sizes-and-states",
      title: "Sizing Options and Disabled State",
      description: "Bundled examples illustrating the small, medium, large, and extra-large layouts alongside the grayed-out locked view.",
      previewKey: "badge-sizes-states",
      code: `import Badge from "@/components/ui/badge/Badge";

export default function BadgeSizesGroup() {
  return (
    <div className="flex flex-col gap-6">
      {/* Category 1: Scaling Sizes */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Available Sizes</span>
        <div className="flex items-center flex-wrap gap-2">
          <Badge size="sm" variant="info">Small (sm)</Badge>
          <Badge size="md" variant="info">Medium (md)</Badge>
          <Badge size="lg" variant="info">Large (lg)</Badge>
          <Badge size="xl" variant="info">Extra Large (xl)</Badge>
        </div>
      </div>

      {/* Category 2: Turned Off / Deactivated */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Deactivated Label</span>
        <div>
          <Badge disabled variant="success">Unavailable Tab</Badge>
        </div>
      </div>
    </div>
  );
}`,
    },
    {
      id: "icon-layouts",
      title: "Icons and Loading Indicators",
      description: "Shows how to tuck inside third-party graphical icons on either the left or right side, or inject custom animation loading spinners.",
      previewKey: "badge-icons-loaders",
      code: `import Badge from "@/components/ui/badge/Badge";

export default function BadgeIconsGroup() {
  return (
    <div className="flex flex-col gap-6">
      {/* Category 1: Left and Right Placements */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Icon Side Placement</span>
        <div className="flex flex-wrap gap-3">
          {/* Icon on Left Side */}
          <Badge 
            variant="success" 
            severity="subtle"
            icon={
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            }
          >
            Verified Profile
          </Badge>

          {/* Icon on Right Side */}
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
            View More
          </Badge>
        </div>
      </div>

      {/* Category 2: Interactive Loading Spinners */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Processing Animation</span>
        <div>
          <Badge
            variant="warning"
            size="md"
            className="bg-warning-subtle text-warning-strong border border-warning/20 font-semibold"
            icon={
              <div className="size-3.5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
            }
          >
            Syncing Records...
          </Badge>
        </div>
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"neutral" | "info" | "success" | "warning" | "error"',
      defaultValue: '"neutral"',
      description:
        "Selects the color theme to reflect the status meaning (e.g., green for positive success, red for an alert error).",
    },
    {
      name: "severity",
      type: '"solid" | "subtle" | "outline"',
      defaultValue: '"subtle"',
      description:
        "Controls the overall visual depth. Switch between full dark backgrounds, light pastel tones, or empty framed outlines.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description:
        "Changes the height, width padding spaces, and font sizing of the label container.",
    },
    {
      name: "icon",
      type: "React.ReactNode",
      description:
        "Accepts a graphic image asset or custom SVG illustration to be rendered right beside your text label.",
    },
    {
      name: "iconPosition",
      type: '"left" | "right"',
      defaultValue: '"left"',
      description:
        "Chooses which side of the text label the icon asset should sit on.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Turns the tag gray and switches off any hovering response or click properties.",
    },
  ],
};
