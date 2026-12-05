import type { MetadataRoute } from "next";
import { bookTexts } from "@/content/texts";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/lire", "/participer", "/a-propos", "/confidentialite"].map(
    (path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const readingRoutes = bookTexts.map((text) => ({
    url: `${SITE.url}/lire/${text.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: text.featured ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...readingRoutes];
}
