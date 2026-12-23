import type { ReactNode } from "react";
import { DocsNavigationTree } from "@/site/docs/components/DocsNavigation";
import { branchedDocsNavigation } from "@/registry/navigation";

type DocsLayoutProps = {
  children: ReactNode;
};

export default function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="sticky top-20 flex h-[calc(100dvh-5rem)] w-full flex-col overflow-hidden bg-canvas text-fg xl:flex-row">
      <aside className="m-4 hidden w-64 shrink-0 overflow-y-auto overscroll-contain rounded-radius border border-border bg-surface p-4 xl:block">
        <DocsNavigationTree sections={branchedDocsNavigation} />
      </aside>
      <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 overflow-hidden xl:grid-cols-[minmax(0,1fr)_14rem]">
        {children}
      </div>
    </div>
  );
}
