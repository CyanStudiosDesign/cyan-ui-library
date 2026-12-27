"use client";

import { useState } from "react";
import { ChatComposer } from "./ChatComposer";

export function Playground({ values }: { values: Record<string, string> }) {
  const wavy = values.wavy !== "false";
  const liquid = values.liquid === "true";
  const showAttach = values.showAttach !== "false";
  const placeholder = values.placeholder || "Ask Deckster";
  const [lastSent, setLastSent] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-md flex-col gap-3 p-4">
      <ChatComposer
        wavy={wavy}
        liquid={liquid}
        showAttach={showAttach}
        placeholder={placeholder}
        onSend={(msg) => setLastSent(msg)}
      />
      {lastSent && (
        <p className="text-center text-xs text-fg-muted">
          Sent: <span className="font-medium text-fg">{lastSent}</span>
        </p>
      )}
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full max-w-md p-2">
      <ChatComposer placeholder="Ask Deckster" wavy />
    </div>
  );
}
