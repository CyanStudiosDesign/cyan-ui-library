"use client";

import * as React from "react";
import { Rating } from "./index";

export { RatingInteractivePreview } from "@/registry/previews/rating/RatingPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const type = values.type === "half" ? "half" : "full";
  const readOnly = values.readOnly === "true";
  const propValue = Number(values.value ?? "3.5");
  const [interactiveVal, setInteractiveVal] = React.useState(3.5);

  const displayVal = readOnly
    ? Number.isFinite(propValue)
      ? propValue
      : 3.5
    : type === "full"
      ? Math.round(interactiveVal)
      : interactiveVal;

  return (
    <div className="flex flex-col items-center gap-2">
      {type === "half" ? (
        <Rating.Half
          value={displayVal}
          readOnly={readOnly}
          onChange={readOnly ? undefined : setInteractiveVal}
        />
      ) : (
        <Rating.Full
          value={displayVal}
          readOnly={readOnly}
          onChange={readOnly ? undefined : setInteractiveVal}
        />
      )}
      <span className="text-xs font-mono text-fg-subtle">
        {displayVal} / 5 stars{readOnly ? " (Read-Only)" : ""}
      </span>
    </div>
  );
}
