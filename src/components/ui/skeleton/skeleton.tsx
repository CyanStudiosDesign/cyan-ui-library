import { cn } from "@/lib/cn";
export const Skeleton = ({ className }: { className?: string }) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse w-full h-full bg-skeleton-base rounded-radius",
        className,
      )}
    />
  );
};
