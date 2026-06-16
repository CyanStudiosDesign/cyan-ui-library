"use client";

import Pagination from "@/components/ui/pagination/Pagination";
import * as React from "react";

export function PaginationDefaultPreview() {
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
}

export function PaginationSmallPreview() {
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
}

export function PaginationLargePreview() {
  const [currentPage, setCurrentPage] = React.useState(15);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex flex-col items-center gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs text-fg-muted font-medium">
          Viewing page {currentPage} of 50
        </span>

        {/* Forces nested button arrays to wrap instead of pushing boundaries */}
        <div className="flex flex-wrap justify-center gap-1 w-full">
          <Pagination
            currentPage={currentPage}
            totalPages={50}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function PaginationStatesPreview() {
  const [page1, setPage1] = React.useState(1);
  const [page2, setPage2] = React.useState(3);

  return (
    <div className="flex flex-col gap-8 w-full max-w-md mx-auto">
      {/* Category 1: Standard First Page State (Prev button is automatically disabled) */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">First Page Boundaries</span>
        <Pagination currentPage={page1} totalPages={5} onPageChange={setPage1} />
      </div>

      {/* Category 2: Middle Page State (Both directional arrows are clickable and active) */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Active Mid-Stream Navigation</span>
        <Pagination currentPage={page2} totalPages={5} onPageChange={setPage2} />
      </div>
    </div>
  );
}