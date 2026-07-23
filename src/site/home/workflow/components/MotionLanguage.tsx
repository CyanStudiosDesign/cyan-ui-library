import { RotatingText } from "@/components/text/rotating-text";

export default function MotionLanguage() {
  return (
    <article className="group relative flex min-h-[27rem] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080a0b] p-6 transition-colors duration-300 hover:bg-[#0d1113] sm:p-8 lg:col-span-7 lg:row-span-2">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_34%,rgba(0,129,163,0.14),transparent_42%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex min-h-64 flex-1 items-center justify-center py-6">
        <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0d1011] px-5 py-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.3)] sm:px-8">
          <p className="text-sm text-white/40 sm:text-base">Interfaces that feel</p>
          <div className="mt-3 flex min-h-14 items-center justify-center overflow-hidden">
            <RotatingText
              text={["fast", "polished", "alive", "distinct"]}
              trigger="in-view"
              stayDuration={1.4}
              transition={{ duration: 0.42, staggerChildren: 0.035 }}
              viewport={{ once: false, amount: 0.35 }}
              className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl"
            />
          </div>
          <div className="mx-auto mt-6 h-px max-w-sm bg-linear-to-r from-transparent via-secondary/55 to-transparent" />
        </div>
      </div>

      <div className="relative mt-6">
        <h3 className="text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
          Motion, built in
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-white/55 sm:text-sm">
          Animated text with one shared motion API.
        </p>
      </div>
    </article>
  );
}
