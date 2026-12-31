import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock, Info } from "lucide-react";
import { getBlogBySlug, getPublishedBlogs } from "@/lib/blogs";
import { BlogArticle } from "@/site/blogs/BlogArticle";
import { BlogShareButton } from "@/site/blogs/BlogShareButton";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPublishedBlogs();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://cyancli.com/blogs/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || undefined,
      tags: post.tags,
      ...(post.coverImage ? { images: [{ url: post.coverImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
  };
}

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

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogBySlug(slug),
    getPublishedBlogs(),
  ]);

  if (!post) {
    notFound();
  }

  const morePosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 4);
  const dateLabel = formatDate(post.publishedAt);
  const postUrl = `https://cyancli.com/blogs/${post.slug}`;

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Cyan Studios",
      url: "https://cyancli.com",
    },
    mainEntityOfPage: postUrl,
    ...(post.coverImage ? { image: post.coverImage } : {}),
  };

  return (
    <article className="relative -mt-20 min-h-screen bg-canvas px-4 pb-28 pt-32 text-fg sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Top Header (Dribbble-inspired) */}
      <div className="mx-auto max-w-[1040px]">
        <div className="mb-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All blogs
          </Link>
        </div>

        <header className="flex flex-col gap-5">
          <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-4xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left: Author + Status/Category */}
            <div className="flex items-center gap-3">
              {post.author.avatar ? (
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="size-11 rounded-full border border-border object-cover"
                />
              ) : (
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-fg text-sm font-semibold text-canvas">
                  {post.author.name.slice(0, 1).toUpperCase()}
                </span>
              )}
              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-1.5 text-sm">
                  <span className="font-semibold text-fg">
                    {post.author.name}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                  <span className="font-medium text-emerald-400">
                    Published
                  </span>
                  {dateLabel ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.publishedAt}>{dateLabel}</time>
                    </>
                  ) : null}
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTimeMinutes} min read</span>
                </div>
              </div>
            </div>

            {/* Right: Circular Action Buttons + Primary Pill CTA */}
            <div className="flex items-center gap-2.5">
              <BlogShareButton title={post.title} url={postUrl} />
              <Link
                href="/docs"
                title="Read Docs"
                aria-label="Read Docs"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors hover:border-fg/30 hover:text-fg"
              >
                <BookOpen className="h-4 w-4" />
              </Link>
              <a
                href="https://studio.cyancli.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-full bg-fg px-5 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                Get in touch
              </a>
            </div>
          </div>
        </header>

        {/* Hero Cover Showcase + Floating Right Rail */}
        <div className="relative mt-8">
          {post.coverImage ? (
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface">
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-auto max-h-[580px] w-full object-cover"
              />
            </div>
          ) : null}

          <aside
            aria-label="Article actions"
            className="hidden xl:fixed xl:right-8 xl:top-1/2 xl:flex xl:-translate-y-1/2 xl:flex-col xl:gap-3"
          >
            <BlogShareButton title={post.title} url={postUrl} />
            <Link
              href="/docs"
              title="Documentation"
              aria-label="Documentation"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors hover:border-fg/30 hover:text-fg"
            >
              <BookOpen className="h-4 w-4" />
            </Link>
            <Link
              href="/faq"
              title="FAQ"
              aria-label="FAQ"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors hover:border-fg/30 hover:text-fg"
            >
              <Info className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>

      {/* Article Body */}
      <div className="mx-auto mt-12 max-w-[740px]">
        {post.description ? (
          <p className="mb-8 pb-6 text-base font-light leading-relaxed text-fg-muted sm:text-lg">
            {post.description}
          </p>
        ) : null}

        <BlogArticle contentHtml={post.contentHtml} />

        {post.tags.length > 0 ? (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blogs?q=${encodeURIComponent(tag)}`}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-fg-muted transition-colors hover:border-fg/30 hover:text-fg"
              >
                #{tag}
              </Link>
            ))}
          </div>
        ) : null}
      </div>

      {/* Centered Studio Divider Section (Image 2 inspired) */}
      <section className="mx-auto mt-20 max-w-[1040px]">
        <div className="relative flex items-center justify-center">
          <div className="h-px w-full bg-border" />
          <a
            href="https://studio.cyancli.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Cyan Studios"
            className="absolute inline-flex size-14 items-center justify-center rounded-2xl border border-border bg-canvas text-fg transition-transform hover:scale-105"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="currentColor"
            >
              <rect x="0" y="0" width="24" height="8" />
              <rect x="0" y="8" width="16" height="8" />
              <rect x="0" y="16" width="8" height="8" />
              <rect x="16" y="16" width="8" height="8" />
            </svg>
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <h2 className="text-xl font-semibold tracking-tight text-fg">
            Cyan Studios
          </h2>
          <p className="max-w-md text-sm font-light text-fg-muted">
            Design and development studio building Cyan UI, Harbour Backend, and
            story-led digital products.
          </p>
          <a
            href="https://studio.cyancli.com"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex h-10 items-center rounded-full bg-fg px-6 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
          >
            Get in touch
          </a>
        </div>

        {/* More by Cyan Studios 4-Card Grid */}
        {morePosts.length > 0 ? (
          <div className="mt-16 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight text-fg">
                More from Cyan Blogs
              </h3>
              <Link
                href="/blogs"
                className="text-xs font-medium text-fg-muted transition-colors hover:text-fg"
              >
                View all posts
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {morePosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="group flex flex-col gap-2.5"
                >
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-border/80 bg-surface">
                    {item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface via-canvas to-surface p-4">
                        <span className="w-fit rounded-full border border-border bg-canvas/80 px-2 py-0.5 font-mono text-[10px] uppercase text-fg-muted">
                          {item.category}
                        </span>
                        <p className="line-clamp-2 text-sm font-medium leading-snug text-fg">
                          {item.title}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="line-clamp-1 font-medium text-fg transition-colors group-hover:text-sky-400">
                      {item.title}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-fg-muted">
                      <Clock className="h-3 w-3" />
                      {item.readingTimeMinutes}m
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </article>
  );
}
