"use client";

import ScrollArea from "@/components/ui/scrollArea/ScrollArea";

export function ScrollAreaDefaultPreview() {
  return (
    <div className="w-full max-w-sm">
      <ScrollArea
        title="Tags"
        items={[
          "v1.2.0-beta.50",
          "v1.2.0-beta.49",
          "v1.2.0-beta.48",
          "v1.2.0-beta.47",
          "v1.2.0-beta.46",
          "v1.2.0-beta.45",
        ]}
        height="240px"
      />
    </div>
  );
}

export function ScrollAreaReleasesPreview() {
  return (
    <div className="w-full max-w-sm">
      <ScrollArea
        title="Release History"
        items={[
          "v2.0.0",
          "v1.9.8",
          "v1.9.7",
          "v1.9.6",
          "v1.9.5",
          "v1.9.4",
          "v1.9.3",
          "v1.9.2",
        ]}
        height="240px"
      />
    </div>
  );
}

export function ScrollAreaDependenciesPreview() {
  return (
    <div className="w-full max-w-sm">
      <ScrollArea
        title="Dependencies"
        items={[
          "react",
          "next",
          "tailwindcss",
          "typescript",
          "framer-motion",
          "radix-ui",
          "clsx",
          "lucide-react",
        ]}
        height="240px"
      />
    </div>
  );
}
