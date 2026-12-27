"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ActionButton, type ActionButtonProps } from "@/components/ui/action-button";
import { Transition } from "@/lib/animate";

type DemoProps = Pick<ActionButtonProps,
  "size" | "material" | "tempo" | "iconPosition" | "tint" | "pull" | "refraction" | "reflection" | "gap" | "color" | "highlightColor"
> & {
  fail?: boolean;
};

export function ActionButtonPreview({ size = "lg", material = "tinted", fail = false, ...props }: DemoProps = {}) {
  const [resetKey, setResetKey] = useState(0);
  const [showReset, setShowReset] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function runDemo() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setShowReset(false);
    await new Promise<void>((resolve) => window.setTimeout(resolve, 850));
    if (fail) throw new Error("Preview failure");
    timerRef.current = window.setTimeout(() => {
      setShowReset(true);
    }, 1000);
  }

  return (
    <div className="relative grid min-h-40 w-full place-items-center p-4">
      <div className="relative flex flex-col items-center">
        <ActionButton
          {...props}
          size={size}
          material={material}
          resetAfter={0}
          resetKey={resetKey}
          onAction={runDemo}
          pendingLabel="Deploying"
          successLabel="Deployed"
          errorLabel="Try again"
        >
          Deploy to production
        </ActionButton>

        <Transition
          show={showReset}
          type="fade"
          duration={200}
          className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap"
        >
          <button
            type="button"
            className="focus-ring-visible inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-fg-muted transition-colors hover:text-fg"
            onClick={() => {
              if (timerRef.current) {
                window.clearTimeout(timerRef.current);
                timerRef.current = null;
              }
              setShowReset(false);
              setResetKey((key) => key + 1);
            }}
          >
            <span className="inline-flex size-4 items-center justify-center rounded-full border border-border bg-surface">
              <RotateCcw className="size-2.5" />
            </span>
            <span>Reset</span>
          </button>
        </Transition>
      </div>
    </div>
  );
}

export function ActionButtonDefaultPreview() {
  return <ActionButtonPreview />;
}
