export interface PaginationPreviousProps {
  disabled: boolean;
  onClick: () => void;
}

export default function PaginationPrevious({
  disabled,
  onClick,
}: PaginationPreviousProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label="Go to previous page"
      className="focus-ring-visible h-9 rounded-radius border border-border bg-canvas px-3 text-sm text-fg transition-colors hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50"
    >
      Prev
    </button>
  );
}
