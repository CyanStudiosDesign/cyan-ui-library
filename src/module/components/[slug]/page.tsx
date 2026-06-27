import { notFound } from "next/navigation";
import { ComponentPage } from "@/module/component-doc/ComponentPage";
import { TemporaryDocsSidebar } from "@/module/component-doc/TemporaryDocsSidebar";
import { TemporaryOnThisPage } from "@/module/component-doc/TemporaryOnThisPage";
import { componentDocs, getComponentDoc } from "@/module/content";

interface ComponentRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return componentDocs.map((doc) => ({
    slug: doc.slug,
  }));
}

const pageSections = [
  { id: "preview", title: "Preview" },
  { id: "installation", title: "Installation" },
  { id: "usage", title: "Usage" },
  { id: "examples", title: "Examples" },
  { id: "api-reference", title: "API Reference" },
];

export default async function ComponentRoute({ params }: ComponentRouteProps) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="grid h-[calc(100vh-trem)] min-h-0 grid-cols-1 overflow-hidden lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_14rem]">
      <TemporaryDocsSidebar />

      <main className="no-scrollbar h-full min-h-0 min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-2xl">
          <ComponentPage doc={doc} />
        </div>
      </main>

      <TemporaryOnThisPage sections={pageSections} />
    </div>
  );
}
