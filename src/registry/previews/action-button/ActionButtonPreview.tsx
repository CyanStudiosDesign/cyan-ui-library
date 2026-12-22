"use client";

import { useState } from "react";
import { ActionButton, type ActionButtonProps } from "@/components/ui/action-button";

type DemoProps = Pick<ActionButtonProps,
  "size" | "material" | "tempo" | "iconPosition" | "tint" | "pull" | "refraction" | "reflection" | "gap" | "color" | "highlightColor"
> & {
  fail?: boolean;
};

export function ActionButtonPreview({ size = "lg", material = "tinted", fail = false, ...props }: DemoProps = {}) {
  const [resetKey, setResetKey] = useState(0);

  async function runDemo() {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 850));
    if (fail) throw new Error("Preview failure");
  }

  return (
    <div className="relative grid min-h-52 w-full max-w-xl place-items-center rounded-radius border border-border bg-surface p-5">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle,var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] opacity-55" />
      <div className="relative flex flex-col items-center gap-5">
        <ActionButton
          {...props}
          size={size}
          material={material}
          resetKey={resetKey}
          onAction={runDemo}
          pendingLabel="Deploying"
          successLabel="Deployed"
          errorLabel="Try again"
        >
          Deploy to production
        </ActionButton>
        <button
          type="button"
          className="focus-ring-visible rounded-md px-2 py-1 text-xs text-fg-muted transition-colors hover:text-fg"
          onClick={() => setResetKey((key) => key + 1)}
        >
          Start over
        </button>
      </div>
    </div>
  );
}

export function ActionButtonDefaultPreview() {
  return <ActionButtonPreview />;
}
