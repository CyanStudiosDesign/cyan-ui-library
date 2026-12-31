import {
  CodeBlock,
  type CodeLanguage,
} from "@/components/blocks/code-block";
import styles from "./BlogArticle.module.css";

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
  const pattern =
    /<pre><code(?:\s+class="language-([^"]+)")?>([\s\S]*?)<\/code><\/pre>/g;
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

function normalizeLanguage(lang?: string): CodeLanguage {
  if (!lang) return "terminal";
  const normalized = lang.toLowerCase();
  if (normalized === "ts") return "typescript";
  if (normalized === "js") return "javascript";
  if (normalized === "sh" || normalized === "shell" || normalized === "zsh") {
    return "bash";
  }
  if (
    normalized === "tsx" ||
    normalized === "jsx" ||
    normalized === "typescript" ||
    normalized === "javascript" ||
    normalized === "bash" ||
    normalized === "terminal" ||
    normalized === "json" ||
    normalized === "css" ||
    normalized === "html" ||
    normalized === "go" ||
    normalized === "sql"
  ) {
    return normalized as CodeLanguage;
  }
  return "terminal";
}

export function BlogArticle({ contentHtml }: { contentHtml: string }) {
  const segments = splitMarkdownCodeBlocks(contentHtml);

  return (
    <div className={styles.content}>
      {segments.map((segment, index) =>
        segment.type === "code" ? (
          <div key={`code-${index}`} className="my-6">
            <CodeBlock
              code={segment.code}
              language={normalizeLanguage(segment.language)}
            />
          </div>
        ) : (
          <div
            key={`html-${index}`}
            dangerouslySetInnerHTML={{ __html: segment.html }}
          />
        ),
      )}
    </div>
  );
}
