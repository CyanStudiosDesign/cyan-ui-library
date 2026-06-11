"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Text } from "@/components/ui/typography/Typography";
import { cn } from "@/lib/utils";

const sectionLinks = [
  { title: "Introduction", href: "/docs" },
  { title: "Components", href: "/components/alert" },
  { title: "Installation", href: "/docs/installation" },
  { title: "Theming", href: "/docs/theming" },
  { title: "CLI", href: "/docs/cli" },
];

const componentLinks = [
  { title: "Accordion", href: "/components/accordion" },
  { title: "Alert", href: "/components/alert" },
  { title: "Aspect Ratio", href: "/components/aspect-ratio" },
  { title: "Avatar", href: "/components/avatar" },
  { title: "Badge", href: "/components/badge" },
  { title: "Button", href: "/components/button" },
  { title: "Calendar", href: "/components/calendar" },
  { title: "Card", href: "/components/card" },
  { title: "Carousel", href: "/components/carousel" },
  { title: "Chart", href: "/components/chart" },
  { title: "Check Box", href: "/components/checkbox" },
  { title: "Collapsible", href: "/components/collapsible" },
  { title: "Command Menu", href: "/components/command-menu" },
  { title: "Context Menu", href: "/components/context-menu" },
  { title: "Dialog", href: "/components/dialog" },
  { title: "Drawer", href: "/components/drawer" },
  { title: "Drop Down Menu", href: "/components/dropdown-menu" },
  { title: "Field Label", href: "/components/field-label" },
  { title: "Input Group", href: "/components/input-group" },
  { title: "Input Number", href: "/components/input-number" },
  { title: "Input OTP", href: "/components/input-otp" },
  { title: "Marquee", href: "/components/marquee" },
  { title: "Navigation Menu", href: "/components/navigation-menu" },

];

export function TemporaryDocsSidebar() {
  const pathname = usePathname();

  function renderLinks(
    links: Array<{ title: string; href: string }>,
  ) {
    return links.map((link) => {
      const isActive = pathname === link.href;

      return (
        <li key={link.href}>
          <Link
            href={link.href}
            className={cn(
              "focus-ring-visible block rounded-md px-3 py-2 transition-colors",
              isActive
                ? "bg-subtle text-fg"
                : "text-fg-muted hover:bg-subtle hover:text-fg",
            )}
          >
            <Text
              variant="small"
              className={isActive ? "text-fg" : undefined}
            >
              {link.title}
            </Text>
          </Link>
        </li>
      );
    });
  }

  return (
    <aside className="sticky top-12 hidden h-[calc(100vh-3rem)] overflow-y-auto border-r border-border bg-canvas lg:block">
      <nav
        className="w-60 px-4 py-8"
        aria-label="Documentation navigation"
      >
        <div>
          <Text variant="overline" className="px-3">
            Sections
          </Text>

          <ul className="mt-3 space-y-1">
            {renderLinks(sectionLinks)}
          </ul>
        </div>

        <div className="mt-8">
          <Text variant="overline" className="px-3">
            Components
          </Text>

          <ul className="mt-3 space-y-1">
            {renderLinks(componentLinks)}
          </ul>
        </div>
      </nav>
    </aside>
  );
}