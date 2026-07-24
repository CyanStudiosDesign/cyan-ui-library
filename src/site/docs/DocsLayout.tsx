import type { ReactNode } from "react";
import { DocsSidebar } from "@/site/docs/components/DocsSidebar";
import { docsNavigation } from "@/registry/navigation";

type DocsLayoutProps = {
  children: ReactNode;
};

export default function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="flex h-[calc(100dvh-5rem)] w-full flex-col overflow-hidden bg-canvas text-fg lg:flex-row">
      <DocsSidebar sections={docsNavigation} />
      <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 overflow-hidden xl:grid-cols-[minmax(0,1fr)_14rem]">
        {children}
      </div>
    </div>
  );
}
