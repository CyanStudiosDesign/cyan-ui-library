import { notFound } from "next/navigation";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { MarkdownPage } from "@/site/docs/markdown/components/MarkdownPage";
import {
  getMarkdownDoc,
  getMarkdownDocSlugs,
} from "@/site/docs/markdown/lib/getMarkdownDoc";

interface DocsRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await getMarkdownDocSlugs();

  return slugs
    .filter((slug) => slug !== "installation")
    .map((slug) => ({ slug }));
}

export default async function DocsRoute({ params }: DocsRouteProps) {
  const { slug } = await params;
  const doc = await getMarkdownDoc(slug);

  if (!doc) {
    notFound();
  }
  return (
    <>
      <main className="no-scrollbar h-full min-h-0 min-w-0 overflow-y-auto overscroll-contain px-6 py-12 md:px-8 lg:px-12">
        <div className="mx-auto max-w-xl">
          <MarkdownPage doc={doc} />
        </div>
      </main>

      <TemporaryOnThisPage sections={doc.sections} />
    </>
  );
}
