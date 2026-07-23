import { notFound } from "next/navigation";
import { ComponentPage } from "@/site/docs/components/ComponentPage";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { componentDocs, getComponentDoc } from "@/registry/components";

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

export default async function DocsComponentRoute({ params }: ComponentRouteProps) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);

  if (!doc) {
    notFound();
  }

  return (
    <>
      <main className="no-scrollbar h-full min-h-0 min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-2xl">
          <ComponentPage doc={doc} />
        </div>
      </main>

      <TemporaryOnThisPage sections={pageSections} />
    </>
  );
}
