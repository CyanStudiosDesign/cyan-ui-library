import { Text } from "@/components/ui/typography";
import { sectionLinks } from "@/registry/navigation";
import { CodeBlock } from "@/site/docs/components/CodeBlock";
import type { MarkdownDoc } from "@/site/docs/markdown/lib/getMarkdownDoc";
import { DocsNextLink } from "./DocsNextLink";
import styles from "./MarkdownPage.module.css";

interface MarkdownPageProps {
  doc: MarkdownDoc;
}

type Segment =
  | { type: "html"; html: string }
  | { type: "code"; code: string; language?: string };

function decodeHtmlEntities(text: string): string {
  return text
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function splitMarkdownCodeBlocks(html: string): Segment[] {
  const segments: Segment[] = [];
  const pattern = /<pre><code(?:\s+class="language-([^"]+)")?>([\s\S]*?)<\/code><\/pre>/g;
  let lastIndex = 0;

  for (const match of html.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ type: "html", html: html.slice(lastIndex, start) });
    }
    segments.push({
      type: "code",
      language: match[1] || "terminal",
      code: decodeHtmlEntities(match[2]).trimEnd(),
    });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < html.length) {
    segments.push({ type: "html", html: html.slice(lastIndex) });
  }

  return segments;
}

export function MarkdownPage({ doc }: MarkdownPageProps) {
  const currentIndex = sectionLinks.findIndex(
    (link) => link.href === `/docs/${doc.slug}`,
  );
  const nextPage =
    currentIndex >= 0 ? sectionLinks[currentIndex + 1] : undefined;
  const segments = splitMarkdownCodeBlocks(doc.contentHtml);

  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Text variant="h1">{doc.title}</Text>

        {doc.description ? <Text variant="para">{doc.description}</Text> : null}
      </header>

      <div className="flex min-w-0 flex-col gap-4">
        {segments.map((segment, index) =>
          segment.type === "code" ? (
            <CodeBlock
              key={index}
              code={segment.code}
              language={segment.language}
            />
          ) : (
            <div
              key={index}
              className={styles.content}
              dangerouslySetInnerHTML={{ __html: segment.html }}
            />
          ),
        )}
      </div>

      {nextPage ? (
        <DocsNextLink href={nextPage.href} title={nextPage.title} />
      ) : null}
    </article>
  );
}
