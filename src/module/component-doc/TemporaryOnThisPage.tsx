"use client";

import { useEffect, useState } from "react";
import { Text } from "@/components/ui/typography/Typography";
import { cn } from "@/lib/utils";

interface PageSection {
  id: string;
  title: string;
}

interface TemporaryOnThisPageProps {
  sections: PageSection[];
}

export function TemporaryOnThisPage({
  sections,
}: TemporaryOnThisPageProps) {
  const [activeSection, setActiveSection] = useState(
    sections[0]?.id ?? "",
  );

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find(
          (entry) => entry.isIntersecting,
        );

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sections]);

  function scrollToSection(
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) {
    event.preventDefault();

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${id}`);
    setActiveSection(id);
  }

  return (
    <aside className="sticky top-12 hidden h-[calc(100vh-3rem)] overflow-y-auto xl:block no-scrollbar">
      <nav
        className="w-56 px-6 py-12"
        aria-label="On this page"
      >
        <Text variant="overline">On this page</Text>

        <ul className="mt-4 space-y-1">
          {sections.map((section) => {
            const isActive = activeSection === section.id;

            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) =>
                    scrollToSection(event, section.id)
                  }
                  className={cn(
                    "focus-ring-visible block rounded-md px-2 py-1.5 transition-colors",
                    isActive
                      ? "text-fg"
                      : "text-fg-muted hover:text-fg",
                  )}
                >
                  <Text
                    variant="small"
                    className={isActive ? "text-fg" : undefined}
                  >
                    {section.title}
                  </Text>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}   