import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl max-w-sm shadow-sm mx-auto">
      <div className="space-y-1">
        <h4 className="text-sm font-medium text-fg">Cyan Core Pipeline</h4>
        <p className="text-xs text-fg-muted">An open-source interface rendering kit designed for developers.</p>
      </div>
      
      {/* Horizontal Separator Line */}
      <Separator variant="horizontal" />
      
      <div className="flex h-5 items-center gap-4 text-xs font-mono text-fg-subtle">
        <span>Docs</span>
        <Separator variant="vertical" />
        <span>Source Logs</span>
        <Separator variant="vertical" />
        <span>Sandbox</span>
      </div>
    </div>
  );
}`;

export const separatorDoc: ComponentDoc = {
  slug: "separator",
  title: "Separator",
  description:
    "A minimalist layout divider line used to split content blocks in rows or separate inline links side-by-side inside headers or menus.",

  installation: {
    command: "cyan add separator",
    manual: [
      "Copy the separator component file directly into your local components/ui directory.",
      "Verify that your global theme variables expose the default bg-border color utility token.",
    ],
  },

  usage: {
    importCode: `import { Separator } from "@/components/ui/separator";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "layout-dividers",
      title: "Display Alignment Orientations",
      description: "Bundled layouts displaying full-width horizontal division lines alongside small vertical divider pillars designed for navigation chains.",
      previewKey: "separator-variants",
      code: `import { Separator } from "@/components/ui/separator";

export default function SeparatorVariantsGroup() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
      {/* Category 1: Horizontal Content Splitter */}
      <div className="flex flex-col gap-2 p-4 bg-surface border border-border rounded-xl">
        <span className="text-xs font-semibold text-fg-muted">Horizontal Row Divider</span>
        <div className="text-sm py-1">Top Row Section</div>
        <Separator variant="horizontal" />
        <div className="text-sm py-1">Bottom Row Section</div>
      </div>

      {/* Category 2: Vertical Navigation Item Splitter */}
      <div className="flex flex-col gap-2 p-4 bg-surface border border-border rounded-xl">
        <span className="text-xs font-semibold text-fg-muted">Vertical Inline Link Dividers</span>
        <div className="flex h-5 items-center gap-4 text-sm text-fg-muted">
          <span>Feed</span>
          <Separator variant="vertical" />
          <span>Messages</span>
          <Separator variant="vertical" />
          <span>Settings</span>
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
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "Controls whether the divider draws a flat 1px horizontal line spanning the container width, or a straight vertical thin column pillar matching the container height.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Custom style definitions passed directly onto the underlying div tag wrapper layer using your cn() utility merge tool.",
    },
  ],
};