import {
  CodeBlock,
  type CodeLanguage,
} from "@/components/blocks/code-block";
import { Text } from "@/components/ui/typography";
import { sectionLinks } from "@/registry/navigation";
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
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec) =>
      String.fromCodePoint(parseInt(dec, 10)),
    )
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&");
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

function normalizeMarkdownLanguage(lang?: string): CodeLanguage {
  if (!lang) return "terminal";
  switch (lang.toLowerCase()) {
    case "js":
      return "javascript";
    case "ts":
      return "typescript";
    case "md":
      return "markdown";
    case "yml":
      return "yaml";
    case "sh":
    case "zsh":
    case "shell":
      return "bash";
    default:
      return lang.toLowerCase() as CodeLanguage;
  }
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
        {segments.map((segment, index) => {
          if (segment.type !== "code") {
            return (
              <div
                key={index}
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: segment.html }}
              />
            );
          }
          const lang = normalizeMarkdownLanguage(segment.language);
          return (
            <CodeBlock
              key={index}
              code={segment.code}
              language={lang}
              showLineNumbers={lang !== "bash" && lang !== "terminal"}
            />
          );
        })}
      </div>

      {nextPage ? (
        <DocsNextLink href={nextPage.href} title={nextPage.title} />
      ) : null}
    </article>
  );
}
