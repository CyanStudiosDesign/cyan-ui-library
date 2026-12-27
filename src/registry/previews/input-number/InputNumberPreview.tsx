"use client";

import React from "react";
import { InputNumber } from "@/components/ui/input-number";

export function InputNumberHorizontalPreview() {
  const [value, setValue] = React.useState(12);
  return (
    <div className="w-full max-w-xl flex justify-center mx-auto">
      <InputNumber value={value} onChange={setValue} negative />
    </div>
  );
}
