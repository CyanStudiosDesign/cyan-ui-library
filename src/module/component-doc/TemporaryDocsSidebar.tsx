"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Text } from "@/components/ui/typography/Typography";
import { cn } from "@/lib/utils";
import { componentLinks, sectionLinks } from "@/module/component-doc/index";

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
    <aside className="no-scrollbar sticky top-12 hidden h-[calc(100vh-3rem)] overflow-y-auto border-r border-border bg-canvas lg:block">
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