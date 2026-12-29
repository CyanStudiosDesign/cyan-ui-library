import type { MetadataRoute } from "next";

const BASE_URL = "https://cyancli.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/ui",
    "/ui/components",
    "/ui/docs",
    "/ui/kit",
    "/harbour",
    "/harbour/docs",
    "/harbour/faq",
    "/sdk",
    "/sdk/docs",
    "/sdk/faq",
    "/docs",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/harbour" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/harbour" || route === "/ui" || route === "/sdk" ? 0.9 : 0.7,
  }));
}
