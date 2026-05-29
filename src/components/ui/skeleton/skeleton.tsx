import { cn } from "@/lib/utils";

export const Skeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "animate-pulse w-full h-full bg-subtle rounded-md",
        className,
      )}
    />
  );
};
