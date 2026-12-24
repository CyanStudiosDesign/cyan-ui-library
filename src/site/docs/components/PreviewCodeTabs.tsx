"use client";

import { Code, Eye } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { WavyNavbar } from "@/components/ui/wavy-navbar";
import { cn } from "@/lib/cn";
import { CodeBlock } from "./CodeBlock";

export function PreviewCodeTabs({
  title,
  preview,
  code,
  language = "tsx",
  previewClassName,
}: {
  title: string;
  preview: ReactNode;
  code: string;
  language?: string;
  previewClassName?: string;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;

    const updateHeight = () => {
      setHeight(node.getBoundingClientRect().height);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);

    return () => observer.disconnect();
  }, [tab]);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="w-fit">
        <WavyNavbar
          aria-label={`${title} viewer`}
          size="sm"
          value={tab}
          onValueChange={(next) => {
            if (next === "preview" || next === "code") {
              setAnimating(true);
              setTab(next);
            }
          }}
          items={[
            {
              value: "preview",
              label: (
                <>
                  <Eye aria-hidden="true" className="size-3.5" />
                  Preview
                </>
              ),
            },
            {
              value: "code",
              label: (
                <>
                  <Code aria-hidden="true" className="size-3.5" />
                  Code
                </>
              ),
            },
          ]}
        />
      </div>

      <div
        onTransitionEnd={(event) => {
          if (event.propertyName === "height") setAnimating(false);
        }}
        className={cn(
          "transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          animating ? "overflow-hidden" : "overflow-visible",
        )}
        style={height !== undefined ? { height } : undefined}
      >
        <div ref={contentRef}>
          {tab === "preview" ? (
            previewClassName ? (
              <div className={cn(previewClassName)}>{preview}</div>
            ) : (
              preview
            )
          ) : (
            <CodeBlock code={code} language={language} />
          )}
        </div>
      </div>
    </div>
  );
}
