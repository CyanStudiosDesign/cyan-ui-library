import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import * as React from "react";
import Pagination from "@/components/ui/pagination/Pagination";

export default function PaginationDemo() {
  const [currentPage, setCurrentPage] = React.useState(1);
  return (
    <div className="flex w-full justify-center mx-auto">
      <Pagination 
        currentPage={currentPage} 
        totalPages={10} 
        onPageChange={setCurrentPage} 
      />
    </div>
  );
}`;

export const paginationDoc: ComponentDoc = {
  slug: "pagination",
  title: "Pagination",
  description:
    "A clean row of navigation buttons that lists page numbers alongside previous and next selectors, allowing users to browse through large sets of data across multiple pages easily.",

  installation: {
    command: "cyan add pagination",
    manual: [
      "Copy the pagination core sub-files directly into your local components/ui/pagination directory.",
      "Ensure you verify that your core surface color mappings support selective high-emphasis active button variations cleanly.",
    ],
  },

  usage: {
    importCode: `import Pagination from "@/components/ui/pagination/Pagination";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "pagination-default",
      title: "Default Navigation Layout",
      description: "Standard page layout tracking dead-center row alignments across a 10-page dataset.",
      previewKey: "pagination-default",
      code: `import * as React from "react";
import Pagination from "@/components/ui/pagination/Pagination";

export default function PaginationDefaultDemo() {
  const [currentPage, setCurrentPage] = React.useState(1);

  return (
    <div className="flex w-full justify-center mx-auto">
      <Pagination
        currentPage={currentPage}
        totalPages={10}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}`,
    },
    {
      id: "pagination-small",
      title: "Compact Dataset Sizing",
      description: "An enclosed layout displaying a truncated 5-page setup paired with instructional status titles.",
      previewKey: "pagination-small",
      code: `import * as React from "react";
import Pagination from "@/components/ui/pagination/Pagination";

export default function PaginationSmallDemo() {
  const [currentPage, setCurrentPage] = React.useState(3);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex flex-col items-center gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs text-fg-muted font-medium">
          Viewing page {currentPage} of 5
        </span>

        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}`,
    },
    
  ],

  props: [
    {
      name: "currentPage",
      type: "number",
      description: "The number of the page that is currently active and highlighted on the screen.",
    },
    {
      name: "totalPages",
      type: "number",
      description: "The total count of available pages. This decides how many button blocks are created in the row.",
    },
    {
      name: "onPageChange",
      type: "(page: number) => void",
      description: "A callback function triggered whenever a user clicks on any page number or navigation arrow, passing up the selected new page index.",
    },
  ],
};