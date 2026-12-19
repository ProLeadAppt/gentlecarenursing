/**
 * Sitemap lastmod dates from the last significant content change on each URL.
 * Dates come from recorded content review dates, blog updatedAt values, or the
 * last git change to the page template or its content source.
 */

export const SITEMAP_LASTMOD = {
  "/": "2026-12-19",
  "/about": "2026-12-12",
  "/services": "2026-12-12",
  "/services/nursing-care": "2026-12-14",
  "/services/personal-care": "2026-12-14",
  "/services/assistance-with-daily-living": "2026-12-14",
  "/services/overnight-support": "2026-12-14",
  "/services/community-participation": "2026-12-14",
  "/ndis": "2026-12-14",
  "/dva": "2026-12-14",
  "/aged-care": "2026-12-14",
  "/private-nursing": "2026-12-14",
  "/community-nursing": "2026-12-12",
  "/referral": "2026-12-12",
  "/referrers": "2026-12-12",
  "/services/post-hospital-care": "2026-12-14",
  "/services/complex-care": "2026-12-14",
  "/services/hospital-at-home": "2026-12-14",
  "/services/palliative-care": "2026-12-14",
  "/contact": "2026-12-14",
  "/faq": "2026-12-12",
  "/privacy": "2026-11-27",
  "/terms": "2026-11-27",
  "/areas": "2026-12-14",
  "/suburbs": "2026-12-12",
  "/conditions": "2026-12-12",
  "/blog": "2026-12-17",
} as const;

export const AREA_LASTMOD = "2026-12-14";
export const SUBURB_LASTMOD = "2026-12-14";
export const SERVICE_REGION_LASTMOD = "2026-12-14";
export const CONDITION_LASTMOD = "2026-12-12";

export function sitemapDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}
