"use client";

import { useRef } from "react";
import { TerminalPlay, type TerminalPlayHandle, type TerminalPlayProps } from "@/components/blocks/terminal-play";

type PreviewProps = Pick<TerminalPlayProps, "chrome" | "theme" | "loop">;

export function TerminalPlayPreview({ loop = false, ...props }: PreviewProps = {}) {
  const replay = useRef<TerminalPlayHandle>(null);
  return (
    <div className="grid w-full min-w-0 max-w-xl gap-3">
      <TerminalPlay ref={replay} loop={loop} {...props} />
      <div className="flex flex-wrap gap-2">
        {(["Play", "Pause", "Restart", "Skip"] as const).map((action) => (
          <button key={action} type="button" className="focus-ring-visible rounded-radius border border-border bg-surface px-3 py-1.5 text-xs text-fg hover:bg-subtle"
            onClick={() => {
              const control = { Play: "play", Pause: "pause", Restart: "restart", Skip: "skip" } as const;
              replay.current?.[control[action]]();
            }}
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TerminalPlayDefaultPreview() {
  return <TerminalPlayPreview />;
}
