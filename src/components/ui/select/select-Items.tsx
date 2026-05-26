type SelectItemProps = {
  children: React.ReactNode;
  onSelect?: (value: string) => void;
};

export function SelectItem({ children, onSelect }: SelectItemProps) {
  return (
    <div
      onClick={() => onSelect?.(children as string)}
      className="
        cursor-pointer
        px-[var(--spacing-4)]
        py-[var(--spacing-3)]
        text-[var(--text-sm)]
        text-[var(--color-fg)]
        transition-colors
        duration-[var(--duration-fast)]
        hover:bg-[var(--color-subtle)]
      "
    >
      {children}
    </div>
  );
}
