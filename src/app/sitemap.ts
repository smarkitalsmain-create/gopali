import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getCaseStudies } from "@/lib/content";
import { getPublishedPosts } from "@/lib/journal";

/** Only published pages and records are listed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = ["", "/about", "/experience", "/expertise", "/work", "/impact", "/journal", "/contact", "/resume", "/privacy"];
  const posts = await getPublishedPosts();
  return [
    ...staticRoutes.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...getCaseStudies().map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified: now, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/journal/${p.slug}`, lastModified: new Date(p.date), priority: 0.5 })),
  ];
}
