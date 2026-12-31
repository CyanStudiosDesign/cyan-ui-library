import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  type Timestamp,
} from "firebase/firestore";
import { remark } from "remark";
import html from "remark-html";
import { db } from "./firebase";

export interface BlogAuthor {
  name: string;
  role?: string;
  avatar?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  content: string;
  coverImage?: string;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt?: string;
  author: BlogAuthor;
}

export interface BlogPostWithHtml extends BlogPost {
  contentHtml: string;
}

function toIsoDate(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof (value as Timestamp).toDate === "function"
  ) {
    return (value as Timestamp).toDate().toISOString();
  }
  if (value instanceof Date) return value.toISOString();
  return "";
}

function normalizeBlogDoc(
  id: string,
  data: Record<string, unknown>,
): BlogPost {
  const rawAuthor =
    typeof data.author === "object" && data.author !== null
      ? (data.author as Record<string, unknown>)
      : {};

  const rawContent = typeof data.content === "string" ? data.content : "";
  // Normalize literal "\n" sequences if pasted into a single-line console input.
  const content = rawContent.includes("\n")
    ? rawContent
    : rawContent.replace(/\\n/g, "\n");

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const fallbackMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return {
    slug: typeof data.slug === "string" && data.slug ? data.slug : id,
    title: typeof data.title === "string" ? data.title : id,
    description:
      typeof data.description === "string" ? data.description : "",
    category:
      typeof data.category === "string" && data.category
        ? data.category
        : "General",
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === "string")
      : [],
    status: data.status === "draft" ? "draft" : "published",
    content,
    coverImage:
      typeof data.coverImage === "string" && data.coverImage
        ? data.coverImage
        : undefined,
    readingTimeMinutes:
      typeof data.readingTimeMinutes === "number" &&
      data.readingTimeMinutes > 0
        ? data.readingTimeMinutes
        : fallbackMinutes,
    publishedAt: toIsoDate(data.publishedAt),
    updatedAt: toIsoDate(data.updatedAt) || undefined,
    author: {
      name:
        typeof rawAuthor.name === "string" && rawAuthor.name
          ? rawAuthor.name
          : "Cyan Studios",
      role:
        typeof rawAuthor.role === "string" && rawAuthor.role
          ? rawAuthor.role
          : undefined,
      avatar:
        typeof rawAuthor.avatar === "string" && rawAuthor.avatar
          ? rawAuthor.avatar
          : rawAuthor.name === "Avijit Verma"
            ? "/images/avatars/avijit.png"
            : undefined,
    },
  };
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  try {
    const blogsRef = collection(db, "blogs");
    const q = query(blogsRef, where("status", "==", "published"));
    const snapshot = await getDocs(q);

    const posts = snapshot.docs.map((docSnap) =>
      normalizeBlogDoc(
        docSnap.id,
        docSnap.data() as Record<string, unknown>,
      ),
    );

    return posts.sort((a, b) => {
      const timeA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
      const timeB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
      return timeB - timeA;
    });
  } catch (error) {
    console.error("Failed to fetch published blogs:", error);
    return [];
  }
}

export async function getBlogBySlug(
  slug: string,
): Promise<BlogPostWithHtml | null> {
  try {
    const docRef = doc(db, "blogs", slug);
    const directSnap = await getDoc(docRef);

    let post: BlogPost | null = null;

    if (directSnap.exists()) {
      const candidate = normalizeBlogDoc(
        directSnap.id,
        directSnap.data() as Record<string, unknown>,
      );
      if (candidate.status === "published") {
        post = candidate;
      }
    } else {
      const blogsRef = collection(db, "blogs");
      const q = query(
        blogsRef,
        where("slug", "==", slug),
        where("status", "==", "published"),
      );
      const querySnap = await getDocs(q);
      const first = querySnap.docs[0];
      if (first) {
        post = normalizeBlogDoc(
          first.id,
          first.data() as Record<string, unknown>,
        );
      }
    }

    if (!post) return null;

    const processed = await remark().use(html).process(post.content);

    return {
      ...post,
      contentHtml: processed.toString(),
    };
  } catch (error) {
    console.error(`Failed to fetch blog "${slug}":`, error);
    return null;
  }
}
