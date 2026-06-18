import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import ToggleChip from "@/components/ui/toggle/Toggle";

export default function ToggleChipDemo() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center">
        <ToggleChip
          ariaLabel="Filter Technology"
          label="Technology"
          icon={<Cpu className="w-4 h-4" />}
          defaultChecked
        />
      </div>
    </div>
  );
}`;

export const toggleChipDoc: ComponentDoc = {
  slug: "toggle-chip",
  title: "Toggle Chip",
  description:
    "A compact button tag that flips between selected and unselected states, ideal for building dashboard filter rows, categories, or tag selection metrics.",

  installation: {
    command: "cyan add toggle-chip",
    manual: [
      "Copy the toggle-chip component file directly into your local components/ui directory.",
      "Verify your Tailwind preset variables map your semantic canvas background and text tokens cleanly.",
    ],
  },

  usage: {
    importCode: `import ToggleChip from "@/components/ui/toggle/Toggle";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "toggle-chip-default",
      title: "Default Category Selection Filter",
      description: "Standard category rows testing predefined selections alongside locked disabled choice formats.",
      previewKey: "toggle-chip-default",
      code: `import ToggleChip from "@/components/ui/toggle/Toggle";
import { Cpu, Briefcase, HeartPulse, GraduationCap } from "lucide-react";

export default function ToggleChipDefaultDemo() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center">
        <ToggleChip
          ariaLabel="Filter Technology"
          label="Technology"
          icon={<Cpu className="w-4 h-4" />}
          defaultChecked
        />

        <ToggleChip
          ariaLabel="Filter Finance"
          label="Finance"
          icon={<Briefcase className="w-4 h-4" />}
        />

        <ToggleChip
          ariaLabel="Filter Healthcare"
          label="Healthcare"
          icon={<HeartPulse className="w-4 h-4" />}
          disabled
        />

        <ToggleChip
          ariaLabel="Filter Education"
          label="Education"
          icon={<GraduationCap className="w-4 h-4" />}
        />
      </div>
    </div>
  );
}`,
    },
    {
      id: "toggle-chip-controlled",
      title: "State-Driven Active Categories",
      description: "A completely controlled array matrix binding selection pipelines to shared state-handling hook rules.",
      previewKey: "toggle-chip-controlled",
      code: `import * as React from "react";
import ToggleChip from "@/components/ui/toggle/Toggle";
import { Cpu, Palette, Megaphone } from "lucide-react";

export default function ToggleChipControlledDemo() {
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>(["tech"]);

  const handleChipChange = (id: string, isChecked: boolean) => {
    setSelectedFilters((prev) =>
      isChecked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="flex flex-col gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm items-center">
        <span className="text-xs text-center font-semibold text-fg-muted uppercase tracking-wider">
          Active Categories
        </span>

        <div className="flex flex-wrap gap-2 justify-center">
          <ToggleChip
            ariaLabel="Technology Filter"
            icon={<Cpu className="w-4 h-4" />}
            defaultChecked={selectedFilters.includes("tech")}
            onChange={(checked) => handleChipChange("tech", checked)}
          />

          <ToggleChip
            ariaLabel="Design Filter"
            icon={<Palette className="w-4 h-4" />}
            defaultChecked={selectedFilters.includes("design")}
            onChange={(checked) => handleChipChange("design", checked)}
          />

          <ToggleChip
            ariaLabel="Marketing Filter"
            icon={<Megaphone className="w-4 h-4" />}
            defaultChecked={selectedFilters.includes("marketing")}
            onChange={(checked) => handleChipChange("marketing", checked)}
          />
        </div>
      </div>
    </div>
  );
}`,
    },
    
  ],

  props: [
    {
      name: "ariaLabel",
      type: "string",
      description: "The accessibility label announced by screen reader programs describing the choice target.",
    },
    {
      name: "label",
      type: "string",
      description: "The descriptive text string shown inside the chip boundary layer.",
    },
    {
      name: "icon",
      type: "ReactElement",
      description: "An optional vector icon element passed into the chip layout, automatically tinted and scaled according to selection state.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "Controls the structural padding size, font scales, and inside icon dimensions of the chip element.",
    },
    {
      name: "variant",
      type: '"secondary" | "no_outline"',
      defaultValue: '"secondary"',
      description: "Alters the border design rules, switching between a distinct structural frame outline or a modern flat look.",
    },
    {
      name: "defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "Determines whether the pill or chip starts out pre-selected when initialized on the page.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Locks out toggle clicks, turns down opacity weight, and drops background layout visibility to highlight inactive choices.",
    },
    {
      name: "onChange",
      type: "(checked: boolean) => void",
      description: "A callback execution function triggered immediately when a user toggles the selection state, returning the updated boolean flag.",
    },
  ],
};