"use client";

import { WavyNavbar, type WavyNavbarProps } from "@/components/ui/wavy-navbar";
import { wavyNavbarItems } from "@/registry/components/wavy-navbar";

type PreviewProps = Pick<WavyNavbarProps, "defaultValue" | "hoverPreview" | "smoothness">;

export function WavyNavbarPreview(props: PreviewProps = {}) {
  return (
    <div className="flex min-w-0 w-full max-w-2xl items-center justify-center p-4">
      <div className="min-w-0 max-w-full">
        <WavyNavbar key={props.defaultValue} items={wavyNavbarItems} aria-label="Product views" {...props} />
      </div>
    </div>
  );
}
