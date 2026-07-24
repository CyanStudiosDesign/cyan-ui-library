export interface PaginationNextProps {
  disabled: boolean;
  onClick: () => void;
}

export default function PaginationNext({
  disabled,
  onClick,
}: PaginationNextProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label="Go to next page"
      className="focus-ring-visible h-9 rounded-radius border border-border bg-canvas px-3 text-sm text-fg transition-colors hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50"
    >
      Next
    </button>
  );
}
