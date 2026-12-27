"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input, type InputSize, type InputVariant } from "./Inputgroup";

export {
  InputGroupDefaultPreview,
  InputVariantsPreview,
  InputSizesStatesPreview,
} from "@/registry/previews/input-group/InputGroupPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const [val, setVal] = useState("");
  const variant = (values.variant || "outline") as InputVariant;
  const inputSize = (values.inputSize || "md") as InputSize;
  const showIcon = values.showIcon !== "false";
  const hasError = values.hasError === "true";

  return (
    <div className="w-full max-w-sm mx-auto">
      <Input
        variant={variant}
        inputSize={inputSize}
        icon={showIcon ? Search : undefined}
        hasError={hasError}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Enter name"
      />
    </div>
  );
}
