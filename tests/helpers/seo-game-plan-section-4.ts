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
  "src/app/areas/[region]/page.tsx",
  "src/app/suburbs/[suburb]/page.tsx",
  "src/app/layout.tsx",
  "netlify.toml",
] as const;

export const SEO_GAME_PLAN_SECTION_4_ADDED = [
  "src/app/community-nursing/page.tsx",
  "src/components/sections/PremiumCommunityNursing.tsx",
  "src/components/analytics/AhrefsWebAnalytics.tsx",
] as const;

export function isSeoGamePlanSection4Changed(path: string) {
  return (SEO_GAME_PLAN_SECTION_4_CHANGED as readonly string[]).includes(path);
}

export function stripSeoGamePlanSource(source: string) {
  return source.replace(/\n[ \t]*\{\/\* seo-game-plan-section-4:start \*\/\}[\s\S]*?\{\/\* seo-game-plan-section-4:end \*\/\}\n/g, "");
}

export function stripSeoGamePlanHtml(html: string) {
  return html.replace(/<section\b[^>]*\bid="seo-pathway-links"[^>]*>[\s\S]*?<\/section>/g, "");
}
