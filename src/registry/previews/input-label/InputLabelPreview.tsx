"use client";

import { useState } from "react";

import { InputLabel } from "@/components/ui/input-label"; // adjust to your alias, e.g. "@/components/<category>/input-label"

export function InputLabelPreview() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <InputLabel
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <InputLabel label="Full name" placeholder="Ada Lovelace" />
      <InputLabel label="Username" invalid defaultValue="ab" />
      <InputLabel label="Disabled" disabled defaultValue="Read only" />
    </div>
  );
}

export default InputLabelPreview;
