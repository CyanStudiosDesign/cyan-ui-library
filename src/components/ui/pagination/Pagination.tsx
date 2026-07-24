import PaginationButton from "./PaginationButton";
import PaginationPrevious from "./PaginationPrevious";
import PaginationNext from "./PaginationNext";
import { cn } from "@/lib/cn";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  className?: string;
  ariaLabel?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  boundaryCount = 1,
  className,
  ariaLabel = "Pagination",
}: PaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = clampPage(currentPage, safeTotalPages);
  const items = getPaginationItems({
    currentPage: safeCurrentPage,
    totalPages: safeTotalPages,
    siblingCount,
    boundaryCount,
  });

  const goToPage = (page: number) => {
    const nextPage = clampPage(page, safeTotalPages);
    if (nextPage !== safeCurrentPage) {
      onPageChange(nextPage);
    }
  };

  return (
    <nav aria-label={ariaLabel} className={cn("flex items-center gap-1", className)}>
      <PaginationPrevious
        disabled={safeCurrentPage === 1}
        onClick={() => goToPage(safeCurrentPage - 1)}
      />

      <div className="flex items-center gap-1">
        {items.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="flex h-9 min-w-9 items-center justify-center text-sm text-fg-muted"
            >
              ...
            </span>
          ) : (
            <PaginationButton
              key={item}
              page={item}
              isActive={safeCurrentPage === item}
              onClick={() => goToPage(item)}
            />
          ),
        )}
      </div>

      <PaginationNext
        disabled={safeCurrentPage === safeTotalPages}
        onClick={() => goToPage(safeCurrentPage + 1)}
      />
    </nav>
  );
}

type PaginationItem = number | "ellipsis";

function getPaginationItems({
  currentPage,
  totalPages,
  siblingCount,
  boundaryCount,
}: {
  currentPage: number;
  totalPages: number;
  siblingCount: number;
  boundaryCount: number;
}): PaginationItem[] {
  const totalVisible = boundaryCount * 2 + siblingCount * 2 + 3;

  if (totalPages <= totalVisible) {
    return range(1, totalPages);
  }

  const startPages = range(1, boundaryCount);
  const endPages = range(totalPages - boundaryCount + 1, totalPages);
  const siblingStart = Math.max(
    Math.min(
      currentPage - siblingCount,
      totalPages - boundaryCount - siblingCount * 2 - 1,
    ),
    boundaryCount + 2,
  );
  const siblingEnd = Math.min(
    Math.max(currentPage + siblingCount, boundaryCount + siblingCount * 2 + 2),
    totalPages - boundaryCount - 1,
  );

  return [
    ...startPages,
    ...(siblingStart > boundaryCount + 2
      ? ["ellipsis" as const]
      : range(boundaryCount + 1, siblingStart - 1)),
    ...range(siblingStart, siblingEnd),
    ...(siblingEnd < totalPages - boundaryCount - 1
      ? ["ellipsis" as const]
      : range(siblingEnd + 1, totalPages - boundaryCount)),
    ...endPages,
  ];
}

function range(start: number, end: number) {
  if (end < start) return [];
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function clampPage(page: number, totalPages: number) {
  return Math.min(Math.max(page, 1), totalPages);
}
