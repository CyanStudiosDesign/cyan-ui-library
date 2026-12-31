import type { MetadataRoute } from "next";
import { getPublishedBlogs } from "@/lib/blogs";

const BASE_URL = "https://cyancli.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/blogs",
    "/faq",
    "/ui",
    "/ui/components",
    "/ui/docs",
    "/ui/faq",
    "/ui/kit",
    "/harbour",
    "/harbour/docs",
    "/harbour/faq",
    "/sdk",
    "/sdk/docs",
    "/sdk/faq",
    "/docs",
  ];

  const cyanCliEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/harbour" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/harbour" || route === "/ui" || route === "/sdk" ? 0.9 : 0.7,
  }));

  const studioEntries: MetadataRoute.Sitemap = [
    {
      url: "https://studio.cyancli.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://studio.cyancli.com/work",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://studio.cyancli.com/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://studio.cyancli.com/faq",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const blogPosts = await getPublishedBlogs();
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blogs/${post.slug}`,
    lastModified: post.updatedAt
      ? new Date(post.updatedAt)
      : post.publishedAt
        ? new Date(post.publishedAt)
        : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...cyanCliEntries, ...blogEntries, ...studioEntries];
}
