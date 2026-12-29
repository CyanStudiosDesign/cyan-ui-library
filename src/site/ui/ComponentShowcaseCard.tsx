"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Boxes, Code2, Layers, Menu, Sparkles } from "lucide-react";
import { CodeBlock } from "@/components/blocks/code-block";
import { FluidButton } from "@/components/blocks/glass-button";
import { IosBarChart } from "@/components/charts/ios-bar-chart";
import { FluidMenu } from "@/components/ui/fluid-menu";
import { WavyNavbar } from "@/components/ui/wavy-navbar";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";

export interface ShowcaseItem {
  id: string;
  title: string;
  href: string;
  color: string;
  gradient: string;
  code: string;
  preview: ReactNode;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "fluid-button",
    title: "Fluid Button",
    href: "/ui/components/glass-button",
    color: "#ea580c",
    gradient:
      "radial-gradient(circle at 75% 28%, rgba(251, 146, 60, 0.85), rgba(154, 52, 18, 0.55) 45%, #09090b 90%)",
    code: `import { FluidButton } from "@/components/blocks/glass-button";

export function Example() {
  return (
    <FluidButton material="clear" size="lg" interaction="drag">
      Fluid Button
    </FluidButton>
  );
}`,
    preview: (
      <FluidButton
        material="clear"
        size="lg"
        interaction="drag"
        onClick={() => playSound("click")}
        className="!text-white"
      >
        Fluid Button
      </FluidButton>
    ),
  },
  {
    id: "fluid-menu",
    title: "Fluid Menu",
    href: "/ui/components/fluid-menu",
    color: "#06b6d4",
    gradient:
      "radial-gradient(circle at 72% 28%, rgba(34, 211, 238, 0.75), rgba(14, 116, 144, 0.45) 45%, #09090b 90%)",
    code: `import { FluidMenu } from "@/components/ui/fluid-menu";

export function Example() {
  return (
    <FluidMenu
      corner="center"
      blobCount={3}
      alwaysShowLabels
      options={[/* ... */]}
    />
  );
}`,
    preview: (
      <FluidMenu
        corner="center"
        blobCount={3}
        centerSize={46}
        blobSize={40}
        radius={80}
        centerColor="#0ea5e9"
        alwaysShowLabels
        triggerLabel="Menu"
        triggerIcon={<Menu className="size-4" />}
        className="!h-64 !w-64"
        options={[
          {
            label: "Blocks",
            icon: <Boxes className="size-4" />,
            color: "#3b82f6",
          },
          {
            label: "Charts",
            icon: <Layers className="size-4" />,
            color: "#8b5cf6",
          },
          {
            label: "Motion",
            icon: <Sparkles className="size-4" />,
            color: "#ec4899",
          },
        ]}
      />
    ),
  },
  {
    id: "wavy-navbar",
    title: "Wavy Navbar",
    href: "/ui/components/wavy-navbar",
    color: "#f43f5e",
    gradient:
      "radial-gradient(circle at 72% 28%, rgba(251, 113, 133, 0.75), rgba(159, 18, 57, 0.45) 45%, #09090b 90%)",
    code: `import { WavyNavbar } from "@/components/ui/wavy-navbar";

export function Example() {
  return (
    <WavyNavbar
      defaultValue="overview"
      items={[
        { value: "overview", label: "Overview" },
        { value: "components", label: "Components" },
        { value: "themes", label: "Themes" },
      ]}
    />
  );
}`,
    preview: (
      <WavyNavbar
        defaultValue="overview"
        items={[
          { value: "overview", label: "Overview" },
          { value: "components", label: "Components" },
          { value: "themes", label: "Themes" },
        ]}
      />
    ),
  },
  {
    id: "bar-chart",
    title: "Bar Chart",
    href: "/ui/components/ios-bar-chart",
    color: "#a1a1aa",
    gradient:
      "radial-gradient(circle at 72% 28%, rgba(228, 228, 231, 0.4), rgba(63, 63, 70, 0.4) 45%, #09090b 90%)",
    code: `import { IosBarChart } from "@/components/charts/ios-bar-chart";

export function Example() {
  return (
    <IosBarChart
      data={[
        { label: "Mon", value: 42 },
        { label: "Tue", value: 68 },
        { label: "Wed", value: 54 },
      ]}
    />
  );
}`,
    preview: (
      <div className="w-full max-w-md px-4">
        <IosBarChart
          height={150}
          data={[
            { label: "Mon", value: 42 },
            { label: "Tue", value: 68 },
            { label: "Wed", value: 54 },
            { label: "Thu", value: 86 },
            { label: "Fri", value: 74 },
          ]}
          className="w-full"
        />
      </div>
    ),
  },
];

export default function ComponentShowcaseCard() {
  const [activeId, setActiveId] = useState(SHOWCASE_ITEMS[0].id);
  const [showCode, setShowCode] = useState(false);

  const active =
    SHOWCASE_ITEMS.find((item) => item.id === activeId) ?? SHOWCASE_ITEMS[0];

  return (
    <div className="rounded-2xl border border-border bg-surface p-3">
      {showCode ? (
        <div
          data-theme="dark"
          className="dark h-[340px] overflow-auto rounded-xl bg-[#0a0a0c]"
        >
          <CodeBlock
            code={active.code}
            language="tsx"
            showHeader={false}
            className="h-full !rounded-xl !border-zinc-800 !bg-[#0a0a0c]"
          />
        </div>
      ) : (
        <div
          style={{ background: active.gradient }}
          className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-xl border border-border/40 p-4"
        >
          {active.preview}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <Link
          href={active.href}
          onClick={() => playSound("click")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-fg-muted"
        >
          <span>{active.title}</span>
          <ArrowUpRight className="size-3.5 text-fg-muted" />
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {SHOWCASE_ITEMS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() => {
                    playSound("tick", { volume: 0.35 });
                    setActiveId(item.id);
                    setShowCode(false);
                  }}
                  style={{ backgroundColor: item.color }}
                  className={cn(
                    "size-5 cursor-pointer rounded-full transition-transform",
                    isSelected
                      ? "scale-110 ring-2 ring-fg ring-offset-2 ring-offset-surface"
                      : "opacity-80 hover:opacity-100"
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playSound("click");
              setShowCode((v) => !v);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs font-medium transition-colors",
              showCode
                ? "bg-fg text-canvas"
                : "bg-canvas text-fg-muted hover:text-fg"
            )}
          >
            <Code2 className="size-3.5" />
            <span>Code</span>
          </button>
        </div>
      </div>
    </div>
  );
}
