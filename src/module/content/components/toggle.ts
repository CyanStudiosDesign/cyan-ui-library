import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-md mx-auto">
  <ToggleChip ariaLabel="Filter Technology" label="Technology" defaultChecked />
  <ToggleChip ariaLabel="Filter Finance" label="Finance" />
  <ToggleChip ariaLabel="Filter Healthcare" label="Healthcare" disabled />
  <ToggleChip ariaLabel="Filter Education" label="Education" />
</div>`;

const controlledGroupCode = `const ControlledChipGroup = () => {
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>(["tech"]);

  const handleChipChange = (id: string, isChecked: boolean) => {
    setSelectedFilters((prev) =>
      isChecked ? [...prev, id] : prev.filter((item) => item !== id)
    );
  };

  return (
    <div className="flex flex-col gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-md mx-auto">
      <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">Active Categories</span>
      <div className="flex flex-wrap gap-2">
        <ToggleChip 
          ariaLabel="Technology Filter" 
          label="Tech" 
          defaultChecked={selectedFilters.includes("tech")}
          onChange={(checked) => handleChipChange("tech", checked)} 
        />
        <ToggleChip 
          ariaLabel="Design Filter" 
          label="Design" 
          defaultChecked={selectedFilters.includes("design")}
          onChange={(checked) => handleChipChange("design", checked)} 
        />
        <ToggleChip 
          ariaLabel="Marketing Filter" 
          label="Marketing" 
          defaultChecked={selectedFilters.includes("marketing")}
          onChange={(checked) => handleChipChange("marketing", checked)} 
        />
      </div>
    </div>
  );
};`;

export const toggleChipDoc: ComponentDoc = {
  slug: "toggle-chip",
  title: "Toggle Chip",
  description:
    "An accessible interactive micro-button that wraps an underlying native checkbox input to manage independent filter parameters, tag groupings, or selection array updates.",

  installation: {
    command: "cyan add toggle-chip",
    manual: [
      "Copy the toggle-chip primitive component into your components/ui directory structure.",
      "Verify that your theme styles specify custom token targets for bg-subtle, bg-disabled, and border-border.",
    ],
  },

  usage: {
    importCode: `import ToggleChip from "@/components/ui/toggle-chip";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "uncontrolled-row",
      title: "Isolated State Grid",
      description: "Renders an array of autonomous toggle pills, with each element encapsulating its own selection logic to minimize high-level template redraws.",
      previewKey: "chip-uncontrolled",
      code: defaultExampleCode,
    },
    {
      id: "controlled-matrix",
      title: "Parent Lifted State Hub",
      description: "Demonstrates query filter usage. Hooks multiple component callbacks into a core selection array state inside the parent module wrapper.",
      previewKey: "chip-controlled",
      code: controlledGroupCode,
    },
  ],

  props: [
    {
      name: "label",
      type: "string",
      description: "The primary structural text string rendered inside the chip container core layout.",
    },
    {
      name: "ariaLabel",
      type: "string",
      description: "Crucial for access compliance; explicitly maps descriptor labels onto the visually hidden screen-reader check input track.",
    },
    {
      name: "icon",
      type: "ReactElement",
      description: "An optional graphic node item mapped via React.cloneElement to inject sizing properties and active fill traits automatically.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "Adjusts container dimensions, internal item gaps, padding constraints, and vector asset sizes concurrently.",
    },
    {
      name: "variant",
      type: '"secondary" | "no_outline"',
      defaultValue: '"secondary"',
      description: "Dictates border outline visibility configurations across alternating state sweeps.",
    },
    {
      name: "defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "Establishes the initial boolean state initialization flag loaded during the mounting process loop.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Freezes event cascades, drops interactive pointer triggers, and shifts tokens onto gray muted variants.",
    },
    {
      name: "onChange",
      type: "(checked: boolean) => void",
      description: "Interceptor handler dispatched with the updated state boolean right as a click event clears validation checks.",
    },
  ],
};
