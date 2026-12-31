import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { remark } from "remark";
import html from "remark-html";
import { auth, db } from "./firebase";
import type { BlogPost } from "./blogs";

export interface BlogPostInput {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  content: string;
  coverImage?: string;
  readingTimeMinutes: number;
  publishedAt?: string;
  author: {
    name: string;
    role?: string;
    avatar?: string;
  };
}

export function slugifyTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function renderMarkdownPreview(markdown: string): Promise<string> {
  const processed = await remark().use(html).process(markdown);
  return processed.toString();
}

export async function getAllBlogsForAdmin(): Promise<BlogPost[]> {
  const snapshot = await getDocs(collection(db, "blogs"));
  const posts: BlogPost[] = snapshot.docs.map((docSnap) => {
    const data = docSnap.data() as Record<string, unknown>;
    const rawAuthor =
      typeof data.author === "object" && data.author !== null
        ? (data.author as Record<string, unknown>)
        : {};
    const rawContent = typeof data.content === "string" ? data.content : "";
    const content = rawContent.includes("\n")
      ? rawContent
      : rawContent.replace(/\\n/g, "\n");
    const pub = data.publishedAt as Timestamp | string | undefined;
    const upd = data.updatedAt as Timestamp | string | undefined;

    const toIso = (v: Timestamp | string | undefined): string => {
      if (!v) return "";
      if (typeof v === "string") return v;
      if (typeof v.toDate === "function") return v.toDate().toISOString();
      return "";
    };

    return {
      slug: typeof data.slug === "string" && data.slug ? data.slug : docSnap.id,
      title: typeof data.title === "string" ? data.title : docSnap.id,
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
          : Math.max(1, Math.ceil(content.split(/\s+/).filter(Boolean).length / 200)),
      publishedAt: toIso(pub),
      updatedAt: toIso(upd) || undefined,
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
            : undefined,
      },
    };
  });

  return posts.sort((a, b) => {
    const tA = a.updatedAt || a.publishedAt ? Date.parse(a.updatedAt || a.publishedAt) : 0;
    const tB = b.updatedAt || b.publishedAt ? Date.parse(b.updatedAt || b.publishedAt) : 0;
    return tB - tA;
  });
}

export async function saveBlogPost(input: BlogPostInput): Promise<void> {
  const safeSlug = slugifyTitle(input.slug);
  if (!safeSlug) {
    throw new Error("A valid URL slug is required.");
  }

  const now = Timestamp.now();
  const publishedTimestamp =
    input.publishedAt && !Number.isNaN(Date.parse(input.publishedAt))
      ? Timestamp.fromDate(new Date(input.publishedAt))
      : now;

  await setDoc(
    doc(db, "blogs", safeSlug),
    {
      slug: safeSlug,
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category.trim() || "Engineering",
      tags: input.tags.map((t) => t.trim()).filter(Boolean),
      status: input.status,
      content: input.content,
      coverImage: input.coverImage?.trim() || "",
      readingTimeMinutes:
        input.readingTimeMinutes > 0
          ? input.readingTimeMinutes
          : Math.max(
              1,
              Math.ceil(input.content.split(/\s+/).filter(Boolean).length / 200),
            ),
      publishedAt: publishedTimestamp,
      updatedAt: now,
      author: {
        name: input.author.name.trim() || "Cyan Studios",
        role: input.author.role?.trim() || "",
        avatar: input.author.avatar?.trim() || "",
      },
    },
    { merge: true },
  );
}

export async function deleteBlogPost(slug: string): Promise<void> {
  await deleteDoc(doc(db, "blogs", slug));
}

export async function uploadBlogImage(
  file: File,
  folder = "blogs",
): Promise<string> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error("You must be signed in to upload images.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const res = await fetch("/api/blogs/upload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = (await res.json().catch(() => ({}))) as {
    url?: string;
    error?: string;
  };
  if (!res.ok || !data.url) {
    throw new Error(data.error || "Image upload failed.");
  }
  return data.url;
}
