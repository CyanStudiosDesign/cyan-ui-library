import type { ComponentMeta } from "@/registry/types";

const importCode = `import { Search } from "@/components/ui/search";`;
const exampleCode = `<Search
  placeholder="Search components..."
  onValueChange={(value) => console.log(value)}
/>`;

export const searchMeta: ComponentMeta = {
  slug: "search",
  title: "Search",
  category: "inputs",
  isNew: true,
  description:
    "A single-object morphing search button that compresses on press and springs open into a pill search field with subtle magnetic lean.",
  installation: { command: "cyan ui search" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "give",
        label: "Magnetic Give",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 5,
      },
      {
        type: "range",
        name: "spring",
        label: "Springiness",
        defaultValue: 20,
        min: 0,
        max: 100,
        step: 5,
      },
      {
        type: "range",
        name: "width",
        label: "Open Width (px)",
        defaultValue: 260,
        min: 180,
        max: 380,
        step: 10,
      },
      {
        type: "range",
        name: "corner",
        label: "Corner Radius (px)",
        defaultValue: 24,
        min: 8,
        max: 24,
        step: 2,
      },
    ],
    code: (values, imports) => {
      const give = Number(values.give ?? 50);
      const spring = Number(values.spring ?? 20);
      const width = Number(values.width ?? 260);
      const corner = Number(values.corner ?? 24);
      return `${imports}

<Search
  give={${give}}
  spring={${spring}}
  width={${width}}
  corner={${corner}}
  placeholder="Search..."
/>`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode },
  ],
  props: [
    { name: "value", type: "string", defaultValue: "-", description: "Controlled search query value." },
    { name: "defaultValue", type: "string", defaultValue: '""', description: "Initial search query for uncontrolled usage." },
    { name: "onValueChange", type: "(value: string) => void", defaultValue: "-", description: "Callback fired when the query changes." },
    { name: "placeholder", type: "string", defaultValue: '"Search"', description: "Placeholder text shown when expanded." },
    { name: "give", type: "number", defaultValue: "50", description: "How far the closed circle leans toward the cursor (0–100)." },
    { name: "spring", type: "number", defaultValue: "20", description: "How snappy the width spring settles (0–100)." },
    { name: "width", type: "number", defaultValue: "260", description: "Expanded field width in pixels." },
    { name: "corner", type: "number", defaultValue: "24", description: "Corner radius of the search pill in pixels (0–24)." },
  ],
};
