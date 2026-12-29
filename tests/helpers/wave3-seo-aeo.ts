/**
 * Wave 3 service AEO, PR 98 intro ports, and suburbs static rendering.
 * Historical presentation hashes stay in the fixtures. Coverage lives in
 * wave3-seo-aeo.test.ts.
 */
export const WAVE3_CHANGED = [
  "src/app/suburbs/page.tsx",
  "src/app/services/premium-care.css",
  "src/components/sections/PremiumNursingCare.tsx",
  "src/components/sections/PremiumServicesHub.tsx",
  "src/components/sections/PremiumSupportCare.tsx",
  "src/components/sections/PremiumFundingCare.tsx",
  "src/components/sections/PremiumCommunityNursing.tsx",
  "src/components/sections/ServiceRegionPageLayout.tsx",
  "src/content/services.ts",
] as const;

export const WAVE3_ADDED = [
  "src/components/sections/ServiceOverviewTable.tsx",
  "src/content/services-aeo.ts",
  "src/components/sections/NursingAnswerBlock.tsx",
  "src/components/sections/ConditionCareLinks.tsx",
  "src/content/nursing-answers.ts",
  "src/content/condition-care-links.ts",
  "src/components/sections/CareNeedsGuide.tsx",
] as const;

export function isWave3Changed(path: string) {
  return (WAVE3_CHANGED as readonly string[]).includes(path);
}
