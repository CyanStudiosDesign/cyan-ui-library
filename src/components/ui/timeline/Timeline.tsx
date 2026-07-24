import { cn } from "@/lib/cn";

export interface TimelineProps {
  children: React.ReactNode;
  className?: string;
}

export default function Timeline({
  children,
  className,
}: TimelineProps) {
  return (
    <ol className={cn("space-y-6", className)}>
      {children}
    </ol>
  );
}
