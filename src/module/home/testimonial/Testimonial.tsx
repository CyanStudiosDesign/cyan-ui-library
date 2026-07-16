"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type TestimonialItem = {
  id: number;
  quote: string;
  name: string;
  handle: string;
  initials: string;
  avatarClass: string;
};

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    quote: "Cyan UI made our product feel considered before we had a design team.",
    name: "Maya Chen",
    handle: "Product engineer",
    initials: "MC",
    avatarClass: "from-cyan-400 to-blue-600",
  },
  {
    id: 2,
    quote: "The components are polished, predictable, and genuinely pleasant to extend.",
    name: "Noah Williams",
    handle: "Frontend lead",
    initials: "NW",
    avatarClass: "from-violet-400 to-indigo-600",
  },
  {
    id: 3,
    quote: "We went from a rough prototype to a cohesive interface in a single afternoon.",
    name: "Aisha Patel",
    handle: "Independent maker",
    initials: "AP",
    avatarClass: "from-amber-300 to-orange-600",
  },
  {
    id: 4,
    quote: "It gives us enough structure to move quickly without limiting how we design.",
    name: "Theo Martin",
    handle: "Design systems",
    initials: "TM",
    avatarClass: "from-emerald-400 to-teal-700",
  },
  {
    id: 5,
    quote: "The details are excellent. Every interaction feels intentional and production ready.",
    name: "Sofia Reyes",
    handle: "Creative developer",
    initials: "SR",
    avatarClass: "from-rose-400 to-pink-700",
  },
  {
    id: 6,
    quote: "A rare component library that looks distinct while remaining easy to customize.",
    name: "Liam Brooks",
    handle: "Studio founder",
    initials: "LB",
    avatarClass: "from-sky-300 to-cyan-700",
  },
  {
    id: 7,
    quote: "The API is simple, the defaults are strong, and our accessibility review was painless.",
    name: "Priya Shah",
    handle: "Senior engineer",
    initials: "PS",
    avatarClass: "from-fuchsia-400 to-purple-700",
  },
  {
    id: 8,
    quote: "Cyan UI helped our small team ship an interface that feels much bigger than us.",
    name: "Evan Kim",
    handle: "Startup founder",
    initials: "EK",
    avatarClass: "from-lime-300 to-green-700",
  },
  {
    id: 9,
    quote: "It is fast to learn, thoughtfully composed, and remarkably consistent across screens.",
    name: "Nora Okafor",
    handle: "Product designer",
    initials: "NO",
    avatarClass: "from-blue-400 to-indigo-700",
  },
  {
    id: 10,
    quote: "Our team stopped rebuilding the same primitives and started focusing on the product.",
    name: "Daniel Park",
    handle: "Engineering manager",
    initials: "DP",
    avatarClass: "from-orange-300 to-red-600",
  },
  {
    id: 11,
    quote: "The visual quality is outstanding, especially for something this easy to integrate.",
    name: "Inez Silva",
    handle: "UI engineer",
    initials: "IS",
    avatarClass: "from-teal-300 to-cyan-700",
  },
  {
    id: 12,
    quote: "We finally have a foundation that designers and developers are equally happy with.",
    name: "Marcus Lee",
    handle: "Design lead",
    initials: "ML",
    avatarClass: "from-purple-400 to-violet-700",
  },
];

const visibleCardCount = 6;
const switchInterval = 5_000;

function shuffle<T>(items: T[]) {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[randomIndex]] = [next[randomIndex], next[index]];
  }

  return next;
}

export default function Testimonial() {
  const initialIds = testimonials
    .slice(0, visibleCardCount)
    .map((testimonial) => testimonial.id);
  const [visibleIds, setVisibleIds] = useState(initialIds);
  const [changingSlot, setChangingSlot] = useState<number | null>(null);
  const visibleIdsRef = useRef(initialIds);
  const queueRef = useRef<number[]>([]);
  const slotQueueRef = useRef<number[]>([]);
  const hoveredSlotRef = useRef<number | null>(null);
  const swapTimeoutRef = useRef<number | null>(null);
  const revealFrameRef = useRef<number | null>(null);

  useEffect(() => {
    queueRef.current = shuffle(
      testimonials.slice(visibleCardCount).map((testimonial) => testimonial.id),
    );
    slotQueueRef.current = shuffle(
      Array.from({ length: visibleCardCount }, (_, index) => index),
    );

    const interval = window.setInterval(() => {
      if (queueRef.current.length === 0) {
        const visibleSet = new Set(visibleIdsRef.current);
        queueRef.current = shuffle(
          testimonials
            .filter((testimonial) => !visibleSet.has(testimonial.id))
            .map((testimonial) => testimonial.id),
        );
      }

      if (slotQueueRef.current.length === 0) {
        slotQueueRef.current = shuffle(
          Array.from({ length: visibleCardCount }, (_, index) => index),
        );
      }

      const nextId = queueRef.current.shift();
      let slotIndex = slotQueueRef.current.shift();

      if (slotIndex === hoveredSlotRef.current) {
        slotQueueRef.current.push(slotIndex);
        slotIndex = slotQueueRef.current.shift();
      }

      if (nextId === undefined || slotIndex === undefined) return;

      setChangingSlot(slotIndex);
      swapTimeoutRef.current = window.setTimeout(() => {
        const nextVisibleIds = [...visibleIdsRef.current];
        nextVisibleIds[slotIndex] = nextId;
        visibleIdsRef.current = nextVisibleIds;
        setVisibleIds(nextVisibleIds);

        revealFrameRef.current = window.requestAnimationFrame(() => {
          revealFrameRef.current = window.requestAnimationFrame(() => {
            setChangingSlot(null);
          });
        });
      }, 450);
    }, switchInterval);

    return () => {
      window.clearInterval(interval);
      if (swapTimeoutRef.current !== null) {
        window.clearTimeout(swapTimeoutRef.current);
      }
      if (revealFrameRef.current !== null) {
        window.cancelAnimationFrame(revealFrameRef.current);
      }
    };
  }, []);

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#07090a] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
      <div className="pointer-events-none absolute top-0 left-1/2 h-52 w-[36rem] -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        <header className="mb-8 max-w-3xl lg:mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
            Built for real products
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
            Don&apos;t take our word for it.
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/60 sm:text-base">
            Builders use Cyan UI to move faster without settling for generic.
          </p>
        </header>

        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/10 gap-px md:grid-cols-2 xl:grid-cols-3">
          {visibleIds.map((id, slotIndex) => {
            const testimonial = testimonials.find((item) => item.id === id);
            if (!testimonial) return null;

            return (
              <article
                key={slotIndex}
                className="group relative min-h-44 overflow-hidden bg-[#07090a] p-5 transition-[background-color,box-shadow] duration-300 ease-out hover:z-10 hover:bg-[#101416] hover:shadow-[0_18px_60px_rgba(0,129,163,0.16)] motion-reduce:transition-none sm:p-6 xl:min-h-48"
                onMouseEnter={() => {
                  hoveredSlotRef.current = slotIndex;
                }}
                onMouseLeave={() => {
                  if (hoveredSlotRef.current === slotIndex) {
                    hoveredSlotRef.current = null;
                  }
                }}
              >
                <div
                  className={`flex min-h-34 flex-col justify-between transition-opacity duration-500 ease-in-out motion-reduce:transition-none xl:min-h-38 ${
                    changingSlot === slotIndex ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div>
                    <Quote
                      aria-hidden="true"
                      className="mb-3 size-4 text-secondary/70 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    />
                    <blockquote className="text-sm leading-relaxed font-medium tracking-[-0.01em] text-white/90 sm:text-base">
                      “{testimonial.quote}”
                    </blockquote>
                  </div>

                  <footer className="mt-6 flex items-end justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br ${testimonial.avatarClass} text-[0.65rem] font-bold text-white shadow-lg ring-1 ring-white/20`}
                      >
                        {testimonial.initials}
                      </span>
                      <span className="min-w-0">
                        <strong className="block truncate text-sm font-medium text-white">
                          {testimonial.name}
                        </strong>
                        <span className="mt-0.5 block truncate text-sm text-white/45">
                          {testimonial.handle}
                        </span>
                      </span>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 translate-y-1 text-white/25 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-secondary group-hover:opacity-100"
                    />
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
