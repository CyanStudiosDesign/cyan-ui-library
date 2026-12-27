import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { TooltipGroup, TooltipGroupItem } from "@/components/ui/tooltip-group";
import { Bold, Italic, Underline } from "lucide-react";

export default function TooltipGroupDemo() {
  return (
    <TooltipGroup className="gap-1.5 rounded-xl border border-border bg-surface p-1.5">
      <TooltipGroupItem tooltipText="Bold">
        <button className="p-2"><Bold className="w-4 h-4" /></button>
      </TooltipGroupItem>
      <TooltipGroupItem tooltipText="Italic">
        <button className="p-2"><Italic className="w-4 h-4" /></button>
      </TooltipGroupItem>
      <TooltipGroupItem tooltipText="Underline">
        <button className="p-2"><Underline className="w-4 h-4" /></button>
      </TooltipGroupItem>
    </TooltipGroup>
  );
}`;

export const tooltipGroupMeta: ComponentMeta = {
  slug: "tooltip-group",
  title: "Tooltip Group",
  category: "feedback",
  description:
    "Shared tooltip container where adjacent triggers share a single floating tooltip bubble that glides and sways smoothly between items.",
  installation: {
    command: "cyan ui tooltip-group",
  },
  dependencies: {
    packages: ["clsx", "lucide-react", "tailwind-merge"],
  },
  usage: {
    importCode: `import { TooltipGroup, TooltipGroupItem } from "@/components/ui/tooltip-group";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "position",
        label: "Position",
        defaultValue: "top",
        options: [
          ["top", "Top"],
          ["bottom", "Bottom"],
          ["left", "Left"],
          ["right", "Right"],
        ],
      },
      {
        type: "boolean",
        name: "sway",
        label: "Velocity Sway",
        defaultValue: true,
      },
      {
        type: "range",
        name: "gap",
        label: "Gap (px)",
        defaultValue: 10,
        min: 4,
        max: 24,
        step: 2,
      },
    ],
    code: (values, importCode) => {
      const props = [
        values.position && values.position !== "top" ? `position="${values.position}"` : "",
        values.sway === "false" ? "sway={false}" : "",
        values.gap && values.gap !== "10" ? `gap={${values.gap}}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<TooltipGroup${props ? ` ${props}` : ""} className="gap-1.5 rounded-xl border border-border bg-surface p-1.5">\n  <TooltipGroupItem tooltipText="Bold"><button>Bold</button></TooltipGroupItem>\n  <TooltipGroupItem tooltipText="Italic"><button>Italic</button></TooltipGroupItem>\n  <TooltipGroupItem tooltipText="Underline"><button>Underline</button></TooltipGroupItem>\n</TooltipGroup>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Shared Swaying Tooltip",
      description: "Moving across adjacent buttons glides and tilts a single shared tooltip.",
      demo: "DefaultPreview",
      code: defaultExampleCode,
    },
  ],
  props: [
    { name: "position", type: '"top" | "bottom" | "left" | "right"', defaultValue: '"top"', description: "Side of the active trigger where the shared tooltip appears." },
    { name: "sway", type: "boolean", defaultValue: "true", description: "Adds velocity-based tilt/sway as the tooltip glides between triggers." },
    { name: "gap", type: "number", defaultValue: "10", description: "Distance in pixels between the trigger and shared tooltip." },
    { name: "className", type: "string", defaultValue: "undefined", description: "Classes forwarded to the group container." },
  ],
};
