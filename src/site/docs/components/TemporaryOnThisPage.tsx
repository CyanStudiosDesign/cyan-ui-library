import { OnThisPage, type PageSection } from "@/components/ui/on-this-page";

export function TemporaryOnThisPage({ sections }: { sections: readonly PageSection[] }) {
  return (
    <aside className="sticky top-12 hidden h-full overflow-y-auto bg-canvas/40 xl:block no-scrollbar">
      <OnThisPage sections={sections} className="w-56 px-6 py-12" />
    </aside>
  );
}
