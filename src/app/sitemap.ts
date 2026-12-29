import type { MetadataRoute } from "next";
import { getAllAreaSlugs } from "@/content/areas-content";
import { getAllBlogPosts, getBlogDateModified } from "@/content/blog";
import { SERVICE_REGION_PAGES } from "@/content/service-regions";
import { SUBURBS } from "@/content/suburbs";
import { CONDITIONS } from "@/content/conditions";
import {
  AREA_LASTMOD,
  CONDITION_LASTMOD,
  SERVICE_REGION_LASTMOD,
  SITEMAP_LASTMOD,
  SUBURB_LASTMOD,
  sitemapDate,
} from "@/lib/sitemap-dates";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gentlecarenursing.com.au";

export default function sitemap(): MetadataRoute.Sitemap {
  // 2026-06-10: removed /compare, /compare/*, /guides, /guides/*, /glossary,
  // /care-finder from sitemap. Those pages were deleted per Gemma's brief.
  const staticRoutes: { path: keyof typeof SITEMAP_LASTMOD; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/nursing-care", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/personal-care", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/assistance-with-daily-living", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/overnight-support", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/community-participation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/ndis", priority: 0.9, changeFrequency: "monthly" },
    { path: "/dva", priority: 0.9, changeFrequency: "monthly" },
    { path: "/aged-care", priority: 0.9, changeFrequency: "monthly" },
    { path: "/private-nursing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/community-nursing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/referral", priority: 0.9, changeFrequency: "monthly" },
    { path: "/referrers", priority: 0.85, changeFrequency: "monthly" },
    { path: "/services/post-hospital-care", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/complex-care", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/hospital-at-home", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/palliative-care", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/areas", priority: 0.85, changeFrequency: "monthly" },
    { path: "/suburbs", priority: 0.8, changeFrequency: "monthly" },
    {
      path: "/conditions",
      priority: 0.85,
      changeFrequency: "monthly",
    },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? BASE_URL : `${BASE_URL}${route.path}`,
    lastModified: sitemapDate(SITEMAP_LASTMOD[route.path]),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const slug of getAllAreaSlugs()) {
    entries.push({
      url: `${BASE_URL}/areas/${slug}`,
      lastModified: sitemapDate(AREA_LASTMOD),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const s of SUBURBS) {
    entries.push({
      url: `${BASE_URL}/suburbs/${s.slug}`,
      lastModified: sitemapDate(SUBURB_LASTMOD),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const page of SERVICE_REGION_PAGES) {
    entries.push({
      url: `${BASE_URL}${page.path}`,
      lastModified: sitemapDate(SERVICE_REGION_LASTMOD),
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const c of CONDITIONS) {
    entries.push({
      url: `${BASE_URL}/conditions/${c.slug}`,
      lastModified: sitemapDate(CONDITION_LASTMOD),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  entries.push({
    url: `${BASE_URL}/blog`,
    lastModified: sitemapDate(SITEMAP_LASTMOD["/blog"]),
    changeFrequency: "weekly",
    priority: 0.8,
  });

  for (const post of getAllBlogPosts()) {
    const dateString = getBlogDateModified(post);
    const lastMod = new Date(dateString);
    entries.push({
      url: `${BASE_URL}/blog/${post.slug}`,
      ...(Number.isNaN(lastMod.getTime()) ? {} : { lastModified: lastMod }),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
