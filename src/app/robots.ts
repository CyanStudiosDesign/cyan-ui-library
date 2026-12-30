import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: [
      "https://cyancli.com/sitemap.xml",
      "https://studio.cyancli.com/sitemap.xml",
    ],
  };
}
