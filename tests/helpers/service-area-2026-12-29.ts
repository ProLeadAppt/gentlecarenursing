/**
 * 29 December 2026 service-area corrections, homepage declutter and footer-gap fix.
 * Historical presentation hashes stay in the fixtures. Coverage lives in
 * service-area-redirects.test.ts and the updated route assertions.
 */
export const SERVICE_AREA_CHANGED = [
  "src/components/layout/Nav.tsx",
  "src/components/layout/MobileCta.tsx",
  "src/components/forms/HomepageEnquiryForm.tsx",
  "src/components/ui/FormModalTrigger.tsx",
  "src/lib/enquiry-dialog.ts",
  "next.config.ts",
  "public/ai-index.json",
  "public/llms-full.txt",
  "public/llms.txt",
  "src/app/areas/[region]/page.tsx",
  "src/app/areas/page.tsx",
  "src/app/globals.css",
  "src/app/homepage.css",
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/app/suburbs/[suburb]/page.tsx",
  "src/app/suburbs/page.tsx",
  "src/components/layout/Footer.tsx",
  "src/components/sections/HomePageContent.tsx",
  "src/components/ui/FormModal.tsx",
  "src/contexts/FormModalContext.tsx",
  "src/components/sections/PremiumCommunityNursing.tsx",
  "src/content/areas-content.ts",
  "src/content/areas-served.ts",
  "src/content/blog-navigation.ts",
  "src/content/conditions.ts",
  "src/content/faq.ts",
  "src/content/homepage.ts",
  "src/content/service-regions.ts",
  "src/content/services.ts",
  "src/content/suburbs.ts",
  "src/content/topical-map.ts",
  "src/lib/schema.ts",
  "src/lib/sitemap-dates.ts",
  "src/app/dva/page.tsx",
  "src/app/referral/page.tsx",
  "src/app/sitemap.ts",
  "src/app/services/[service]/[region]/page.tsx",
  "src/components/sections/ServiceRegionPageLayout.tsx",
  "src/components/sections/FaqAccordion.tsx",
  "src/components/sections/FaqPreview.tsx",
  "src/content/blog.ts",
  "src/app/blog/[slug]/page.tsx",
  "src/components/sections/DvaAreaPage.tsx",
  "src/components/sections/PremiumFundingCare.tsx",
  "src/components/sections/PremiumSupportCare.tsx",
  "src/components/sections/BlogPostLayout.tsx",
] as const;

export const SERVICE_AREA_ADDED = [
  "src/content/out-of-area-redirects.ts",
  "src/components/forms/HomepageEnquiryForm.tsx",
  "src/lib/enquiry-dialog.ts",
  "src/content/dva-pages.ts",
  "src/components/sections/DvaHubPage.tsx",
  "src/components/sections/DvaAreaPage.tsx",
  "src/app/dva/dva-pages.css",
] as const;

export function isServiceAreaChanged(path: string) {
  return (SERVICE_AREA_CHANGED as readonly string[]).includes(path);
}
