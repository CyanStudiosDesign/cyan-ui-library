import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ComponentPage } from "@/site/docs/components/ComponentPage";
import { componentPlaygrounds } from "@/site/docs/components/playgrounds";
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

  const Playground = componentPlaygrounds[slug];
  const sections = Playground
    ? [
        pageSections[0],
        { id: "customize", title: "Customize" },
        ...pageSections.filter(({ id }) => id !== "preview" && id !== "examples"),
      ]
    : pageSections;

  return (
    <>
      <main className="no-scrollbar h-full min-h-0 min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <div className={Playground ? "mx-auto w-full max-w-4xl" : "mx-auto w-full max-w-2xl"}>
          <ComponentPage
            doc={doc}
            playground={Playground ? (
              <Suspense fallback={<div role="status" className="grid min-h-72 place-items-center text-sm text-fg-muted">Loading preview…</div>}>
                <Playground importCode={doc.usage.importCode} />
              </Suspense>
            ) : undefined}
          />
        </div>
      </main>

      <TemporaryOnThisPage sections={sections} />
    </>
  );
}
