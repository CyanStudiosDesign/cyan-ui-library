import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ComponentPage } from "@/site/docs/components/ComponentPage";
import { componentPlaygrounds } from "@/site/docs/components/playgrounds";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { UniversalPlayground } from "@/site/docs/components/UniversalPlayground";
import { getInstallationData } from "@/site/docs/components/installation-files";
import { playgroundConfigMap } from "@/registry/_generated/playground-configs";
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
  { id: "api-reference", title: "API Reference" },
  { id: "examples", title: "Examples" },
];

export default async function DocsComponentRoute({ params }: ComponentRouteProps) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);

  if (!doc) {
    notFound();
  }

  const installation = getInstallationData(slug);
  const CustomPlayground = componentPlaygrounds[slug];
  const hasPlayground = Boolean(CustomPlayground || playgroundConfigMap[slug]);
  const hasBottomExamples = doc.examples.length > 1;
  const sections = hasPlayground
    ? [
        pageSections[0],
        { id: "customize", title: "Customize" },
        ...pageSections.filter(({ id }) => id !== "preview" && id !== "examples"),
        ...(hasBottomExamples ? [{ id: "examples", title: "Examples" }] : []),
      ]
    : hasBottomExamples
      ? pageSections
      : pageSections.filter(({ id }) => id !== "examples");

  return (
    <>
      <main className="no-scrollbar h-full min-h-0 min-w-0 overflow-y-auto overscroll-contain px-6 py-12 md:px-8 lg:px-12">
        <div className={hasPlayground ? "mx-auto w-full max-w-4xl" : "mx-auto w-full max-w-2xl"}>
          <ComponentPage
            doc={doc}
            installation={installation}
            playground={hasPlayground ? (
              <Suspense fallback={<div role="status" className="grid min-h-72 place-items-center text-sm text-fg-muted">Loading preview…</div>}>
                {CustomPlayground ? (
                  <CustomPlayground importCode={doc.usage.importCode} />
                ) : (
                  <UniversalPlayground
                    slug={doc.slug}
                    title={doc.title}
                    importCode={doc.usage.importCode}
                  />
                )}
              </Suspense>
            ) : undefined}
          />
        </div>
      </main>

      <TemporaryOnThisPage sections={sections} />
    </>
  );
}
