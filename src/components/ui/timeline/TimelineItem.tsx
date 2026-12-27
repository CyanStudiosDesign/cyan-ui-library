import { cn } from "@/lib/cn";

export interface TimelineItemProps {
  title: string;
  date: string;
  dateTime?: string;
  description?: string;
  status?: "completed" | "active" | "upcoming";
  align?: "left" | "right";
  index?: number;
  className?: string;
  isLast?: boolean;
}

export default function TimelineItem({
  title,
  date,
  dateTime,
  description,
  status = "completed",
  align,
  index = 0,
  className,
  isLast = false,
}: TimelineItemProps) {
  const side = align ?? (index % 2 === 0 ? "right" : "left");
  const isHighlighted = status === "completed" || status === "active";

  const content = (
    <div className={cn("pb-6", side === "left" ? "text-right" : "text-left")}>
      <time
        className="block text-xs font-medium text-fg-muted"
        dateTime={dateTime}
      >
        {date}
      </time>
      <h3
        className={cn(
          "mt-0.5 text-sm font-medium leading-snug",
          isHighlighted ? "text-fg" : "text-fg-muted",
        )}
      >
        {title}
      </h3>
      {description && (
        <p className="mt-1 text-xs leading-normal text-fg-subtle">
          {description}
        </p>
      )}
    </div>
  );

  return (
    <li className={cn("grid grid-cols-[1fr_auto_1fr] gap-x-5", className)}>
      <div className="min-w-0">{side === "left" ? content : null}</div>

      <div className="flex flex-col items-center" aria-hidden="true">
        <div
          className={cn(
            "mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 bg-canvas",
            isHighlighted ? "border-fg-muted" : "border-border",
          )}
        />
        {!isLast && (
          <div
            className={cn(
              "my-1 w-0.5 flex-1 min-h-10",
              status === "completed" ? "bg-fg-muted" : "bg-border",
            )}
          />
        )}
      </div>

      <div className="min-w-0">{side === "right" ? content : null}</div>
    </li>
  );
}
