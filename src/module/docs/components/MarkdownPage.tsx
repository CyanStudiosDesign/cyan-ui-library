import { Text } from "@/components/ui/typography/Typography";
import type { MarkdownDoc } from "@/module/docs/lib/getMarkdownDoc";
import styles from "./MarkdownPage.module.css";

interface MarkdownPageProps {
  doc: MarkdownDoc;
}

export function MarkdownPage({ doc }: MarkdownPageProps) {
  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Text variant="h1">{doc.title}</Text>

        {doc.description ? (
          <Text variant="para">{doc.description}</Text>
        ) : null}
      </header>

      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
      />
    </article>
  );
}
