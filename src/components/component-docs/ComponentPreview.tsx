import { previewMap } from "@/components/previews";
import { cn } from "@/lib/utils";

interface ComponentPreviewProps {
  previewKey: string;
  className?: string;
}

export function ComponentPreview({
  previewKey,
  className,
}: ComponentPreviewProps) {
  const Preview = previewMap[previewKey];

  if (!Preview) {
    return (
      <div
        className={cn(
          "flex min-h-72 items-center justify-center rounded-lg border border-border bg-surface",
          className,
        )}
      >
        <p className="text-sm text-fg-muted">
          Preview not available: {previewKey}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex min-h-72 items-center justify-center rounded-lg border border-border bg-canvas p-8",
        className,
      )}
    >
      <Preview />
    </div>
  );
}