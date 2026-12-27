import { cn } from "@/lib/cn";
interface Props {
  value: number;

  className?: string;
}
export const Progress = ({ value, className }: Props) => {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "h-1.5 w-60 bg-canvas overflow-hidden border rounded-full border-border",
        className
      )}
    >
      <div
        className="h-full w-full rounded-full bg-inverse transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
        style={{
          transform: `translateX(-${100 - clamped}%)`,
        }}
      />
    </div>
  );
};
