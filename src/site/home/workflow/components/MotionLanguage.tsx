import Link from "next/link";
import { RotatingText } from "@/components/text/rotating-text";

export default function MotionLanguage() {
  return (
    <article className="group relative flex flex-col justify-between bg-canvas p-6 sm:p-7 lg:col-span-1">
      <div className="relative flex min-h-48 flex-1 items-center justify-center py-4">
        <div className="w-full rounded-2xl border border-border bg-surface px-4 py-8 text-center shadow-lg">
          <p className="text-sm text-fg-subtle">Interfaces that feel</p>
          <div className="mt-2 flex min-h-12 items-center justify-center overflow-hidden">
            <RotatingText
              text={["fast", "polished", "alive", "distinct"]}
              trigger="in-view"
              stayDuration={1.4}
              transition={{ duration: 0.42, staggerChildren: 0.035 }}
              viewport={{ once: false, amount: 0.35 }}
              className="text-2xl font-semibold tracking-[-0.04em] text-fg sm:text-3xl"
            />
          </div>
          <div className="mx-auto mt-5 h-px max-w-xs bg-linear-to-r from-transparent via-secondary/55 to-transparent" />
        </div>
      </div>

      <Link
        href="/ui/components"
        className="mt-6 flex items-end justify-between gap-4"
      >
        <p className="flex flex-col text-sm leading-relaxed text-fg-muted">
          <strong className="font-medium text-fg">Motion, built in.</strong>
          Animated text with one shared motion API.
        </p>
        <span className="flex shrink-0 items-center justify-center text-fg-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] -rotate-45 group-hover:-rotate-90 group-hover:text-fg">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M2.5 3.5H5.8L11.2 8.9V3.5H13.5V12.2C13.5 13.05 12.8 13.7 11.95 13.7C11.55 13.7 11.15 13.55 10.85 13.25L2.5 4.9V3.5Z" />
          </svg>
        </span>
      </Link>
    </article>
  );
}
