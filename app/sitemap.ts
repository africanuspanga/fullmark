import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export const dynamic = "force-static";

// Bump when site content changes materially. Kept as a fixed date so a plain
// rebuild does not churn every <lastmod> in the sitemap.
const lastModified = new Date("2026-07-29");

export default function sitemap(): MetadataRoute.Sitemap {
  // Trailing slashes match next.config.ts `trailingSlash: true` and the page canonicals.
  const staticPages = [
    "/",
    "/about/",
    "/services/",
    "/portfolio/",
    "/industries/",
    "/our-process/",
    "/request-a-quote/",
    "/contact/",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const servicePages = services.map((s) => ({
    url: `${site.url}/services/${s.slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages];
}
