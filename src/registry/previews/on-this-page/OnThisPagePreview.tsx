"use client";

import { useId } from "react";
import { OnThisPage } from "@/components/ui/on-this-page";

const chapters = [
  ["Overview", "A neighborhood library is turning an unused courtyard into an outdoor reading room."],
  ["Layout", "Two long benches frame a shaded path. A smaller table offers space for a book and a cup of coffee."],
  ["Materials", "The benches use local cedar, with rounded corners and enough space underneath for leaves to clear."],
  ["Planting", "Low grasses leave the path visible. Taller planters give the reading table a little privacy."],
  ["Opening day", "Bring a book to swap. The courtyard opens after the Saturday morning story hour."],
];

export function OnThisPagePreview({ showNumbers = true, lineWidth }: { showNumbers?: boolean; lineWidth?: number } = {}) {
  const id = useId();
  const sections = chapters.map(([title], index) => ({ title, id: `${id}-chapter-${index}` }));
  const scrollRootId = `${id}-article`;

  return (
    <div className="grid w-full max-w-2xl grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-radius border border-border bg-surface">
      <OnThisPage sections={sections} scrollRootId={scrollRootId} offset={16} showNumbers={showNumbers} lineWidth={lineWidth} updateHash={false} className="p-3 sm:p-5" />
      <div id={scrollRootId} tabIndex={0} aria-label="Reading room project" className="focus-ring-visible max-h-[460px] overflow-auto border-s border-border bg-canvas px-4 sm:px-6">
        {chapters.map(([title, text], index) => (
          <section key={title} id={sections[index].id} className="min-h-60 border-b border-border py-6 last:border-0">
            <h3 className="font-semibold text-fg">{title}</h3>
            <p className="mt-2 text-sm text-fg-muted">{text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

export function OnThisPageDefaultPreview() {
  return <OnThisPagePreview />;
}
