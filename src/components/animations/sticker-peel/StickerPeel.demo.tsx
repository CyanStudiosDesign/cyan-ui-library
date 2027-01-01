"use client";

import { ElasticSticker, type Finish } from "./StickerPeel";

function svgSticker(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const CYAN_DARK_STICKER = svgSticker(`
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
  <rect x="16" y="16" width="188" height="188" rx="44" fill="#09090b" />
  <g transform="translate(48, 64) scale(1.25)" fill="#ffffff">
    <path d="M29.4 7.5C31.3 4.8 34.4 3.2 37.7 3.2H42.2C44.4 3.2 45.7 5.7 44.4 7.5L19.8 43.3C17.9 46 14.8 47.6 11.5 47.6H7C4.8 47.6 3.5 45.1 4.8 43.3L29.4 7.5Z" />
    <path d="M47.6 21.8C50.7 17.5 55.6 14.9 60.9 14.9H88.3C92.1 14.9 94.3 19.2 92.1 22.3L86.4 30.2C84.7 32.5 82 33.9 79.1 33.9H65.5C61.8 33.9 58.3 35.7 56.2 38.7L54.1 41.7C51.4 45.5 54.1 50.8 58.8 50.8H79.4C83.2 50.8 85.4 55.1 83.2 58.2L77.5 66.1C75.8 68.4 73.1 69.8 70.2 69.8H35.6C25.3 69.8 19.4 58 25.4 49.6L47.6 21.8Z" />
  </g>
</svg>
`);

const CYAN_SKY_STICKER = svgSticker(`
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
  <circle cx="110" cy="110" r="94" fill="#0ea5e9" />
  <g transform="translate(52, 68) scale(1.18)" fill="#ffffff">
    <path d="M29.4 7.5C31.3 4.8 34.4 3.2 37.7 3.2H42.2C44.4 3.2 45.7 5.7 44.4 7.5L19.8 43.3C17.9 46 14.8 47.6 11.5 47.6H7C4.8 47.6 3.5 45.1 4.8 43.3L29.4 7.5Z" />
    <path d="M47.6 21.8C50.7 17.5 55.6 14.9 60.9 14.9H88.3C92.1 14.9 94.3 19.2 92.1 22.3L86.4 30.2C84.7 32.5 82 33.9 79.1 33.9H65.5C61.8 33.9 58.3 35.7 56.2 38.7L54.1 41.7C51.4 45.5 54.1 50.8 58.8 50.8H79.4C83.2 50.8 85.4 55.1 83.2 58.2L77.5 66.1C75.8 68.4 73.1 69.8 70.2 69.8H35.6C25.3 69.8 19.4 58 25.4 49.6L47.6 21.8Z" />
  </g>
</svg>
`);

const CYAN_DIE_CUT_STICKER = svgSticker(`
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="180" viewBox="0 0 100 72">
  <path fill="#18181b" d="M29.4 7.5C31.3 4.8 34.4 3.2 37.7 3.2H42.2C44.4 3.2 45.7 5.7 44.4 7.5L19.8 43.3C17.9 46 14.8 47.6 11.5 47.6H7C4.8 47.6 3.5 45.1 4.8 43.3L29.4 7.5Z" />
  <path fill="#38bdf8" d="M47.6 21.8C50.7 17.5 55.6 14.9 60.9 14.9H88.3C92.1 14.9 94.3 19.2 92.1 22.3L86.4 30.2C84.7 32.5 82 33.9 79.1 33.9H65.5C61.8 33.9 58.3 35.7 56.2 38.7L54.1 41.7C51.4 45.5 54.1 50.8 58.8 50.8H79.4C83.2 50.8 85.4 55.1 83.2 58.2L77.5 66.1C75.8 68.4 73.1 69.8 70.2 69.8H35.6C25.3 69.8 19.4 58 25.4 49.6L47.6 21.8Z" />
</svg>
`);

export function Playground({ values }: { values: Record<string, string> }) {
  const finish = (values.finish || "gloss") as Finish;
  const hoverPeel = Number(values.hoverPeel ?? "0.5");
  const elasticity = Number(values.elasticity ?? "0.5");
  const shadow = Number(values.shadow ?? "0.5");
  const sheen = Number(values.sheen ?? "0.5");
  const border = Number(values.border ?? "8");
  const borderColor = values.borderColor || "#ffffff";
  const draggable = values.draggable !== "false";
  const snapBack = values.snapBack === "true";

  return (
    <div className="flex min-h-[260px] w-full flex-wrap items-center justify-center gap-6 p-6">
      <ElasticSticker
        src={CYAN_DARK_STICKER}
        alt="Cyan UI dark sticker"
        width={140}
        finish={finish}
        hoverPeel={Number.isFinite(hoverPeel) ? hoverPeel : 0.5}
        elasticity={Number.isFinite(elasticity) ? elasticity : 0.5}
        shadow={Number.isFinite(shadow) ? shadow : 0.5}
        sheen={Number.isFinite(sheen) ? sheen : 0.5}
        border={Number.isFinite(border) ? border : 8}
        borderColor={borderColor}
        draggable={draggable}
        snapBack={snapBack}
        rotation={-6}
      />
      <ElasticSticker
        src={CYAN_SKY_STICKER}
        alt="Cyan UI sky sticker"
        width={140}
        finish={finish === "gloss" ? "holo" : finish}
        hoverPeel={Number.isFinite(hoverPeel) ? hoverPeel : 0.5}
        elasticity={Number.isFinite(elasticity) ? elasticity : 0.5}
        shadow={Number.isFinite(shadow) ? shadow : 0.5}
        sheen={Number.isFinite(sheen) ? sheen : 0.5}
        border={Number.isFinite(border) ? border : 8}
        borderColor={borderColor}
        draggable={draggable}
        snapBack={snapBack}
        rotation={4}
      />
      <ElasticSticker
        src={CYAN_DIE_CUT_STICKER}
        alt="Cyan UI die-cut logo sticker"
        width={156}
        finish={finish}
        hoverPeel={Number.isFinite(hoverPeel) ? hoverPeel : 0.5}
        elasticity={Number.isFinite(elasticity) ? elasticity : 0.5}
        shadow={Number.isFinite(shadow) ? shadow : 0.5}
        sheen={Number.isFinite(sheen) ? sheen : 0.5}
        border={Number.isFinite(border) ? border : 8}
        borderColor={borderColor}
        draggable={draggable}
        snapBack={snapBack}
        rotation={-2}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex min-h-[200px] w-full flex-wrap items-center justify-center gap-4 p-4">
      <ElasticSticker
        src={CYAN_DARK_STICKER}
        alt="Cyan UI dark sticker"
        width={120}
        finish="gloss"
        rotation={-5}
      />
      <ElasticSticker
        src={CYAN_DIE_CUT_STICKER}
        alt="Cyan UI die-cut logo sticker"
        width={132}
        finish="holo"
        rotation={4}
      />
    </div>
  );
}
