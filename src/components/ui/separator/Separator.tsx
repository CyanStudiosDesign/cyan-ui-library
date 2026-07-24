import { cn } from "@/lib/cn";

export type SeparatorProps = {
  variant?: "vertical" | "horizontal";
  className?: string;
  decorative?: boolean;
};

export const Separator = ({
  variant = "horizontal",
  className,
  decorative = true,
}: SeparatorProps) => {
  return (
    <div
      aria-orientation={decorative ? undefined : variant}
      role={decorative ? "presentation" : "separator"}
      className={cn(
        variant === "horizontal"
          ? "h-px w-full bg-border"
          : "h-full w-px bg-border",
        className,
      )}
    />
  );
};
