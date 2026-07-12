import { redirect } from "next/navigation";
import { componentDocs } from "@/module/content";

interface LegacyComponentRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return componentDocs.map((doc) => ({
    slug: doc.slug,
  }));
}

export default async function LegacyComponentRoute({
  params,
}: LegacyComponentRouteProps) {
  const { slug } = await params;

  redirect(`/docs/component/${slug}`);
}
