import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export default function SelectDemo() {
  return (
    <Select title="Select your favorite snack">
      <SelectGroup title="Fruits">
        <SelectItem>Apple</SelectItem>
        <SelectItem>Mango</SelectItem>
        <SelectItem>Banana</SelectItem>
      </SelectGroup>
      <SelectGroup title="Veggies" showDivider={false}>
        <SelectItem>Carrot</SelectItem>
        <SelectItem>Broccoli</SelectItem>
      </SelectGroup>
    </Select>
  );
}`;

export const selectDoc: ComponentDoc = {
  slug: "select",
  title: "Select",
  description:
    "A clean selection box dropdown menu built with modular components. It automatically routes choices back to the parent container when an options row is clicked.",

  installation: {
    command: "cyan add select",
    manual: [
      "Copy the select root, select-group, and select-item files directly into your local components/ui directory.",
      "Verify lucide-react is installed in your setup to support your chevron dropdown arrow animations.",
    ],
  },

  usage: {
    importCode: `import { Select, SelectGroup, SelectItem } from "@/components/ui/select";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Select",
    children: [
      {
        name: "SelectGroup",
        children: [
          { name: "SelectItem" },
          { name: "SelectItem" },
        ],
      },
      { name: "SelectItem" },
    ],
  },

  examples: [
    {
      id: "select-default",
      title: "Default Snacks Picker",
      description: "Standard dropdown selection layout featuring section grouping thresholds for food categories.",
      previewKey: "select-default",
      code: `import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export default function SelectDefaultDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Select title="Select your favorite snack">
        <SelectGroup title="Fruits" showDivider={true}>
          <SelectItem>Apple</SelectItem>
          <SelectItem>Mango</SelectItem>
          <SelectItem>Banana</SelectItem>
        </SelectGroup>

        <SelectGroup title="Veggies" showDivider={false}>
          <SelectItem>Carrot</SelectItem>
          <SelectItem>Broccoli</SelectItem>
        </SelectGroup>
      </Select>
    </div>
  );
}`,
    },
    {
      id: "select-countries",
      title: "Geographical Regional Picker",
      description: "An organizational layout isolating countries into distinct continental sub-groups using explicit horizontal boundary lines.",
      previewKey: "select-countries",
      code: `import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export default function SelectCountriesDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Select title="Select a country">
        <SelectGroup title="Asia" showDivider={true}>
          <SelectItem>India</SelectItem>
          <SelectItem>Japan</SelectItem>
          <SelectItem>Singapore</SelectItem>
        </SelectGroup>

        <SelectGroup title="Europe" showDivider={false}>
          <SelectItem>Germany</SelectItem>
          <SelectItem>France</SelectItem>
          <SelectItem>Italy</SelectItem>
        </SelectGroup>
      </Select>
    </div>
  );
}`,
    },
    {
      id: "select-frameworks",
      title: "Engineering Stack Selector",
      description: "A developer-focused menu sorting architecture pipelines into frontend frameworks and backend runtimes.",
      previewKey: "select-frameworks",
      code: `import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export default function SelectFrameworksDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Select title="Choose a framework">
        <SelectGroup title="Frontend" showDivider={true}>
          <SelectItem>React</SelectItem>
          <SelectItem>Vue</SelectItem>
          <SelectItem>Angular</SelectItem>
        </SelectGroup>

        <SelectGroup title="Backend" showDivider={false}>
          <SelectItem>Spring Boot</SelectItem>
          <SelectItem>Express</SelectItem>
          <SelectItem>Laravel</SelectItem>
        </SelectGroup>
      </Select>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "title",
      type: "string",
      description: "The initial placeholder string written inside the box trigger button before any choice has been highlighted.",
    },
    {
      name: "value",
      type: "string",
      description: "Controls the selected option.",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "Receives the new option value.",
    },
    {
      name: "pressAnimation",
      type: "boolean",
      defaultValue: "true",
      description: "Squishes the trigger on press and lets it rebound on release. Pass false to turn it off.",
    },
    {
      name: "id",
      type: "string",
      description: "ID of the trigger, for associating an external label.",
    },
    {
      name: "SelectItem.value",
      type: "string",
      defaultValue: "Item text",
      description: "The value returned when the item is selected.",
    },
    {
      name: "SelectGroup.title",
      type: "string",
      description: "The category header title text drawn in tiny capital letters to group and describe a nested sub-cluster of choices.",
    },
    {
      name: "SelectGroup.showDivider",
      type: "boolean",
      defaultValue: "false",
      description: "When turned on, draws a thin horizontal divider line underneath that specific section block to separate it from following rows.",
    },
  ],
};
