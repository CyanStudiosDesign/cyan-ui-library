import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Search } from "lucide-react";
import { getPublishedBlogs } from "@/lib/blogs";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Articles, engineering deep dives, and guides on React UI components, Cyan CLI, Harbour Backend, and full-stack TypeScript development.",
  alternates: {
    canonical: "/blogs",
  },
};

function formatDate(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category: activeCategory, q: rawQuery } = await searchParams;
  const searchQuery = rawQuery?.trim() ?? "";
  const allPosts = await getPublishedBlogs();
  const categories = Array.from(
    new Set(allPosts.map((post) => post.category).filter(Boolean)),
  );

  const posts = allPosts.filter((post) => {
    const matchesCategory =
      !activeCategory ||
      post.category.toLowerCase() === activeCategory.toLowerCase();
    if (!matchesCategory) return false;
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="relative -mt-20 min-h-screen bg-canvas px-4 pb-28 pt-32 text-fg sm:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8">
        {/* Top Search Bar (Dribbble-inspired) */}
        <div className="flex flex-col gap-5">
          <form
            action="/blogs"
            method="GET"
            className="relative flex w-full items-center rounded-full border border-border bg-surface/90 p-1.5 pl-6 transition-colors focus-within:border-fg/30"
          >
            {activeCategory ? (
              <input type="hidden" name="category" value={activeCategory} />
            ) : null}
            <input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="What topic or engineering note are you looking for?"
              className="w-full bg-transparent text-sm text-fg placeholder:text-fg-muted outline-none"
            />
            <button
              type="submit"
              aria-label="Search blogs"
              className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sky-500 text-white transition-opacity hover:opacity-90"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Popular / Category Pills Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-fg-muted">
                Popular:
              </span>
              <Link
                href={
                  searchQuery
                    ? `/blogs?q=${encodeURIComponent(searchQuery)}`
                    : "/blogs"
                }
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  !activeCategory
                    ? "border-fg bg-fg text-canvas"
                    : "border-border bg-surface/60 text-fg-muted hover:border-fg/30 hover:text-fg"
                }`}
              >
                All
              </Link>
              {categories.map((cat) => {
                const isActive =
                  activeCategory?.toLowerCase() === cat.toLowerCase();
                const params = new URLSearchParams();
                params.set("category", cat);
                if (searchQuery) params.set("q", searchQuery);
                return (
                  <Link
                    key={cat}
                    href={`/blogs?${params.toString()}`}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "border-fg bg-fg text-canvas"
                        : "border-border bg-surface/60 text-fg-muted hover:border-fg/30 hover:text-fg"
                    }`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-lg border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium text-fg-muted">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </span>
            </div>
          </div>
        </div>

        {/* 4-Column Showcase Grid */}
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface/50 p-14 text-center">
            <p className="text-base font-medium text-fg">
              No matching articles found
            </p>
            <p className="mt-2 text-sm text-fg-muted">
              {searchQuery || activeCategory ? (
                <>
                  Try clearing your filter or{" "}
                  <Link
                    href="/blogs"
                    className="underline underline-offset-4 hover:text-fg"
                  >
                    viewing all blogs
                  </Link>
                  .
                </>
              ) : (
                <>
                  Publish your first post in{" "}
                  <Link
                    href="/blogs/admin"
                    className="underline underline-offset-4 hover:text-fg"
                  >
                    /blogs/admin
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => {
              const dateLabel = formatDate(post.publishedAt);
              return (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="group flex flex-col gap-3"
                >
                  {/* 16:9 Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/80 bg-surface">
                    {post.coverImage ? (
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface via-canvas to-surface p-5">
                        <span className="w-fit rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                          {post.category}
                        </span>
                        <p className="line-clamp-3 text-lg font-medium leading-snug tracking-tight text-fg">
                          {post.title}
                        </p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="line-clamp-1 text-sm font-medium text-white">
                        {post.title}
                      </span>
                    </div>
                  </div>

                  {/* Title + Meta Footer */}
                  <div className="flex flex-col gap-1.5 px-0.5">
                    <h2 className="line-clamp-1 text-sm font-medium tracking-tight text-fg transition-colors group-hover:text-sky-400">
                      {post.title}
                    </h2>
                    <div className="flex items-center justify-between gap-2 text-xs text-fg-muted">
                      <div className="flex min-w-0 items-center gap-2">
                        {post.author.avatar ? (
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="size-5 shrink-0 rounded-full border border-border object-cover"
                          />
                        ) : (
                          <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-fg text-[10px] font-semibold text-canvas">
                            {post.author.name.slice(0, 1).toUpperCase()}
                          </span>
                        )}
                        <span className="truncate font-medium text-fg">
                          {post.author.name}
                        </span>
                        <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-fg-muted">
                          {post.category}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 text-[11px] text-fg-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readingTimeMinutes}m
                        </span>
                        {dateLabel ? (
                          <span className="hidden sm:inline">{dateLabel}</span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
