import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `const ControlledPaginationExample = () => {
  const [currentPage, setCurrentPage] = React.useState(1);
  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm w-full max-w-md mx-auto">
      <span className="text-xs text-fg-muted font-medium">Viewing dataset batch {currentPage} of 10</span>
      <Pagination 
        currentPage={currentPage} 
        totalPages={10} 
        onPageChange={setCurrentPage} 
      />
    </div>
  );
};`;

export const paginationDoc: ComponentDoc = {
  slug: "pagination",
  title: "Pagination",
  description:
    "A clean, index-mapped sequence list layout grouping dynamic numerical page triggers alongside automatic boundary checks for fluid database navigation loops.",

  installation: {
    command: "cyan add pagination",
    manual: [
      "Copy the pagination core sub-files into your components/ui/pagination directory.",
      "Ensure you verify that your core surface color mappings support selective high-emphasis active button variations cleanly.",
    ],
  },

  usage: {
    importCode: `import Pagination from "@/components/ui/pagination";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "dataset-pagination",
      title: "Controlled Index Row",
      description: "A standard navigation grid mapping sequential page index button triggers beside responsive forward and backward execution handlers.",
      previewKey: "pagination-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "currentPage",
      type: "number",
      description: "The live pointer index number identifying the active row state highlighted inside the document tree graphs.",
    },
    {
      name: "totalPages",
      type: "number",
      description: "The ceiling limitation index used to determine the sizing bound parameters of the rendered sequence grid matrix.",
    },
    {
      name: "onPageChange",
      type: "(page: number) => void",
      description: "State synchronization change hook fired with updated absolute coordinate indices when target cell tags register user clicks.",
    },
  ],
};