export interface PaginationButtonProps {
  page: number;
  isActive?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export default function PaginationButton({
  page,
  isActive,
  onClick,
  disabled,
}: PaginationButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-current={isActive ? "page" : undefined}
      className={`focus-ring-visible flex h-9 min-w-9 items-center justify-center rounded-radius border border-border px-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        isActive
          ? "bg-primary text-primary-fg"
          : "bg-canvas text-fg hover:bg-subtle"
      }`}
    >
      {page}
    </button>
  );
}
