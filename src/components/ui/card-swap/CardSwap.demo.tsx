"use client";

import { useTheme } from "@/components/providers/theme";
import { CardSwap, type CardSwapItem } from "./CardSwap";

const DEMO_ITEMS: CardSwapItem[] = [
  { title: "Render", image: "/images/gallery/photo-01.jpg" },
  { title: "Visual", image: "/images/gallery/photo-02.jpg" },
  { title: "Capture", image: "/images/gallery/photo-03.jpg" },
  { title: "Shoot", image: "/images/gallery/photo-04.jpg" },
  { title: "Snap", image: "/images/gallery/photo-05.jpg" },
  { title: "Instant", image: "/images/gallery/photo-06.jpg" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const { theme } = useTheme();
  const cardDistance = values.cardDistance ? Number(values.cardDistance) : 52;
  const verticalDistance = values.verticalDistance
    ? Number(values.verticalDistance)
    : 56;
  const skewAmount =
    values.skewAmount !== undefined ? Number(values.skewAmount) : 6;
  const speed = values.speed ? Number(values.speed) : 1;
  const bounce = values.bounce !== undefined ? Number(values.bounce) : 0.35;
  const draggable = values.draggable !== "false";
  const pauseOnHover = values.pauseOnHover !== "false";

  return (
    <div className="flex h-[460px] w-full items-center justify-center p-4">
      <CardSwap
        items={DEMO_ITEMS}
        theme={theme === "light" ? "light" : "dark"}
        cardDistance={cardDistance}
        verticalDistance={verticalDistance}
        skewAmount={skewAmount}
        speed={speed}
        bounce={bounce}
        draggable={draggable}
        pauseOnHover={pauseOnHover}
        width={420}
        height={300}
      />
    </div>
  );
}

export function DefaultPreview() {
  const { theme } = useTheme();
  return (
    <div className="flex h-[460px] w-full items-center justify-center p-2">
      <CardSwap
        items={DEMO_ITEMS}
        theme={theme === "light" ? "light" : "dark"}
        cardDistance={52}
        verticalDistance={56}
        width={420}
        height={300}
      />
    </div>
  );
}
