import {
  Box,
  Check,
  CircleAlert,
  Copy,
  LayoutTemplate,
  MessageSquare,
  Sparkles,
  Terminal,
} from "lucide-react";

const pieces = [
  { label: "Button", icon: Box },
  { label: "Split Text", icon: Sparkles },
  { label: "Card", icon: LayoutTemplate },
  { label: "Footer", icon: LayoutTemplate },
  { label: "Dialog", icon: CircleAlert },
  { label: "Toast", icon: MessageSquare },
];

export default function CliInstall() {
  return (
    <article className="group relative flex min-h-[27rem] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080a0b] p-6 transition-colors duration-300 hover:bg-[#0d1113] sm:p-8 lg:col-span-7 lg:row-span-2">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,129,163,0.13),transparent_38%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex min-h-64 flex-1 items-center justify-center py-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 640 250"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full text-white/25 transition-colors duration-500 group-hover:text-white/40 sm:block"
          fill="none"
        >
          <defs>
            <filter id="cli-line-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M105 25H145Q170 25 170 50V80Q170 105 195 105H215" />
            <path d="M105 125H215" />
            <path d="M105 225H145Q170 225 170 200V170Q170 145 195 145H215" />
            <path d="M535 25H495Q470 25 470 50V80Q470 105 445 105H425" />
            <path d="M535 125H425" />
            <path d="M535 225H495Q470 225 470 200V170Q470 145 445 145H425" />
          </g>

          <g fill="currentColor">
            {["105,25", "105,125", "105,225", "535,25", "535,125", "535,225"].map(
              (point) => {
                const [cx, cy] = point.split(",");
                return <circle key={point} cx={cx} cy={cy} r="3" />;
              },
            )}
          </g>

          <g fill="white" filter="url(#cli-line-glow)">
            {["215,105", "215,125", "215,145", "425,105", "425,125", "425,145"].map(
              (point) => {
                const [cx, cy] = point.split(",");
                return <circle key={point} cx={cx} cy={cy} r="2.5" />;
              },
            )}
          </g>
        </svg>

        <div className="absolute inset-y-2 left-0 hidden w-28 flex-col justify-between sm:flex">
          {pieces.slice(0, 3).map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="flex items-center gap-2 self-start rounded-xl border border-white/10 bg-[#101314]/95 px-3 py-2 text-xs whitespace-nowrap text-white/65 shadow-xl backdrop-blur-sm transition-colors duration-300 group-hover:text-white"
            >
              <Icon aria-hidden="true" className="size-3.5 text-secondary" />
              {label}
            </span>
          ))}
        </div>

        <div className="absolute inset-y-2 right-0 hidden w-28 flex-col items-end justify-between sm:flex">
          {pieces.slice(3).map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#101314]/95 px-3 py-2 text-xs whitespace-nowrap text-white/65 shadow-xl backdrop-blur-sm transition-colors duration-300 group-hover:text-white"
            >
              <Icon aria-hidden="true" className="size-3.5 text-secondary" />
              {label}
            </span>
          ))}
        </div>

        <div className="relative z-10 w-full max-w-xs overflow-hidden rounded-2xl border border-white/10 bg-[#0c0f10] shadow-[0_24px_80px_rgba(0,0,0,0.42)] sm:max-w-[19rem]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="flex items-center gap-2 text-xs text-white/40">
              <Terminal aria-hidden="true" className="size-3.5" />
              terminal
            </span>
            <Copy aria-hidden="true" className="size-3.5 text-white/25" />
          </div>
          <div className="space-y-3 p-4 font-mono text-xs sm:text-sm">
            <p className="text-white/85">
              <span className="mr-2 text-secondary">$</span>
              cyan add command-menu
            </p>
            <div className="space-y-1.5 text-[0.65rem] text-white/40 sm:text-xs">
              <p className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-3.5 text-secondary" />
                Resolving source dependencies
              </p>
              <p className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-3.5 text-secondary" />
                Installing required packages
              </p>
              <p className="flex items-center gap-2 text-white/65">
                <Check aria-hidden="true" className="size-3.5 text-secondary" />
                Component copied. You own the code.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-6">
        <h3 className="text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
          One command. Editable source.
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-white/55 sm:text-sm">
          Dependencies included. No runtime lock-in.
        </p>
      </div>
    </article>
  );
}
