"use client";

import {
  CurvedMarquee,
  type CurvedMarqueeDirection,
  type CurvedMarqueeShape,
} from "./CurvedMarquee";

export function Playground({ values }: { values: Record<string, string> }) {
  const curviness = Number(values.curviness ?? "90");
  const speed = Number(values.speed ?? "90");
  const tilt = Number(values.tilt ?? "0");
  const fontSize = Number(values.fontSize ?? "46");
  const shape = (values.shape || "wave") as CurvedMarqueeShape;
  const direction = (values.direction || "forward") as CurvedMarqueeDirection;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <CurvedMarquee
        text={values.text || "React ✦ Bits"}
        shape={shape}
        curviness={Number.isFinite(curviness) ? curviness : 90}
        speed={Number.isFinite(speed) ? speed : 90}
        direction={direction}
        tilt={Number.isFinite(tilt) ? tilt : 0}
        fontSize={Number.isFinite(fontSize) ? fontSize : 46}
        cross={values.cross === "true"}
        draggable={values.draggable === "true"}
        outline={values.outline === "true"}
        className="text-fg"
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <CurvedMarquee
        text="Cyan ✦ UI"
        shape="wave"
        curviness={36}
        speed={90}
        draggable
        className="text-fg"
      />
    </div>
  );
}
