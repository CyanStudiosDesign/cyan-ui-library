import { notFound } from "next/navigation";
import { TemporaryDocsSidebar } from "@/module/component-doc/TemporaryDocsSidebar";
import { TemporaryOnThisPage } from "@/module/component-doc/TemporaryOnThisPage";
import { MarkdownPage } from "@/module/docs/components/MarkdownPage";
import {
  getMarkdownDoc,
  getMarkdownDocSlugs,
} from "@/module/docs/lib/getMarkdownDoc";

interface DocsRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await getMarkdownDocSlugs();

  return slugs.map((slug) => ({ slug }));
}

export default async function DocsRoute({ params }: DocsRouteProps) {
  const { slug } = await params;
  const doc = await getMarkdownDoc(slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="grid min-h-[calc(100vh-3rem)] grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_14rem]">
      <TemporaryDocsSidebar />

      <main className="min-w-0 px-6 py-12 md:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-3xl">
          <MarkdownPage doc={doc} />
        </div>
      </main>

      <TemporaryOnThisPage sections={doc.sections} />
    </div>
  );
}
