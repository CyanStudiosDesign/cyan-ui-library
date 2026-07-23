import { Text } from "@/components/ui/typography/Typography";
import { sectionLinks } from "@/site/docs/components";
import type { MarkdownDoc } from "@/site/docs/markdown/lib/getMarkdownDoc";
import { DocsNextLink } from "./DocsNextLink";
import styles from "./MarkdownPage.module.css";

interface MarkdownPageProps {
  doc: MarkdownDoc;
}

export function MarkdownPage({ doc }: MarkdownPageProps) {
  const currentIndex = sectionLinks.findIndex(
    (link) => link.href === `/docs/${doc.slug}`,
  );
  const nextPage =
    currentIndex >= 0 ? sectionLinks[currentIndex + 1] : undefined;

  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Text variant="h1">{doc.title}</Text>

        {doc.description ? <Text variant="para">{doc.description}</Text> : null}
      </header>

      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
      />

      {nextPage ? (
        <DocsNextLink href={nextPage.href} title={nextPage.title} />
      ) : null}
    </article>
  );
}
