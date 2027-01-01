"use client";

import { DriftWall } from "./DriftWall";

export function Playground({ values }: { values: Record<string, string> }) {
  const columns = Number(values.columns ?? "5");
  const speed = Number(values.speed ?? "42");
  const direction = (values.direction === "down" ? "down" : "up") as "up" | "down";
  const tilt = Number(values.tilt ?? "16");
  const turn = Number(values.turn ?? "-14");
  const lift = Number(values.lift ?? "64");
  const fade = Number(values.fade ?? "0.6");
  const overlayColor = values.overlayColor || "#060010";
  const grayscale = values.grayscale === "true";
  const pauseOnHover = values.pauseOnHover === "true";

  return (
    <div className="h-[420px] w-full overflow-hidden">
      <DriftWall
        columns={Number.isFinite(columns) ? columns : 5}
        speed={Number.isFinite(speed) ? speed : 42}
        direction={direction}
        tilt={Number.isFinite(tilt) ? tilt : 16}
        turn={Number.isFinite(turn) ? turn : -14}
        lift={Number.isFinite(lift) ? lift : 64}
        fade={Number.isFinite(fade) ? fade : 0.6}
        overlayColor={overlayColor}
        grayscale={grayscale}
        pauseOnHover={pauseOnHover}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="h-[300px] w-full overflow-hidden md:h-[580px]">
      <DriftWall />
    </div>
  );
}
