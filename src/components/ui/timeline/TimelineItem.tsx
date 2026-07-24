import { cn } from "@/lib/cn";

export interface TimelineItemProps {
  title: string;
  date: string;
  dateTime?: string;
  description: string;
  className?: string;
  isLast?: boolean;
}

export default function TimelineItem({
  title,
  date,
  dateTime,
  description,
  className,
  isLast = false,
}: TimelineItemProps) {
  return (
    <li className={cn("flex gap-4", className)}>
      <div className="flex flex-col items-center" aria-hidden="true">
        <div className="h-4 w-4 rounded-full bg-fg" />
        {!isLast && <div className="w-px flex-1 bg-border" />}
      </div>

      <div className="pb-8">
        <h3 className="text-sm font-semibold leading-snug text-fg">{title}</h3>
        <time className="text-xs text-fg-muted" dateTime={dateTime}>
          {date}
        </time>

        <p className="mt-1.5 text-xs font-normal leading-normal text-fg">{description}</p>
      </div>
    </li>
  );
}
