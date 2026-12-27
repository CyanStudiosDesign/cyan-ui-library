"use client";

import { Boxes, Layers, LayoutTemplate } from "lucide-react";
import {
  FluidMenu,
  type FluidMenuCorner,
  type FluidMenuDirection,
  type FluidMenuOption,
} from "./FluidMenu";

const DEMO_OPTIONS: FluidMenuOption[] = [
  {
    label: "Components",
    icon: <Boxes className="h-5 w-5" />,
    color: "#3b82f6",
  },
  {
    label: "App UI",
    icon: <Layers className="h-5 w-5" />,
    color: "#8b5cf6",
  },
  {
    label: "Templates",
    icon: <LayoutTemplate className="h-5 w-5" />,
    color: "#ec4899",
  },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const corner = (values.corner || "center") as FluidMenuCorner;
  const direction =
    values.direction && values.direction !== "auto"
      ? (values.direction as FluidMenuDirection)
      : undefined;
  const blobCount = values.blobCount ? Number(values.blobCount) : 3;
  const centerSize = values.centerSize ? Number(values.centerSize) : 56;
  const blobSize = values.blobSize ? Number(values.blobSize) : 56;
  const radius = values.radius ? Number(values.radius) : 96;
  const angle = values.angle ? Number(values.angle) : undefined;
  const multiRings = values.multiRings !== "false";

  return (
    <FluidMenu
      options={DEMO_OPTIONS}
      corner={corner}
      direction={direction}
      blobCount={blobCount}
      centerSize={centerSize}
      centerColor="#000000"
      blobSize={blobSize}
      radius={radius}
      angle={angle}
      multiRings={multiRings}
      alwaysShowLabels
      triggerLabel={values.triggerLabel || "Menu"}
    />
  );
}

export function DefaultPreview() {
  return (
    <FluidMenu
      options={DEMO_OPTIONS}
      blobCount={3}
      centerSize={56}
      centerColor="#000000"
      blobSize={56}
      radius={92}
      alwaysShowLabels
      className="h-72"
    />
  );
}
