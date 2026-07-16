"use client";

import { BookOpen, Box, Palette } from "lucide-react";
import SearchCommand, {
  type SearchCommandItem,
} from "@/components/ui/search-command/SearchCommand";

const exampleItems: SearchCommandItem[] = [
  {
    id: "introduction",
    label: "Introduction",
    description: "Learn the core ideas behind the library.",
    group: "Documentation",
    keywords: ["start", "overview"],
    icon: <BookOpen className="size-4" />,
  },
  {
    id: "button",
    label: "Button",
    description: "Actions, links, and interactive controls.",
    group: "Components",
    keywords: ["action", "control"],
    icon: <Box className="size-4" />,
  },
  {
    id: "theming",
    label: "Theming",
    description: "Customize tokens, colors, and surfaces.",
    group: "Guides",
    keywords: ["dark", "color", "tokens"],
    icon: <Palette className="size-4" />,
  },
];

export function SearchCommandDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <SearchCommand
        items={exampleItems}
        shortcut={false}
        triggerLabel="Search documentation"
        onSelect={(item) => console.log("Selected", item.label)}
      />
    </div>
  );
}
