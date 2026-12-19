/**
 * Section 4 SEO updates are checked in seo-game-plan-section-4.test.ts.
 * Historical presentation hashes keep the pre-change bytes for these paths.
 */
export const SEO_GAME_PLAN_SECTION_4_CHANGED = [
  "src/app/sitemap.ts",
  "src/app/ndis/page.tsx",
  "src/app/private-nursing/page.tsx",
  "src/app/services/nursing-care/page.tsx",
  "src/components/sections/HomePageContent.tsx",
  "src/content/homepage.ts",
  "src/app/homepage.css",
  "src/app/page.tsx",
  "src/app/areas/[region]/page.tsx",
  "src/app/suburbs/[suburb]/page.tsx",
  "src/app/layout.tsx",
  "netlify.toml",
] as const;

export const SEO_GAME_PLAN_SECTION_4_ADDED = [
  "src/app/community-nursing/page.tsx",
  "src/components/sections/PremiumCommunityNursing.tsx",
  "src/components/analytics/AhrefsWebAnalytics.tsx",
  "src/lib/sitemap-dates.ts",
] as const;

export function isSeoGamePlanSection4Changed(path: string) {
  return (SEO_GAME_PLAN_SECTION_4_CHANGED as readonly string[]).includes(path);
}

/** Title and meta description length trims. Hashes stay in the fixtures. */
export const SEO_TITLE_LENGTH_CHANGED = [
  "src/app/page.tsx",
  "src/app/about/page.tsx",
  "src/app/aged-care/page.tsx",
  "src/app/areas/page.tsx",
  "src/app/dva/page.tsx",
  "src/app/faq/page.tsx",
  "src/app/referrers/page.tsx",
  "src/app/conditions/page.tsx",
  "src/app/referral/page.tsx",
  "src/app/services/page.tsx",
  "src/app/services/assistance-with-daily-living/page.tsx",
  "src/app/services/community-participation/page.tsx",
  "src/app/services/complex-care/page.tsx",
  "src/app/services/hospital-at-home/page.tsx",
  "src/app/services/overnight-support/page.tsx",
  "src/app/services/palliative-care/page.tsx",
  "src/app/services/personal-care/page.tsx",
  "src/app/services/post-hospital-care/page.tsx",
  "src/app/suburbs/page.tsx",
  "src/app/blog/[slug]/page.tsx",
  "src/app/conditions/[condition]/page.tsx",
  "src/content/service-regions.ts",
  "src/content/areas-content.ts",
  "src/content/blog-navigation.ts",
  "src/components/sections/BlogPostLayout.tsx",
  "src/components/layout/Header.tsx",
  "src/app/contact/page.tsx",
  "src/lib/schema.ts",
  "next.config.ts",
  "public/llms.txt",
  "public/llms-full.txt",
] as const;

export function isSeoTitleLengthChanged(path: string) {
  return (SEO_TITLE_LENGTH_CHANGED as readonly string[]).includes(path);
}

export function stripSeoGamePlanSource(source: string) {
  return source.replace(/\n[ \t]*\{\/\* seo-game-plan-section-4:start \*\/\}[\s\S]*?\{\/\* seo-game-plan-section-4:end \*\/\}\n/g, "");
}

export function stripSeoGamePlanHtml(html: string) {
  return html.replace(/<section\b[^>]*\bid="seo-pathway-links"[^>]*>[\s\S]*?<\/section>/g, "");
}
