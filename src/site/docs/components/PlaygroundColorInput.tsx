export function normalizePlaygroundColor(value: string, fallback: string) {
  return /^#[\da-f]{6}$/i.test(value) ? value.toLowerCase() : fallback;
}

export function PlaygroundColorInput({ id, label, value, disabled, onChange }: {
  id: string;
  label: string;
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
      <label htmlFor={id} className="text-xs font-medium text-fg-muted">{label}</label>
      <div className="flex items-center gap-2">
        <input id={id} type="color" value={value} disabled={disabled}
          onChange={(event) => onChange(event.currentTarget.value)}
          className="h-8 w-12 cursor-pointer rounded-md border border-border bg-canvas px-1.5 py-1 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" />
        <span className="font-mono text-xs text-fg-muted">{value}</span>
      </div>
    </div>
  );
}
