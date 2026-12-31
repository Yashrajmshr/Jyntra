import type { MetadataRoute } from "next";
import { siteConfig, serviceLinks } from "@/lib/config";
import { readDb } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const db = await readDb();

  const staticRoutes = [
    "",
    "/services",
    "/portfolio",
    "/blogs",
    "/about",
    "/team",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    ...serviceLinks.map((s) => s.href),
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.7,
  }));

  const projectRoutes = db.projects
    .filter((p) => p.published)
    .map((p) => ({
      url: `${base}/portfolio/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const blogRoutes = db.blogs
    .filter((b) => b.published)
    .map((b) => ({
      url: `${base}/blogs/${b.slug}`,
      lastModified: new Date(b.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
