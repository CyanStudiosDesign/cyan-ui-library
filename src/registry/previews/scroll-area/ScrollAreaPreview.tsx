"use client";

import ScrollArea from "@/components/ui/scroll-area/ScrollArea";

export function ScrollAreaDefaultPreview() {
  return (
    <div className="">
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
    <div className="">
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
    <div className="">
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

// --- Add-on Section: Extra Combined Document Previews ---
export function ScrollAreaVariantsPreview() {
  const versions = ["v1.2.0", "v1.1.9", "v1.1.8", "v1.1.7", "v1.1.6"];
  const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple", "Kiwi"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mx-auto">
      {/* Category 1: Compact Version Log List */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Compact Log History</span>
        <ScrollArea title="Versions" items={versions} height="200px" />
      </div>

      {/* Category 2: Taller Display Viewport Area */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Expanded Dataset Track</span>
        <ScrollArea title="Fruits Inventory" items={fruits} height="320px" />
      </div>
    </div>
  );
}