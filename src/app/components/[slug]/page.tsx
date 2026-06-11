import { notFound } from "next/navigation";
import { ComponentPage } from "@/components/component-docs/ComponentPage";
import { TemporaryDocsSidebar } from "@/components/component-docs/TemporaryDocsSidebar";    
import { TemporaryOnThisPage } from "@/components/component-docs/TemporaryOnThisPage";
import {
  componentDocs,
  getComponentDoc,
} from "@/content/components";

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

export default async function ComponentRoute({
  params,
}: ComponentRouteProps) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);

  if (!doc) {
    notFound();
  }

return (
  <div className="grid min-h-[calc(100vh-3rem)] grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_14rem]">
    <TemporaryDocsSidebar />

    <main className="min-w-0 px-6 py-12 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-4xl">
        <ComponentPage doc={doc} />
      </div>
    </main>

    <TemporaryOnThisPage sections={pageSections} />
  </div>
);
}