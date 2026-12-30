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
  ];

  const githubEntries: MetadataRoute.Sitemap = [
    {
      url: "https://github.com/CyanStudiosDesign",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://github.com/CyanStudiosDesign/cyan-ui-library",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://github.com/CyanStudiosDesign/Harbour",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://github.com/CyanStudiosDesign/Harbour-SDK",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  return [...cyanCliEntries, ...studioEntries, ...githubEntries];
}
