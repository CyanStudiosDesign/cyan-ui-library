"use client";

import Pagination from "@/components/ui/pagination/Pagination";
import * as React from "react";

export function PaginationDefaultPreview() {
  const [currentPage, setCurrentPage] = React.useState(1);

  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs text-fg-muted font-medium">
          Viewing dataset batch {currentPage} of 10
        </span>

        <Pagination
          currentPage={currentPage}
          totalPages={10}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}

export function PaginationSmallPreview() {
  const [currentPage, setCurrentPage] = React.useState(3);

  return (
    <div className="w-full max-w-md">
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
}

export function PaginationLargePreview() {
  const [currentPage, setCurrentPage] = React.useState(15);

  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs text-fg-muted font-medium">
          Viewing page {currentPage} of 50
        </span>

        <Pagination
          currentPage={currentPage}
          totalPages={50}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
