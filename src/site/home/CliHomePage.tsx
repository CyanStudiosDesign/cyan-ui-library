import Link from "next/link";
import { ArrowRight, Check, Code2, Sparkles } from "lucide-react";

const partners = ["Vercel", "Supabase", "Raycast", "Figma", "Arc", "Linear"];
const foundationCards = [
  { label: "Buttons", accent: "bg-cyan-300", icon: "→" },
  { label: "Inputs", accent: "bg-violet-300", icon: "⌁" },
  { label: "Navigation", accent: "bg-amber-200", icon: "⌘" },
  { label: "Data display", accent: "bg-emerald-300", icon: "◌" },
  { label: "Motion", accent: "bg-rose-300", icon: "✦" },
  { label: "Overlays", accent: "bg-blue-300", icon: "◇" },
  { label: "Typography", accent: "bg-fuchsia-300", icon: "Aa" },
  { label: "Feedback", accent: "bg-lime-300", icon: "✓" },
  { label: "Composition", accent: "bg-orange-200", icon: "◈" },
];

function CyanSymbol() {
  return (
    <span className="relative grid size-9 place-items-center overflow-hidden rounded-full bg-white text-black shadow-[0_0_0_1px_rgba(255,255,255,.14)]">
      <span className="absolute h-20 w-1.5 rotate-45 rounded-full bg-black/75" />
      <span className="absolute h-20 w-1.5 rotate-45 -translate-x-3 rounded-full bg-black/75" />
      <span className="absolute h-20 w-1.5 rotate-45 translate-x-3 rounded-full bg-black/75" />
    </span>
  );
}

function ProductPreview() {
  return (
    <div className="relative mx-auto mt-16 h-[22rem] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#0d0e11] shadow-[0_32px_120px_rgba(0,0,0,.62)] sm:h-[29rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,190,218,.16),transparent_34%),linear-gradient(180deg,rgba(255,255,255,.035),transparent_55%)]" />
      <div className="absolute inset-x-5 top-5 flex items-center justify-between border-b border-white/[0.08] pb-4 text-[10px] uppercase tracking-[0.22em] text-white/35 sm:inset-x-8">
        <span className="flex items-center gap-2"><CyanSymbol /> Cyan UI / overview</span><span className="hidden sm:block">components · 2026</span>
      </div>
      <div className="absolute inset-x-5 bottom-5 top-20 grid grid-cols-[7.5rem_1fr] gap-4 sm:inset-x-8 sm:grid-cols-[11rem_1fr] sm:gap-7">
        <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-3 sm:p-4"><div className="h-2 w-14 rounded-full bg-white/20" /><div className="mt-7 space-y-3">{['Overview', 'Components', 'Patterns', 'Tokens', 'Settings'].map((item, index) => <div key={item} className={`rounded-lg px-2 py-2 text-[10px] ${index === 1 ? 'bg-white/10 text-white' : 'text-white/35'}`}>{item}</div>)}</div></div>
        <div className="min-w-0 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 sm:p-6"><div className="flex items-start justify-between gap-4"><div><div className="text-[10px] uppercase tracking-[0.2em] text-cyan-300/80">Component library</div><div className="mt-2 text-lg tracking-tight text-white sm:text-2xl">Make your interface feel inevitable.</div></div><div className="hidden rounded-lg border border-white/10 px-3 py-2 text-[10px] text-white/50 sm:block">⌘ K</div></div><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{foundationCards.slice(0, 6).map((card) => <div key={card.label} className="rounded-xl border border-white/[0.08] bg-black/20 p-3"><div className={`grid size-7 place-items-center rounded-lg ${card.accent} text-xs text-black`}>{card.icon}</div><div className="mt-6 text-[11px] text-white/60">{card.label}</div></div>)}</div></div>
      </div>
    </div>
  );
}

export default function CliHomePage() {
  return (
    <main data-cli-home-page data-theme="dark" className="relative -mt-20 isolate overflow-hidden bg-[#08090a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_5%,rgba(0,178,210,.13),transparent_28%),linear-gradient(180deg,#0d1113_0%,#08090a_24%,#08090a_100%)]" />
      <div className="relative mx-auto max-w-[1400px] px-4 pb-8 sm:px-8 lg:px-12">
        <section className="border-x border-white/[0.06] px-5 pb-16 pt-28 sm:px-10 sm:pb-24 sm:pt-36 lg:px-16 lg:pt-40"><div className="mx-auto max-w-5xl"><div className="mb-9 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/45 sm:mb-12"><span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-cyan-300" /> Introducing Cyan UI</span><Link href="/ui/components" className="group inline-flex items-center gap-2 normal-case tracking-normal text-white/70 transition-colors hover:text-white">Explore the library <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></Link></div><h1 className="max-w-4xl text-[3.15rem] font-medium leading-[0.98] tracking-[-0.065em] text-balance sm:text-7xl lg:text-[6.8rem]">Where interfaces<br className="hidden sm:block" /> become <span className="text-white/45">instinctive.</span></h1><div className="mt-8 flex flex-col justify-between gap-7 sm:flex-row sm:items-end"><p className="max-w-md text-base leading-7 text-white/55 sm:text-lg">A source-owned React component library for teams who care about the last 10% of the experience.</p><div className="flex flex-wrap gap-3"><Link href="/ui/components" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5">Get started <ArrowRight className="size-4" /></Link><Link href="/docs" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white">Read the docs</Link></div></div><ProductPreview /></div></section>
        <section className="border-x border-y border-white/[0.06] px-5 py-14 sm:px-10 lg:px-16"><div className="mx-auto max-w-5xl"><p className="text-[10px] uppercase tracking-[0.23em] text-white/35">Powering thoughtful products everywhere</p><div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-6 text-xl font-medium tracking-[-0.04em] text-white/55 sm:grid-cols-3 sm:text-2xl lg:grid-cols-6">{partners.map((partner) => <span key={partner} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-md border border-white/20 text-[9px] text-white/70">{partner.slice(0, 1)}</span>{partner}</span>)}</div></div></section>
        <section className="border-x border-b border-white/[0.06] px-5 pb-20 pt-20 sm:px-10 sm:pb-28 sm:pt-28 lg:px-16"><div className="mx-auto max-w-5xl"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-20"><div><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-cyan-200"><Sparkles className="size-3" /> The Cyan foundation</div><h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.055em] sm:text-6xl">A shared foundation for your software factory.</h2></div><p className="max-w-md text-base leading-7 text-white/50 lg:pb-1 lg:text-lg">Primitives, patterns, motion, and polish — composed to give every product a clear point of view.</p></div><div className="relative mt-16 grid grid-cols-3 gap-2 sm:mt-24 sm:grid-cols-5 sm:gap-3">{foundationCards.map((card, index) => <div key={card.label} className={`group aspect-square rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3 transition-colors hover:bg-white/[0.07] sm:p-4 ${index === 4 ? 'sm:col-start-2' : ''}`}><div className={`grid size-8 place-items-center rounded-xl ${card.accent} text-xs text-black shadow-[0_0_24px_rgba(255,255,255,.08)] sm:size-10`}>{card.icon}</div><div className="mt-8 text-[10px] text-white/40 transition-colors group-hover:text-white/75 sm:mt-12 sm:text-xs">{card.label}</div></div>)}<div className="pointer-events-none absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] border border-white/15 bg-[#141719] shadow-[0_20px_80px_rgba(0,0,0,.75)] sm:size-40"><CyanSymbol /></div></div><div className="mt-12 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3 sm:gap-8">{[['Source owned', 'Copy the code. Make it yours.'], ['Built to compose', 'Small primitives, expressive systems.'], ['Made for momentum', 'Accessible, responsive, ready to ship.']].map(([title, text]) => <div key={title}><div className="flex items-center gap-2 text-sm text-white/85"><Check className="size-4 text-cyan-300" />{title}</div><p className="mt-2 pl-6 text-sm leading-6 text-white/40">{text}</p></div>)}</div></div></section>
        <footer className="flex flex-col gap-5 border-x border-b border-white/[0.06] px-5 py-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16"><span className="flex items-center gap-2"><CyanSymbol /> Cyan UI Library</span><span className="flex items-center gap-4"><Link href="/ui/components" className="hover:text-white">Components</Link><Link href="/docs" className="hover:text-white">Docs</Link><Code2 className="size-4" /></span></footer>
      </div>
    </main>
  );
}
