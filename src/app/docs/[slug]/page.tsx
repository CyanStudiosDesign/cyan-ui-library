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
    <div className="grid h-[calc(100vh-5rem)] w-full grid-cols-1 overflow-hidden lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_14rem]">
      <TemporaryDocsSidebar />

      {/* Removed redundant height calculation and conflicting max-w */}
      <main className="no-scrollbar h-full min-w-0  px-auto overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <div className="mx-auto max-w-xl">
          <MarkdownPage doc={doc} />
        </div>
      </main>

      <TemporaryOnThisPage sections={doc.sections} />
    </div>
  );
}
