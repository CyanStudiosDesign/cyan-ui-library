import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Select title="Select your favorite snack">
  <SelectGroup title="Fruits">
    <SelectItem>Apple</SelectItem>
    <SelectItem>Mango</SelectItem>
    <SelectItem>Banana</SelectItem>
  </SelectGroup>
  <SelectGroup title="Veggies" showDivider={false}>
    <SelectItem>Carrot</SelectItem>
    <SelectItem>Broccoli</SelectItem>
  </SelectGroup>
</Select>`;

export const selectDoc: ComponentDoc = {
  slug: "select",
  title: "Select",
  description:
    "A composable dropdown select system that propagates callback dispatchers downward to nested option items using declarative cloneElement rendering trees.",

  installation: {
    command: "cyan add select",
    manual: [
      "Copy the select root, select-group, and select-item files into your components/ui directory.",
      "Verify lucide-react is installed to support your chevron toggle animations.",
    ],
  },

  usage: {
    importCode: `import { Select, SelectGroup, SelectItem } from "@/components/ui/select";`,
    exampleCode: defaultExampleCode,
  },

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
      id: "grouped-options",
      title: "Grouped Categorization",
      description: "Demonstrates compound hierarchy grouping. Renders labeled category headers separated by structural dividers to partition complex select structures cleanly.",
      previewKey: "select-grouped",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "title",
      type: "string",
      description: "The initial placeholder string title visible in the select button trigger before a option item has been chosen.",
    },
    {
      name: "SelectGroup.title",
      type: "string",
      description: "The non-interactive header segment title copy used to categorize a cluster of inner option items.",
    },
    {
      name: "SelectGroup.showDivider",
      type: "boolean",
      defaultValue: "true",
      description: "Controls the rendering of a bottom border under the option group block to visually decouple it from adjoining lists.",
    },
  ],
};