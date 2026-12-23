"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BranchedMenu } from "@/components/ui/branched-menu";
import Badge from "@/components/ui/badge";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { NavigationSection } from "@/registry/navigation";

export function DocsNavigationTree({ sections, visible = true, width = 264, onNavigate }: {
  sections: readonly NavigationSection[];
  visible?: boolean;
  width?: number;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = useRef<HTMLElement>(null);
  const items = useMemo(() => sections.map(({ title, items }) => ({
    label: title,
    children: items.map(({ title, href, isNew }) => ({
      label: title,
      badge: isNew ? (
        <Badge
          variant="info"
          severity="subtle"
          size="sm"
          className="px-1.5 py-0.5 text-[10px] leading-none"
        >
          NEW
        </Badge>
      ) : undefined,
      value: href,
      href,
    })),
  })), [sections]);
  const activeValue = items
    .flatMap(({ children }) => children)
    .reduce((best, { href }) => (
      (pathname === href || pathname.startsWith(`${href}/`)) && href.length > best.length ? href : best
    ), "");
  const activeGroup = items.findIndex(({ children }) => children.some(({ href }) => href === activeValue));

  useEffect(() => {
    if (!visible) return;
    const frame = requestAnimationFrame(() => {
      nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeValue, visible]);

  return (
    <nav ref={nav} aria-label="Documentation navigation">
      <BranchedMenu
        items={items}
        activeValue={activeValue}
        defaultOpen={activeGroup > 0 ? [0, activeGroup] : 0}
        width={width}
        rowHeight={34}
        indent={20}
        trunk={12}
        fontSize={14}
        onLinkClick={(event, item) => {
          if (!item.href) return;
          event.preventDefault();
          onNavigate?.();
          if (pathname !== item.href) router.push(item.href);
        }}
      />
    </nav>
  );
}

export function MobileDocsNavigation({ sections }: { sections: readonly NavigationSection[] }) {
  const pathname = usePathname();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Sheet side="top" open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open documentation menu"
        className="focus-ring-visible grid size-10 place-items-center rounded-full border border-border bg-surface p-0 text-fg hover:bg-subtle"
      >
        <Menu aria-hidden="true" size={20} />
      </SheetTrigger>
      <SheetContent aria-labelledby={titleId} className="max-h-[85dvh] rounded-b-radius px-4 pb-6 sm:px-6 xl:hidden">
        <div className="mx-auto max-w-lg">
          <SheetHeader><SheetTitle id={titleId}>Documentation</SheetTitle></SheetHeader>
          <DocsNavigationTree sections={sections} visible={open} width={420} onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
