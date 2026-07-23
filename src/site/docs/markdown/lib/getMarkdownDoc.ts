import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export interface MarkdownDoc {
  slug: string;
  title: string;
  description: string;
  contentHtml: string;
  sections: MarkdownSection[];
}

export interface MarkdownSection {
  id: string;
  title: string;
}

const docsDirectory = path.join(
  process.cwd(),
  "src/site/docs/markdown/content",
);

export async function getMarkdownDoc(
  slug: string,
): Promise<MarkdownDoc | null> {
  const safeSlug = slug.replace(/[^a-z0-9-]/g, "");
  const filePath = path.join(docsDirectory, `${safeSlug}.md`);

  try {
    const fileContents = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(fileContents);
    const processedContent = await remark().use(html).process(content);
    const sections = getMarkdownSections(content);
    const contentHtml = addHeadingIds(
      processedContent.toString(),
      sections,
    );

    return {
      slug: safeSlug,
      title: typeof data.title === "string" ? data.title : safeSlug,
      description:
        typeof data.description === "string" ? data.description : "",
      contentHtml,
      sections,
    };
  } catch (error) {
    const fileError = error as NodeJS.ErrnoException;

    if (fileError.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

export async function getMarkdownDocSlugs(): Promise<string[]> {
  const files = await fs.readdir(docsDirectory);

  return files
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function getMarkdownSections(content: string): MarkdownSection[] {
  const sections: MarkdownSection[] = [];
  const usedIds = new Map<string, number>();
  let insideCodeBlock = false;

  for (const line of content.split("\n")) {
    if (line.trimStart().startsWith("```")) {
      insideCodeBlock = !insideCodeBlock;
      continue;
    }

    if (insideCodeBlock) {
      continue;
    }

    const headingMatch = line.match(/^##\s+(.+?)\s*$/);

    if (!headingMatch) {
      continue;
    }

    const title = headingMatch[1]
      .replace(/[`*_~[\]]/g, "")
      .replace(/\(([^)]+)\)/g, "")
      .trim();
    const baseId = slugify(title) || "section";
    const duplicateCount = usedIds.get(baseId) ?? 0;
    const id =
      duplicateCount === 0
        ? baseId
        : `${baseId}-${duplicateCount + 1}`;

    usedIds.set(baseId, duplicateCount + 1);
    sections.push({ id, title });
  }

  return sections;
}

function addHeadingIds(
  contentHtml: string,
  sections: MarkdownSection[],
): string {
  let headingIndex = 0;

  return contentHtml.replace(/<h2>/g, () => {
    const section = sections[headingIndex];
    headingIndex += 1;

    return section
      ? `<h2 id="${section.id}">`
      : "<h2>";
  });
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
