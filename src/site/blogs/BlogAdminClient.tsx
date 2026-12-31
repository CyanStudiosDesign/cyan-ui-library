"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  ArrowUpRight,
  Check,
  Eye,
  FilePlus2,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  PenLine,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { auth, googleProvider } from "@/lib/firebase";
import type { BlogPost } from "@/lib/blogs";
import {
  deleteBlogPost,
  getAllBlogsForAdmin,
  renderMarkdownPreview,
  saveBlogPost,
  slugifyTitle,
  uploadBlogImage,
} from "@/lib/blogs-admin";
import { BlogArticle } from "./BlogArticle";

interface EditorState {
  slug: string;
  title: string;
  description: string;
  category: string;
  tagsText: string;
  status: "draft" | "published";
  content: string;
  coverImage: string;
  readingTimeMinutes: number;
  publishedAt: string;
  authorName: string;
  authorRole: string;
}

const EMPTY_EDITOR: EditorState = {
  slug: "",
  title: "",
  description: "",
  category: "Engineering",
  tagsText: "",
  status: "draft",
  content: "## Introduction\n\nWrite your article in Markdown...\n",
  coverImage: "",
  readingTimeMinutes: 4,
  publishedAt: "",
  authorName: "Avijit Verma",
  authorRole: "Founder, Cyan Studios",
};

function postToEditor(post: BlogPost): EditorState {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    tagsText: post.tags.join(", "),
    status: post.status,
    content: post.content,
    coverImage: post.coverImage ?? "",
    readingTimeMinutes: post.readingTimeMinutes,
    publishedAt: post.publishedAt,
    authorName: post.author.name,
    authorRole: post.author.role ?? "",
  };
}

export function BlogAdminClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(true);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState<EditorState>(EMPTY_EDITOR);

  const [tab, setTab] = useState<"write" | "preview">("write");
  const [previewHtml, setPreviewHtml] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingInline, setUploadingInline] = useState(false);
  const [coverDragging, setCoverDragging] = useState(false);
  const [inlineDragging, setInlineDragging] = useState(false);
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [notice, setNotice] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  const handleCoverUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setNotice({ type: "error", text: "Please drop an image file." });
      return;
    }
    setUploadingCover(true);
    setNotice(null);
    try {
      const url = await uploadBlogImage(file, "blogs/covers");
      setForm((prev) => ({ ...prev, coverImage: url }));
      setNotice({ type: "ok", text: "Cover image uploaded." });
    } catch (err) {
      setNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Cover upload failed. Check Firebase Storage rules.",
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleInlineImageUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploadingInline(true);
    setNotice(null);
    try {
      const url = await uploadBlogImage(file, "blogs/inline");
      const alt = file.name.replace(/\.[^.]+$/, "");
      const markdownImage = `\n![${alt}](${url})\n`;
      const el = textareaRef.current;
      if (el) {
        const start = el.selectionStart ?? form.content.length;
        const end = el.selectionEnd ?? form.content.length;
        setForm((prev) => ({
          ...prev,
          content:
            prev.content.slice(0, start) +
            markdownImage +
            prev.content.slice(end),
        }));
      } else {
        setForm((prev) => ({
          ...prev,
          content: `${prev.content}${markdownImage}`,
        }));
      }
      setNotice({ type: "ok", text: "Image uploaded and inserted." });
    } catch (err) {
      setNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Image upload failed. Check Firebase Storage rules.",
      });
    } finally {
      setUploadingInline(false);
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const loadPosts = async () => {
    setLoadingPosts(true);
    try {
      const list = await getAllBlogsForAdmin();
      setPosts(list);
    } catch (err) {
      setNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not load posts. Check Firestore rules for your admin UID.",
      });
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    if (user) {
      void loadPosts();
    } else {
      setPosts([]);
    }
  }, [user]);

  useEffect(() => {
    if (tab !== "preview") return;
    let active = true;
    void renderMarkdownPreview(form.content).then((html) => {
      if (active) setPreviewHtml(html);
    });
    return () => {
      active = false;
    };
  }, [tab, form.content]);

  const handleGoogleSignIn = async () => {
    setAuthError("");
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Google sign-in failed.",
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Email/password sign-in failed.",
      );
    } finally {
      setSigningIn(false);
    }
  };

  const startNewPost = () => {
    setSelectedSlug(null);
    setIsNew(true);
    setSlugTouched(false);
    setForm(EMPTY_EDITOR);
    setNotice(null);
    setTab("write");
  };

  const selectPost = (post: BlogPost) => {
    setSelectedSlug(post.slug);
    setIsNew(false);
    setSlugTouched(true);
    setForm(postToEditor(post));
    setNotice(null);
    setTab("write");
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: isNew && !slugTouched ? slugifyTitle(title) : prev.slug,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    const safeSlug = slugifyTitle(form.slug || form.title);
    if (!form.title.trim() || !safeSlug) {
      setNotice({
        type: "error",
        text: "Title and slug are required.",
      });
      return;
    }

    setSaving(true);
    try {
      await saveBlogPost({
        slug: safeSlug,
        title: form.title,
        description: form.description,
        category: form.category,
        tags: form.tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        status: form.status,
        content: form.content,
        coverImage: form.coverImage,
        readingTimeMinutes: Number(form.readingTimeMinutes) || 1,
        publishedAt: form.publishedAt || undefined,
        author: {
          name: form.authorName,
          role: form.authorRole,
          avatar:
            form.authorName.trim() === "Avijit Verma"
              ? "/images/avatars/avijit.png"
              : undefined,
        },
      });

      await fetch("/api/blogs/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: safeSlug }),
      }).catch(() => {});

      await loadPosts();
      setIsNew(false);
      setSelectedSlug(safeSlug);
      setForm((prev) => ({ ...prev, slug: safeSlug }));
      setNotice({
        type: "ok",
        text:
          form.status === "published"
            ? `Published to /blogs/${safeSlug}`
            : `Saved draft "${safeSlug}"`,
      });
    } catch (err) {
      setNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to save. Verify Firestore write rules allow your UID.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedSlug) return;
    if (!window.confirm(`Delete "${selectedSlug}" permanently?`)) return;

    setDeleting(true);
    setNotice(null);
    try {
      await deleteBlogPost(selectedSlug);
      await fetch("/api/blogs/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: selectedSlug }),
      }).catch(() => {});
      await loadPosts();
      startNewPost();
      setNotice({ type: "ok", text: `Deleted "${selectedSlug}".` });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to delete post.",
      });
    } finally {
      setDeleting(false);
    }
  };

  if (!authReady) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-canvas text-fg-muted">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative -mt-20 flex min-h-screen items-center justify-center bg-canvas px-6 pt-20 text-fg">
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-xl">
          <div className="mb-6 flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-canvas px-2.5 py-1 text-[11px] font-medium text-fg-muted">
              <Lock className="h-3 w-3" />
              Blog Admin
            </span>
            <h1 className="text-2xl font-medium tracking-tight text-fg">
              Sign in to manage blogs
            </h1>
            <p className="text-sm font-light text-fg-muted">
              Authenticate with your Firebase admin account to create, edit, and
              publish articles.
            </p>
          </div>

          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg/30 disabled:opacity-50"
          >
            Continue with Google
          </button>

          <div className="my-5 flex items-center gap-3 text-xs text-fg-subtle">
            <div className="h-px flex-1 bg-border" />
            <span>or email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={handleEmailSignIn} className="flex flex-col gap-3">
            <input
              type="email"
              required
              placeholder="admin@cyancli.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
            />
            {authError ? (
              <p className="text-xs text-rose-400">{authError}</p>
            ) : null}
            <button
              type="submit"
              disabled={signingIn}
              className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {signingIn ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : null}
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="relative -mt-20 min-h-screen bg-canvas px-6 pb-24 pt-28 text-fg">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-medium tracking-tight text-fg">
              Blog Studio
            </h1>
            <p className="text-xs text-fg-muted">
              Signed in as <span className="text-fg">{user.email}</span> · UID:{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px]">
                {user.uid}
              </code>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={startNewPost}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-fg/30"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              New post
            </button>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
            >
              View /blogs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar list */}
          <aside className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-medium text-fg-muted">
              <span>Posts ({posts.length})</span>
              {loadingPosts ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : null}
            </div>
            <div className="flex flex-col gap-1.5">
              {posts.map((post) => {
                const active = selectedSlug === post.slug && !isNew;
                return (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => selectPost(post)}
                    className={`flex w-full cursor-pointer flex-col gap-1 rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? "border-fg/40 bg-surface"
                        : "border-border/70 bg-surface/40 hover:border-fg/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          post.status === "published"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-amber-500/15 text-amber-400"
                        }`}
                      >
                        {post.status}
                      </span>
                      <span className="truncate font-mono text-[10px] text-fg-subtle">
                        {post.category}
                      </span>
                    </div>
                    <span className="line-clamp-1 text-sm font-medium text-fg">
                      {post.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Editor */}
          <form
            onSubmit={handleSave}
            className="flex flex-col gap-5 rounded-2xl border border-border bg-surface/40 p-6"
          >
            {notice ? (
              <div
                className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs ${
                  notice.type === "ok"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {notice.type === "ok" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : null}
                  {notice.text}
                </span>
                {notice.type === "ok" && form.status === "published" ? (
                  <Link
                    href={`/blogs/${form.slug}`}
                    className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
                  >
                    Open post
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ) : null}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs text-fg-muted sm:col-span-2">
                <span>Title</span>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Styling Cyan UI for the future"
                  className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                <span>Slug (Document ID)</span>
                <input
                  type="text"
                  required
                  disabled={!isNew}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm((p) => ({ ...p, slug: e.target.value }));
                  }}
                  placeholder="styling-cyan-ui"
                  className="rounded-lg border border-border bg-canvas px-3.5 py-2 font-mono text-xs text-fg outline-none focus:border-fg/40 disabled:opacity-60"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                  <span>Category</span>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, category: e.target.value }))
                    }
                    placeholder="Engineering"
                    className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                  <span>Status</span>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        status: e.target.value as "draft" | "published",
                      }))
                    }
                    className="rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-fg outline-none focus:border-fg/40"
                  >
                    <option value="draft">draft</option>
                    <option value="published">published</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-xs text-fg-muted sm:col-span-2">
                <span>Description</span>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Short SEO summary (140-160 characters)"
                  className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                <span>Tags (comma-separated)</span>
                <input
                  type="text"
                  value={form.tagsText}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, tagsText: e.target.value }))
                  }
                  placeholder="react, tailwind, cli"
                  className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                />
              </label>

              <div className="flex flex-col gap-2 text-xs text-fg-muted sm:col-span-2">
                <span>Cover Image (drag &amp; drop, click to upload, or paste URL)</span>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setCoverDragging(true);
                  }}
                  onDragLeave={() => setCoverDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setCoverDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) void handleCoverUpload(file);
                  }}
                  onClick={() => coverInputRef.current?.click()}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed p-3 transition-colors ${
                    coverDragging
                      ? "border-sky-400 bg-sky-500/10"
                      : "border-border bg-canvas hover:border-fg/30"
                  }`}
                >
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleCoverUpload(file);
                    }}
                  />
                  <div className="flex items-center gap-3">
                    {form.coverImage ? (
                      <img
                        src={form.coverImage}
                        alt="Cover preview"
                        className="h-12 w-16 rounded-md border border-border object-cover"
                      />
                    ) : (
                      <span className="inline-flex h-12 w-16 items-center justify-center rounded-md border border-border bg-surface text-fg-muted">
                        {uploadingCover ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <ImagePlus className="h-4 w-4" />
                        )}
                      </span>
                    )}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-medium text-fg">
                        {uploadingCover
                          ? "Uploading cover image..."
                          : "Drop an image here or click to browse"}
                      </span>
                      <span className="text-[11px] text-fg-subtle">
                        PNG, JPG, WebP uploaded to Firebase Storage
                      </span>
                    </div>
                  </div>
                  {form.coverImage ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setForm((p) => ({ ...p, coverImage: "" }));
                      }}
                      className="rounded-md p-1 text-fg-muted hover:bg-surface hover:text-fg"
                      aria-label="Remove cover image"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
                <input
                  type="text"
                  value={form.coverImage}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, coverImage: e.target.value }))
                  }
                  placeholder="Or paste image URL: https://..."
                  className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                />
              </div>

              <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                <span>Author Name</span>
                <input
                  type="text"
                  value={form.authorName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, authorName: e.target.value }))
                  }
                  className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                />
              </label>

              <div className="grid grid-cols-[1fr_100px] gap-3">
                <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                  <span>Author Role</span>
                  <input
                    type="text"
                    value={form.authorRole}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, authorRole: e.target.value }))
                    }
                    className="rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-fg outline-none focus:border-fg/40"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs text-fg-muted">
                  <span>Min read</span>
                  <input
                    type="number"
                    min={1}
                    value={form.readingTimeMinutes}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        readingTimeMinutes: Number(e.target.value) || 1,
                      }))
                    }
                    className="rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-fg outline-none focus:border-fg/40"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-fg-muted">
                  Content (Markdown — drag &amp; drop or paste images anywhere)
                  {uploadingInline ? " · Uploading image..." : ""}
                </span>
                <div className="inline-flex rounded-lg border border-border bg-canvas p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setTab("write")}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 ${
                      tab === "write"
                        ? "bg-surface text-fg"
                        : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    <PenLine className="h-3 w-3" />
                    Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("preview")}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 ${
                      tab === "preview"
                        ? "bg-surface text-fg"
                        : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    <Eye className="h-3 w-3" />
                    Preview
                  </button>
                </div>
              </div>

              {tab === "write" ? (
                <textarea
                  ref={textareaRef}
                  rows={18}
                  value={form.content}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, content: e.target.value }))
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    setInlineDragging(true);
                  }}
                  onDragLeave={() => setInlineDragging(false)}
                  onDrop={(e) => {
                    const file = e.dataTransfer.files?.[0];
                    if (file && file.type.startsWith("image/")) {
                      e.preventDefault();
                      setInlineDragging(false);
                      void handleInlineImageUpload(file);
                    }
                  }}
                  onPaste={(e) => {
                    const file = Array.from(e.clipboardData.files).find((f) =>
                      f.type.startsWith("image/"),
                    );
                    if (file) {
                      e.preventDefault();
                      void handleInlineImageUpload(file);
                    }
                  }}
                  className={`w-full rounded-xl border bg-canvas p-4 font-mono text-xs leading-relaxed text-fg outline-none transition-colors focus:border-fg/40 ${
                    inlineDragging
                      ? "border-sky-400 bg-sky-500/5"
                      : "border-border"
                  }`}
                />
              ) : (
                <div className="min-h-[360px] rounded-xl border border-border bg-canvas p-6">
                  <BlogArticle contentHtml={previewHtml} />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              {!isNew && selectedSlug ? (
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-500/30 px-3.5 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/10 disabled:opacity-50"
                >
                  {deleting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  Delete post
                </button>
              ) : (
                <span />
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-fg px-5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                {form.status === "published" ? "Publish post" : "Save draft"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
