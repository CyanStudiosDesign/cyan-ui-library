import type { ComponentMeta } from "@/registry/types";

export const paginationMeta: ComponentMeta = {
  "slug": "pagination",
  "title": "Pagination",
  "category": "navigation",
  "gridSpan": "1x2",
  "description": "A clean row of navigation buttons that lists page numbers alongside previous and next selectors, allowing users to browse through large sets of data across multiple pages easily.",
  "installation": {
    "command": "cyan ui pagination",
    "manual": [
      "Copy the pagination core sub-files directly into your local components/ui/pagination directory.",
      "Ensure you verify that your core surface color mappings support selective high-emphasis active button variations cleanly."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Pagination } from \"@/components/ui/pagination\";",
    "exampleCode": "import * as React from \"react\";\nimport { Pagination } from \"@/components/ui/pagination\";\n\nexport default function PaginationDemo() {\n  const [currentPage, setCurrentPage] = React.useState(1);\n  return (\n    <div className=\"flex w-full justify-center mx-auto\">\n      <Pagination \n        currentPage={currentPage} \n        totalPages={10} \n        onPageChange={setCurrentPage} \n      />\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "pagination-default",
      "title": "Default Navigation Layout",
      "description": "Standard page layout tracking dead-center row alignments across a 10-page dataset.",
      "demo": "PaginationDefaultPreview",
      "code": "import * as React from \"react\";\nimport { Pagination } from \"@/components/ui/pagination\";\n\nexport default function PaginationDefaultDemo() {\n  const [currentPage, setCurrentPage] = React.useState(1);\n\n  return (\n    <div className=\"flex w-full justify-center mx-auto\">\n      <Pagination\n        currentPage={currentPage}\n        totalPages={10}\n        onPageChange={setCurrentPage}\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "pagination-small",
      "title": "Compact Dataset Sizing",
      "description": "An enclosed layout displaying a truncated 5-page setup paired with instructional status titles.",
      "demo": "PaginationSmallPreview",
      "code": "import * as React from \"react\";\nimport { Pagination } from \"@/components/ui/pagination\";\n\nexport default function PaginationSmallDemo() {\n  const [currentPage, setCurrentPage] = React.useState(3);\n\n  return (\n    <div className=\"w-full max-w-md mx-auto\">\n      <div className=\"flex flex-col items-center gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs text-fg-muted font-medium\">\n          Viewing page {currentPage} of 5\n        </span>\n\n        <Pagination\n          currentPage={currentPage}\n          totalPages={5}\n          onPageChange={setCurrentPage}\n        />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "currentPage",
      "type": "number",
      "description": "The number of the page that is currently active and highlighted on the screen."
    },
    {
      "name": "totalPages",
      "type": "number",
      "description": "The total count of available pages. This decides how many button blocks are created in the row."
    },
    {
      "name": "onPageChange",
      "type": "(page: number) => void",
      "description": "A callback function triggered whenever a user clicks on any page number or navigation arrow, passing up the selected new page index."
    }
  ]
};
